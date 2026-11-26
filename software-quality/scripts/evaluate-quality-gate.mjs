import path from 'node:path';
import { fileURLToPath } from 'node:url';

let backend, database;
try { backend = await import('../../backend-design/scripts/evaluate-release-gate.mjs'); } catch { backend = null; }
try { database = await import('../../database-design/scripts/check-database-review.mjs'); } catch { database = null; }
export const QUALITY_METHODS = Object.freeze({
  correctness: ['automated'], contracts: ['automated'], 'end-to-end': ['automated'],
  accessibility: ['manual-runtime', 'automated'], performance: ['automated'], reliability: ['automated'],
  'migration-recovery': ['manual-inspection', 'automated'], 'test-data': ['manual-inspection'],
  'ci-delivery': ['manual-inspection', 'automated'],
});
const LAYERS = new Set(['frontend', 'backend', 'database']);
const RUNTIME = new Set(['end-to-end', 'accessibility', 'performance', 'reliability', 'migration-recovery', 'ci-delivery']);
const obj = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 8000;
const list = (value, empty = false) => Array.isArray(value) && (empty || value.length > 0) && value.every(text) && new Set(value).size === value.length;
const layers = value => list(value) && value.every(layer => LAYERS.has(layer));
const out = (assessment, exitCode, issues, base) => ({ ...base, assessment, exitCode, issues, provisional: true,
  limitation: 'Supplied quality/backend/database records only. Verify real artifacts, coverage, actors and approval authority externally. No deployment is authorized.' });

