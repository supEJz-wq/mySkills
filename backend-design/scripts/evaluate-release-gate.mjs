import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const EXIT = Object.freeze({ PASS: 0, FAIL: 1, INCOMPLETE: 2, CONDITIONAL: 3, INVALID: 64 });
const DOMAINS = new Map([
  ['manual-review', 'manual-inspection'],
  ['authorization-data', 'manual-inspection'],
  ['input-output-database', 'manual-inspection'],
  ['rate-resources', 'manual-inspection'],
  ['secrets-configuration', 'manual-inspection'],
  ['manual-runtime', 'manual-runtime'],
  ['automated-security', 'automated'],
]);
const RESULTS = new Set(['passed', 'failed', 'not-tested', 'blocked', 'not-applicable']);
const METHODS = new Set(['manual-inspection', 'manual-runtime', 'automated']);
const SEVERITIES = new Set(['critical', 'high', 'medium', 'low']);
const STATES = new Set(['open', 'changed-unverified', 'fixed-verified', 'accepted']);
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const nonempty = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 8000;
const strings = (value, allowEmpty = false) => Array.isArray(value) && (allowEmpty || value.length > 0) && value.every(nonempty);
const isId = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(value);
const requiredText = (object, fields, location, errors) => {
  for (const field of fields) if (!nonempty(object[field])) errors.push(`${location}.${field}: nonempty text required`);
};
const uniqueIds = (array, location, errors) => {
  const found = new Set();
  for (let i = 0; i < array.length; i++) {
    const value = array[i];
    if (!isObject(value)) { errors.push(`${location}[${i}]: object required`); continue; }
    if (!isId(value.id)) errors.push(`${location}[${i}].id: bounded safe identifier required`);
    else if (found.has(value.id)) errors.push(`${location}[${i}].id: duplicate`);
    else found.add(value.id);
  }
};
const output = (assessment, exitCode, issues, counts = {}) => ({ assessment, exitCode, issues, counts, provisional: true, limitation: 'Supplied records only; artifact truth and reviewer/approval authority require external verification. No deployment is authorized.' });

