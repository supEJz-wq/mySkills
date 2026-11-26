import path from 'node:path';
import { fileURLToPath } from 'node:url';

let backend;
try { backend = await import('../../backend-design/scripts/evaluate-release-gate.mjs'); }
catch { backend = null; }
const EXIT = Object.freeze({ PASS: 0, FAIL: 1, INCOMPLETE: 2, CONDITIONAL: 3, INVALID: 64 });
export const DATABASE_DOMAINS = Object.freeze({
  'db-manual-review': 'manual-inspection',
  'db-schema-integrity': 'manual-inspection',
  'db-security-permissions': 'manual-inspection',
  'db-query-review': 'manual-inspection',
  'db-concurrency': 'manual-inspection',
  'db-migration-recovery': 'manual-inspection',
  'db-performance': 'manual-inspection',
  'db-runtime': 'manual-runtime',
  'db-automated': 'automated',
});
const NO_EXCLUSION = new Set(['db-manual-review', 'db-security-permissions', 'db-runtime', 'db-automated']);
const text = value => typeof value === 'string' && value.trim().length > 0;
const known = value => text(value) && !/^(?:unknown|tbd|todo|pending|not[ -]?known|\?)(?:\b|$)/i.test(value.trim());
const strings = value => Array.isArray(value) && value.length > 0 && value.every(text);
const result = (assessment, exitCode, issues, base) => ({
  ...(base ?? {}), assessment, exitCode, issues, provisional: true,
  limitation: 'Supplied database/backend records only. Verify actual engine, roles, artifacts, actors and approval authority externally. No production action is authorized.',
});

export function evaluateDatabaseRecord(record, options = {}) {
  if (!backend) return result('INCOMPLETE', EXIT.INCOMPLETE, ['Companion backend evaluator unavailable; preserve/update the sibling integration explicitly.']);
  const base = backend.evaluateRecord(record, options);
  if (base.exitCode === EXIT.INVALID) return result(base.assessment, base.exitCode, base.issues, base);
  const gaps = [];
  if (record.scope.highRisk !== true) gaps.push('This helper assesses high-risk database releases; actual risk classification cannot be downgraded to bypass required review.');
  const db = record.database;
  if (db === null || typeof db !== 'object' || Array.isArray(db)) gaps.push('database: actual engine/schema/tooling/runtime-context record missing');
  else {
    for (const field of ['engine', 'version', 'driverOrOrm', 'migrationTool', 'schemaRevision', 'runtimePrincipal']) {
      if (!known(db[field])) gaps.push(`database.${field}: actual known value required`);
    }
    if (db.reviewRevision !== record.scope.revision) gaps.push('database.reviewRevision: metadata not bound to current review snapshot');
    if (!strings(db.objects)) gaps.push('database.objects: reviewed database objects required');
  }
  const current = check => check.historical !== true && check.revision === record.scope.revision;
  const passed = check => current(check) && check.result === 'passed';
  for (const [domain, method] of Object.entries(DATABASE_DOMAINS)) {
    const all = record.checks.filter(check => current(check) && check.domain === domain);
    if (all.some(check => check.required !== true)) gaps.push(`domain ${domain}: current evidence must remain required`);
    const candidates = all.filter(check => check.required === true && check.method === method);
    const covered = candidates.some(check => passed(check)
      || (!NO_EXCLUSION.has(domain) && check.result === 'not-applicable')
      || (!['db-manual-review', 'db-security-permissions'].includes(domain) && check.result === 'failed' && base.exitCode === EXIT.CONDITIONAL));
    if (!covered) gaps.push(`domain ${domain}: current required database evidence missing`);
  }
  if (db && strings(db.objects)) {
    const inspected = new Set(record.checks.filter(check => check.domain === 'db-manual-review' && check.method === 'manual-inspection' && passed(check)).flatMap(check => Array.isArray(check.databaseObjects) ? check.databaseObjects : []));
    if (db.objects.some(object => !inspected.has(object))) gaps.push('db-manual-review: declared objects not covered by actual inspection records');
  }
  if (db && typeof db === 'object') {
    for (const [i, check] of record.checks.entries()) {
      if (!current(check) || !check.domain.startsWith('db-') || !['manual-runtime', 'automated'].includes(check.method) || !['passed', 'failed'].includes(check.result)) continue;
      for (const [evidence, declared] of [['databaseEngine', 'engine'], ['databaseVersion', 'version'], ['schemaRevision', 'schemaRevision']]) {
        if (!known(check[evidence]) || check[evidence] !== db[declared]) gaps.push(`checks[${i}].${evidence}: actual tested engine/schema/runtime context must match`);
      }
      const runtimeRow = ['db-runtime', 'db-automated'].includes(check.domain);
      if (!known(check.databasePrincipal) || (runtimeRow && check.databasePrincipal !== db.runtimePrincipal)) gaps.push(`checks[${i}].databasePrincipal: actual principal required; mandatory runtime rows must match the restricted runtime identity`);
      if (!strings(check.databaseObjects) || !strings(db.objects) || check.databaseObjects.some(object => !db.objects.includes(object))) gaps.push(`checks[${i}].databaseObjects: nonempty reviewed-scope object coverage required`);
      if (check.method === 'automated' && (!Number.isSafeInteger(check.testCount) || check.testCount < 1)) gaps.push(`checks[${i}].testCount: positive executed case count required for automated database evidence`);
    }
  }
  const issues = [...base.issues, ...gaps];
  if (base.exitCode === EXIT.FAIL) return result('FAIL', EXIT.FAIL, issues, base);
  if (base.exitCode === EXIT.INCOMPLETE || gaps.length) return result('INCOMPLETE', EXIT.INCOMPLETE, issues, base);
  return result(base.assessment, base.exitCode, issues, base);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let outcome;
  if (!backend) outcome = result('INCOMPLETE', EXIT.INCOMPLETE, ['Companion backend evaluator unavailable.']);
  else if (process.argv.length !== 3) outcome = result('INVALID RECORD', EXIT.INVALID, ['Usage: node scripts/check-database-review.mjs <record.json>']);
  else {
    try { outcome = evaluateDatabaseRecord(backend.readRecord(process.argv[2])); }
    catch { outcome = result('INVALID RECORD', EXIT.INVALID, ['Review record unreadable, oversized, invalid UTF-8 or invalid JSON; input values are not echoed.']); }
  }
  process.stdout.write(JSON.stringify(outcome, null, 2) + '\n');
  process.exitCode = outcome.exitCode;
}