export function evaluateQualityRecord(record, options = {}) {
  if (!backend) return out('INCOMPLETE', 2, ['Companion backend evaluator unavailable.']);
  let base = backend.evaluateRecord(record, options);
  if (base.exitCode === 64) return out(base.assessment, 64, base.issues, base);
  const q = record.quality, gaps = [], errors = [];
  if (!obj(q)) return out(base.exitCode === 1 ? 'FAIL' : 'INCOMPLETE', base.exitCode === 1 ? 1 : 2, [...base.issues, 'quality: declared coverage plan missing'], base);
  if (!layers(q.layers)) errors.push('quality.layers: unique supported layers required');
  if (q.reviewRevision !== record.scope.revision) gaps.push('quality.reviewRevision: plan is not bound to current snapshot');
  if (!Array.isArray(q.requirements)) errors.push('quality.requirements: array required');
  if (!Array.isArray(q.journeys)) errors.push('quality.journeys: array required');
  if (errors.length) return out('INVALID RECORD', 64, errors, base);
  if (q.layers.includes('database') && record.scope.highRisk) {
    if (!database) gaps.push('Companion database evaluator unavailable.');
    else base = database.evaluateDatabaseRecord(record, options);
    if (base.exitCode === 64) return out(base.assessment, 64, base.issues, base);
  }
  const requirements = new Map();
  for (const [i, req] of q.requirements.entries()) {
    const loc = `quality.requirements[${i}]`;
    if (!obj(req)) { errors.push(`${loc}: object required`); continue; }
    if (!Object.hasOwn(QUALITY_METHODS, req.domain) || requirements.has(req.domain)) errors.push(`${loc}.domain: supported unique domain required`);
    else requirements.set(req.domain, req);
    if (typeof req.applicable !== 'boolean' || !text(req.reason) || !text(req.reviewer) || !list(req.checkIds, true)) errors.push(`${loc}: applicability, rationale, reviewer and unique checkIds required`);
    else if (!req.applicable && req.checkIds.length) errors.push(`${loc}: excluded domain cannot claim execution coverage`);
  }
  for (const domain of Object.keys(QUALITY_METHODS)) if (!requirements.has(domain)) gaps.push(`quality domain ${domain}: applicability decision missing`);
  const journeyIds = new Set();
  for (const [i, journey] of q.journeys.entries()) {
    if (!obj(journey) || !text(journey.id) || journeyIds.has(journey.id) || !layers(journey.layers) || !list(journey.checkIds)) errors.push(`quality.journeys[${i}]: unique ID, layers and checkIds required`);
    else journeyIds.add(journey.id);
  }
  if (errors.length) return out('INVALID RECORD', 64, errors, base);
  if (requirements.get('correctness')?.applicable !== true) gaps.push('correctness: required coverage cannot be excluded');
  if (record.scope.highRisk) for (const domain of ['test-data', 'ci-delivery']) if (requirements.get(domain)?.applicable !== true) gaps.push(`${domain}: required high-risk coverage cannot be excluded`);
  const e2e = requirements.get('end-to-end');
  if (q.layers.length > 1 && e2e?.applicable !== true) gaps.push('end-to-end: multiple affected layers require an integrated journey');
  const revision = record.scope.revision;
  const current = check => check && check.historical !== true && check.revision === revision;
  const now = options.now ?? new Date();
  const accepted = new Set(record.acceptances.filter(item => item.revision === revision && Date.parse(item.expiresAt) > now.getTime()).flatMap(item => item.findingIds));
  const covered = check => current(check) && check.required === true && (check.result === 'passed' || (check.result === 'failed' && check.findingIds?.length > 0 && check.findingIds.every(id => accepted.has(id))));
  const checks = new Map(record.checks.map(check => [check.id, check]));
  for (const [i, check] of record.checks.entries()) {
    if (!current(check) || !check.domain.startsWith('quality-')) continue;
    const domain = check.domain.slice('quality-'.length);
    if (!Object.hasOwn(QUALITY_METHODS, domain)) { gaps.push(`checks[${i}]: unknown quality domain`); continue; }
    if (check.required !== true) gaps.push(`checks[${i}]: current quality evidence must remain required`);
    if (!['passed', 'failed'].includes(check.result)) continue;
    if (!layers(check.layers) || check.layers.some(layer => !q.layers.includes(layer))) gaps.push(`checks[${i}].layers: actual in-plan layer coverage required`);
    if (check.method === 'automated' && (!Number.isSafeInteger(check.testCount) || check.testCount < 1)) gaps.push(`checks[${i}].testCount: positive executed case count required`);
    if (RUNTIME.has(domain) && check.method !== 'manual-inspection') {
      const exec = check.execution;
      if (!obj(exec) || exec.boundary !== 'real' || exec.revision !== revision || !['target', 'runtime', 'version'].every(field => text(exec[field]))) gaps.push(`checks[${i}].execution: actual revision-bound runtime evidence required; mocks cannot prove this domain`);
    }
  }
  for (const [domain, req] of requirements) {
    if (!req.applicable) continue;
    const linked = req.checkIds.map(id => checks.get(id));
    if (!linked.length || linked.some(check => !covered(check) || check.domain !== `quality-${domain}`)) gaps.push(`quality domain ${domain}: linked current required execution coverage missing`);
    for (const method of QUALITY_METHODS[domain]) if (!linked.some(check => covered(check) && check.domain === `quality-${domain}` && check.method === method)) gaps.push(`quality domain ${domain}: required ${method} evidence missing`);
  }
  if (e2e?.applicable) {
    if (!q.journeys.length) gaps.push('quality.journeys: actual end-to-end coverage missing');
    const traversed = new Set();
    for (const [i, journey] of q.journeys.entries()) {
      const linked = journey.checkIds.map(id => checks.get(id));
      if (journey.layers.some(layer => !q.layers.includes(layer)) || linked.some(check => !covered(check) || check.domain !== 'quality-end-to-end' || check.method !== 'automated' || !e2e.checkIds.includes(check.id))) {
        gaps.push(`quality.journeys[${i}]: current declared end-to-end evidence required`); continue;
      }
      if (!linked.some(check => layers(check.layers) && journey.layers.every(layer => check.layers.includes(layer)))) gaps.push(`quality.journeys[${i}]: no linked check traverses the complete claimed journey`);
      else for (const layer of journey.layers) traversed.add(layer);
    }
    if (q.layers.some(layer => !traversed.has(layer))) gaps.push('quality.journeys: affected layers not covered by actual complete journeys');
  } else if (q.journeys.length) gaps.push('quality.journeys: inconsistent with excluded end-to-end domain');
  const issues = [...base.issues, ...gaps];
  if (base.exitCode === 1) return out('FAIL', 1, issues, base);
  if (base.exitCode === 2 || gaps.length) return out('INCOMPLETE', 2, issues, base);
  return out(base.assessment, base.exitCode, issues, base);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let result;
  if (!backend) result = out('INCOMPLETE', 2, ['Companion backend evaluator unavailable.']);
  else if (process.argv.length !== 3) result = out('INVALID RECORD', 64, ['Usage: node scripts/evaluate-quality-gate.mjs <record.json>']);
  else {
    try { result = evaluateQualityRecord(backend.readRecord(process.argv[2])); }
    catch { result = out('INVALID RECORD', 64, ['Record unreadable, oversized, invalid UTF-8 or invalid JSON; input values are not echoed.']); }
  }
  process.stdout.write(JSON.stringify(result, null, 2) + '\n'); process.exitCode = result.exitCode;
}