// This is a conservative consistency evaluator, not a scanner or an approval authority.
export function evaluateRecord(record, { now = new Date() } = {}) {
  const errors = [];
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) throw new TypeError('A valid evaluation time is required');
  if (!isObject(record)) return output('INVALID RECORD', EXIT.INVALID, ['record: object required']);
  if (record.schemaVersion !== 1) errors.push('schemaVersion: expected 1');
  if (!isObject(record.scope)) errors.push('scope: object required');
  else {
    requiredText(record.scope, ['revision', 'reason'], 'scope', errors);
    if (typeof record.scope.highRisk !== 'boolean') errors.push('scope.highRisk: boolean required');
    if (!strings(record.scope.files)) errors.push('scope.files: nonempty path array required');
    if (!strings(record.scope.routes, true)) errors.push('scope.routes: string array required');
  }
  if (!isObject(record.environment)) errors.push('environment: object required');
  else {
    requiredText(record.environment, ['name'], 'environment', errors);
    if (!['local', 'test', 'staging', 'production'].includes(record.environment.kind)) errors.push('environment.kind: unsupported');
    if (typeof record.environment.authorized !== 'boolean') errors.push('environment.authorized: boolean required');
  }
  for (const key of ['checks', 'findings', 'acceptances']) {
    if (!Array.isArray(record[key])) errors.push(`${key}: array required`);
    else uniqueIds(record[key], key, errors);
  }
  if (errors.length) return output('INVALID RECORD', EXIT.INVALID, errors);
  if (!record.checks.length) errors.push('checks: at least one observed or explicitly unperformed check required');
  record.checks.forEach((check, i) => {
    const loc = `checks[${i}]`;
    requiredText(check, ['domain', 'revision', 'expected', 'observed', 'artifact'], loc, errors);
    if (!METHODS.has(check.method)) errors.push(`${loc}.method: unsupported`);
    if (!RESULTS.has(check.result)) errors.push(`${loc}.result: unsupported`);
    if (typeof check.required !== 'boolean') errors.push(`${loc}.required: boolean required`);
    if (check.historical !== undefined && typeof check.historical !== 'boolean') errors.push(`${loc}.historical: boolean required`);
    if (check.historical === true && (check.required !== false || check.revision === record.scope.revision)) errors.push(`${loc}.historical: only explicitly superseded, non-required evidence from a different snapshot can be historical`);
    if (!strings(check.files)) errors.push(`${loc}.files: nonempty path array required`);
    if (check.result === 'not-applicable') requiredText(check, ['reason', 'reviewer'], loc, errors);
    if (record.scope.highRisk && DOMAINS.has(check.domain) && check.historical !== true && check.required !== true) errors.push(`${loc}.required: high-risk domain evidence must be required`);
    if (['passed', 'failed'].includes(check.result)) {
      requiredText(check, [check.method === 'automated' ? 'command' : 'reviewer'], loc, errors);
    }
    if (check.result === 'failed' && !strings(check.findingIds)) errors.push(`${loc}.findingIds: failed checks need finding links`);
    if (check.findingIds !== undefined && !strings(check.findingIds, true)) errors.push(`${loc}.findingIds: string array required`);
    if (check.testCount !== undefined && (!Number.isInteger(check.testCount) || check.testCount < 0 || (check.result === 'passed' && check.testCount === 0))) errors.push(`${loc}.testCount: invalid executed count`);
  });
  record.findings.forEach((finding, i) => {
    const loc = `findings[${i}]`;
    requiredText(finding, ['impact', 'location'], loc, errors);
    if (!SEVERITIES.has(finding.severity)) errors.push(`${loc}.severity: unsupported`);
    if (!STATES.has(finding.status)) errors.push(`${loc}.status: unsupported`);
    if (typeof finding.confirmed !== 'boolean' || typeof finding.blocksRelease !== 'boolean') errors.push(`${loc}: confirmed and blocksRelease booleans required`);
    if (!strings(finding.evidenceIds)) errors.push(`${loc}.evidenceIds: nonempty array required`);
    if (finding.status === 'fixed-verified') {
      if (!strings(finding.verificationIds)) errors.push(`${loc}.verificationIds: nonempty array required`);
      if (record.scope.highRisk) requiredText(finding, ['fixAuthor', 'verifiedBy', 'independentEvidence'], loc, errors);
    }
    if (finding.status === 'accepted' && !finding.confirmed) errors.push(`${loc}: unconfirmed concern cannot be accepted as a confirmed residual risk`);
    if (finding.status === 'open' && finding.confirmed && !finding.blocksRelease && ['medium', 'low'].includes(finding.severity)) requiredText(finding, ['nonBlockingReason'], loc, errors);
  });
  record.acceptances.forEach((acceptance, i) => {
    const loc = `acceptances[${i}]`;
    requiredText(acceptance, ['revision', 'approvedBy', 'authorityRecord', 'decisionRecord', 'reason', 'consequences', 'expiresAt'], loc, errors);
    if (acceptance.approvedByType !== 'human') errors.push(`${loc}.approvedByType: a claimed authorized human decision is required; verify it externally`);
    if (!strings(acceptance.findingIds)) errors.push(`${loc}.findingIds: nonempty array required`);
    if (!strings(acceptance.compensatingControls)) errors.push(`${loc}.compensatingControls: nonempty array required`);
    const dateIsFinite = typeof acceptance.expiresAt === 'string' && Number.isFinite(Date.parse(acceptance.expiresAt));
    const canonical = dateIsFinite ? new Date(acceptance.expiresAt).toISOString().replace(/\.000Z$/, 'Z') : '';
    if (!dateIsFinite || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(acceptance.expiresAt) || canonical !== acceptance.expiresAt.replace(/\.000Z$/, 'Z')) errors.push(`${loc}.expiresAt: valid UTC ISO timestamp required`);
  });
  if (errors.length) return output('INVALID RECORD', EXIT.INVALID, errors);

  const checks = new Map(record.checks.map(check => [check.id, check]));
  const findings = new Map(record.findings.map(finding => [finding.id, finding]));
  record.checks.forEach((check, i) => {
    for (const id of check.findingIds ?? []) {
      if (!findings.has(id)) errors.push(`checks[${i}].findingIds: unresolved finding reference`);
      else if (check.result === 'failed' && !findings.get(id).evidenceIds.includes(check.id)) errors.push(`checks[${i}].findingIds: failed check is not part of the linked finding evidence`);
    }
  });
  record.findings.forEach((finding, i) => {
    for (const id of [...finding.evidenceIds, ...(finding.verificationIds ?? [])]) if (!checks.has(id)) errors.push(`findings[${i}]: unresolved evidence reference`);
  });
  record.acceptances.forEach((acceptance, i) => {
    for (const id of acceptance.findingIds) if (!findings.has(id) || findings.get(id).status !== 'accepted') errors.push(`acceptances[${i}].findingIds: must reference actual accepted findings`);
  });
  if (errors.length) return output('INVALID RECORD', EXIT.INVALID, errors);

  const gaps = [], blockers = [], accepted = new Set();
  const revision = record.scope.revision;
  if (!record.environment.authorized) gaps.push('environment: actual testing authorization not established');
  for (const acceptance of record.acceptances) {
    if (acceptance.revision !== revision || Date.parse(acceptance.expiresAt) <= now.getTime()) gaps.push('acceptance: stale revision or expired decision');
    else for (const id of acceptance.findingIds) accepted.add(id);
  }
  const acceptedFailure = check => check.result === 'failed' && check.findingIds.length > 0 && check.findingIds.every(id => accepted.has(id));
  const currentPass = check => check && check.historical !== true && check.revision === revision && check.result === 'passed';
  for (let i = 0; i < record.checks.length; i++) {
    const check = record.checks[i];
    if (check.historical === true) continue;
    if (check.revision !== revision) gaps.push(`checks[${i}]: evidence snapshot does not match`);
    if (check.required && ['not-tested', 'blocked'].includes(check.result)) gaps.push(`checks[${i}]: required verification missing`);
    if (check.required && check.result === 'failed' && !acceptedFailure(check)) blockers.push(`checks[${i}]: required control failed without a linked valid exception`);
  }
  for (let i = 0; i < record.findings.length; i++) {
    const finding = record.findings[i];
    const blocking = finding.confirmed && (['critical', 'high'].includes(finding.severity) || finding.blocksRelease);
    if (finding.status === 'fixed-verified') {
      const verification = finding.verificationIds.map(id => checks.get(id));
      if (!verification.every(currentPass) || !verification.some(check => check.method !== 'manual-inspection')) gaps.push(`findings[${i}]: runtime/automated fix verification missing or not current/passed`);
      if (record.scope.highRisk && finding.fixAuthor.trim() === finding.verifiedBy.trim()) gaps.push(`findings[${i}]: verifier is the implementation author`);
      if (record.scope.highRisk && !verification.some(check => check.reviewer === finding.verifiedBy)) gaps.push(`findings[${i}]: verification records do not identify the claimed separate verifier`);
    } else if (finding.status === 'accepted' && accepted.has(finding.id)) {
      // Validity of authority/artifacts remains an external review responsibility.
    } else if (blocking) blockers.push(`findings[${i}]: confirmed blocking finding remains unaccepted and unresolved`);
    else if (!finding.confirmed || finding.status === 'accepted' || finding.status === 'changed-unverified') gaps.push(`findings[${i}]: unresolved concern, unverified change or invalid acceptance`);
  }
  if (record.scope.highRisk) {
    for (const [domain, method] of DOMAINS) {
      const candidates = record.checks.filter(check => check.historical !== true && check.domain === domain && check.method === method && check.revision === revision);
      const canBeNotApplicable = !['manual-review', 'automated-security'].includes(domain);
      const covered = candidates.some(check => currentPass(check) || (domain !== 'manual-review' && acceptedFailure(check)) || (canBeNotApplicable && check.result === 'not-applicable'));
      if (!covered) gaps.push(`domain ${domain}: required current evidence missing`);
    }
    const reviewedFiles = new Set(record.checks.filter(check => check.domain === 'manual-review' && check.method === 'manual-inspection' && currentPass(check)).flatMap(check => check.files));
    if (record.scope.files.some(file => !reviewedFiles.has(file))) gaps.push('manual-review: declared inspected scope is not covered by source-review records');
  }
  if (!record.checks.some(check => check.required && currentPass(check))) gaps.push('checks: no required executed passing evidence');
  const historicalChecks = record.checks.filter(check => check.historical === true).length;
  const counts = { checks: checks.size, currentChecks: checks.size - historicalChecks, historicalChecks, findings: findings.size, acceptedFindings: accepted.size };
  if (blockers.length) return output('FAIL', EXIT.FAIL, [...blockers, ...gaps], counts);
  if (gaps.length) return output('INCOMPLETE', EXIT.INCOMPLETE, gaps, counts);
  if (accepted.size) return output('CONDITIONAL RISK ACCEPTANCE', EXIT.CONDITIONAL, ['Scoped human risk acceptance asserted; validate authority/decision artifacts externally. This is not an unqualified pass.'], counts);
  return output('PASS WITH EVIDENCE', EXIT.PASS, [], counts);
}

export function readRecord(file) {
  const fd = fs.openSync(file, 'r');
  try {
    if (!fs.fstatSync(fd).isFile()) throw new Error('Use a regular JSON file');
    const data = Buffer.alloc(1024 * 1024 + 1);
    let count = 0;
    while (count < data.length) {
      const read = fs.readSync(fd, data, count, data.length - count, count);
      if (read === 0) break;
      count += read;
    }
    if (count > 1024 * 1024) throw new Error('Record exceeds size limit');
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(data.subarray(0, count)));
  } finally { fs.closeSync(fd); }
}

const main = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (main) {
  let result;
  if (process.argv.length !== 3) result = output('INVALID RECORD', EXIT.INVALID, ['Usage: node scripts/evaluate-release-gate.mjs <record.json>']);
  else {
    try { result = evaluateRecord(readRecord(process.argv[2])); }
    catch { result = output('INVALID RECORD', EXIT.INVALID, ['Record unreadable, oversized, invalid UTF-8 or invalid JSON; no input content is echoed.']); }
  }
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  process.exitCode = result.exitCode;
}
