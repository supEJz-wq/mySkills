import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { evaluateDatabaseRecord } from './check-database-review.mjs';

const now = new Date('2026-10-25T00:00:00Z');
const run = value => evaluateDatabaseRecord(value, { now });
const dbDomains = ['db-manual-review', 'db-schema-integrity', 'db-security-permissions', 'db-query-review', 'db-concurrency', 'db-migration-recovery', 'db-performance', 'db-runtime', 'db-automated'];
const backendDomains = ['manual-review', 'authorization-data', 'input-output-database', 'rate-resources', 'secrets-configuration', 'manual-runtime', 'automated-security'];

// Purely synthetic evidence records test the helper, not any actual database review.
function fixture() {
  const record = {
    schemaVersion: 1,
    scope: { highRisk: true, revision: 'fixture-code-2', reason: 'Synthetic checker test', files: ['schema/example.sql'], routes: [] },
    environment: { name: 'synthetic-fixture', kind: 'test', authorized: true },
    database: { engine: 'fixture-engine', version: 'fixture-version', driverOrOrm: 'fixture-driver', migrationTool: 'fixture-runner', schemaRevision: 'fixture-schema-2', reviewRevision: 'fixture-code-2', runtimePrincipal: 'fixture-app-role', objects: ['accounts'] },
    checks: [], findings: [], acceptances: [],
  };
  for (const [i, domain] of backendDomains.entries()) record.checks.push({
    id: `backend-${i}`, domain, method: i < 5 ? 'manual-inspection' : i === 5 ? 'manual-runtime' : 'automated', required: true,
    result: 'passed', revision: record.scope.revision, expected: 'Synthetic expected result', observed: 'Synthetic observed result', artifact: 'fixture://evidence', files: record.scope.files,
    reviewer: 'verifier-b', ...(i === 6 ? { command: 'synthetic-security-tests', testCount: 2 } : {}),
  });
  for (const [i, domain] of dbDomains.entries()) record.checks.push({
    id: `database-${i}`, domain, method: i < 7 ? 'manual-inspection' : i === 7 ? 'manual-runtime' : 'automated', required: true,
    result: 'passed', revision: record.scope.revision, expected: 'Synthetic database invariant', observed: 'Synthetic observation', artifact: 'fixture://database-evidence', files: record.scope.files,
    reviewer: 'verifier-b', databaseObjects: ['accounts'], databaseEngine: record.database.engine, databaseVersion: record.database.version, databasePrincipal: record.database.runtimePrincipal, schemaRevision: record.database.schemaRevision,
    ...(i === 8 ? { command: 'synthetic-real-engine-tests', testCount: 3 } : {}),
  });
  return record;
}
function finding(record, check, status = 'open') {
  record.findings.push({ id: 'F-1', severity: 'high', confirmed: true, blocksRelease: true, status, impact: 'Synthetic integrity impact', location: 'schema/example.sql', evidenceIds: [check.id] });
}
function acceptance(record) {
  record.acceptances.push({ id: 'A-1', revision: record.scope.revision, findingIds: ['F-1'], approvedBy: 'synthetic-human-owner', approvedByType: 'human', authorityRecord: 'fixture://authority', decisionRecord: 'fixture://decision', reason: 'Synthetic exception only', consequences: 'Synthetic residual risk', compensatingControls: ['Synthetic restriction'], expiresAt: '2027-01-01T00:00:00Z' });
}

test('complete supplied database/backend records yield a provisional structural pass', () => {
  const out = run(fixture()); assert.equal(out.exitCode, 0); assert.equal(out.provisional, true); assert.match(out.limitation, /externally/);
});
for (const domain of dbDomains) test(`missing ${domain} cannot pass`, () => {
  const value = fixture(); value.checks = value.checks.filter(check => check.domain !== domain); assert.equal(run(value).exitCode, 2);
});
test('missing backend review is not replaced by database evidence', () => {
  const value = fixture(); value.checks = value.checks.filter(check => check.domain !== 'manual-review'); assert.equal(run(value).exitCode, 2);
});
test('unknown engine, missing schema/tooling and uncovered database objects are incomplete', () => {
  const variants = [
    value => { delete value.database; }, value => { value.database.engine = 'unknown'; },
    value => { delete value.database.schemaRevision; }, value => { delete value.database.driverOrOrm; },
    value => { value.database.objects.push('unreviewed'); }, value => { value.database.reviewRevision = 'old'; },
  ];
  for (const change of variants) { const value = fixture(); change(value); assert.equal(run(value).exitCode, 2); }
});
test('substitute engine/version/principal/schema cannot masquerade as runtime evidence', () => {
  for (const field of ['databaseEngine', 'databaseVersion', 'databasePrincipal', 'schemaRevision']) {
    for (const domain of ['db-runtime', 'db-automated']) {
      const value = fixture(); value.checks.find(check => check.domain === domain)[field] = 'different-fixture-context'; assert.equal(run(value).exitCode, 2);
    }
  }
});
test('mandatory database evidence cannot become optional, historical or wrong-method coverage', () => {
  for (const alter of [
    check => { check.required = false; },
    check => { check.historical = true; check.required = false; check.revision = 'fixture-old'; },
    check => { check.method = 'automated'; check.command = 'synthetic-source-substitution'; },
  ]) {
    const value = fixture(); alter(value.checks.find(check => check.domain === 'db-manual-review')); assert.equal(run(value).exitCode, 2);
  }
});
test('required manual/security/runtime/automated rows cannot be excluded', () => {
  for (const domain of ['db-manual-review', 'db-security-permissions', 'db-runtime', 'db-automated']) {
    const value = fixture(), check = value.checks.find(item => item.domain === domain);
    check.result = 'not-applicable'; check.reason = 'Synthetic asserted exclusion'; assert.equal(run(value).exitCode, 2);
  }
});
test('a genuinely reviewed non-impact row can be not applicable with rationale', () => {
  const value = fixture(), check = value.checks.find(item => item.domain === 'db-performance');
  check.result = 'not-applicable'; check.reason = 'Synthetic non-executable model documentation scope; no performance behavior changed';
  assert.equal(run(value).exitCode, 0);
  delete check.reason; assert.equal(run(value).exitCode, 64);
});
test('blocked or zero-discovery database verification cannot pass', () => {
  const value = fixture(); value.checks.find(check => check.domain === 'db-runtime').result = 'blocked'; assert.equal(run(value).exitCode, 2);
  const empty = fixture(); empty.checks.find(check => check.domain === 'db-automated').testCount = 0; assert.equal(run(empty).exitCode, 64);
});
test('automated database evidence must record an executed test count', () => {
  const value = fixture(); delete value.checks.find(check => check.domain === 'db-automated').testCount;
  assert.equal(run(value).exitCode, 2);
});
test('executed database checks must identify reviewed objects', () => {
  for (const domain of ['db-runtime', 'db-automated']) {
    for (const objects of [undefined, [], ['outside-reviewed-scope']]) {
      const value = fixture(); value.checks.find(check => check.domain === domain).databaseObjects = objects;
      assert.equal(run(value).exitCode, 2);
    }
  }
});
test('additional database runtime verification cannot omit its actual context', () => {
  for (const field of ['databaseEngine', 'databaseVersion', 'databasePrincipal', 'schemaRevision']) {
    const value = fixture(), extra = { ...value.checks.find(check => check.domain === 'db-runtime'), id: 'extra-runtime', domain: 'db-migration-runtime' };
    delete extra[field]; value.checks.push(extra);
    assert.equal(run(value).exitCode, 2);
  }
});
test('additional migration-role evidence is allowed with explicit correct provenance', () => {
  const value = fixture();
  value.checks.push({ ...value.checks.find(check => check.domain === 'db-runtime'), id: 'migration-runtime', domain: 'db-migration-runtime', databasePrincipal: 'fixture-migration-role' });
  assert.equal(run(value).exitCode, 0);
});
test('known unaccepted blocker keeps FAIL precedence despite missing metadata', () => {
  const value = fixture(); finding(value, value.checks[0]); delete value.database;
  assert.equal(run(value).exitCode, 1);
});
test('accepted executed control failure remains conditional and cannot waive missing review', () => {
  const value = fixture(), check = value.checks.find(item => item.domain === 'db-runtime');
  check.result = 'failed'; check.findingIds = ['F-1']; finding(value, check, 'accepted'); acceptance(value);
  assert.equal(run(value).exitCode, 3);
  value.checks = value.checks.filter(item => item.domain !== 'db-manual-review'); assert.equal(run(value).exitCode, 2);
});
test('completed security inspection and an accepted failed source-level control remain distinct', () => {
  const value = fixture(), review = value.checks.find(item => item.domain === 'db-security-permissions');
  const control = { ...review, id: 'tenant-policy-control', domain: 'db-tenant-policy-control', result: 'failed', expected: 'Synthetic other-tenant access is denied', observed: 'Synthetic policy defect identified in inspected implementation', findingIds: ['F-1'] };
  value.checks.push(control); finding(value, control, 'accepted'); acceptance(value);
  assert.equal(run(value).exitCode, 3);
  // Moving the failed expectation onto the completion row does not waive inspection.
  const incomplete = fixture(), failedReview = incomplete.checks.find(item => item.domain === 'db-security-permissions');
  failedReview.result = 'failed'; failedReview.findingIds = ['F-1']; finding(incomplete, failedReview, 'accepted'); acceptance(incomplete);
  assert.equal(run(incomplete).exitCode, 2);
});
test('independently verified fix can retain original historical database failure', () => {
  const value = fixture(), original = { ...value.checks.find(item => item.domain === 'db-runtime'), id: 'original-db-failure', revision: 'fixture-old', result: 'failed', findingIds: ['F-1'], historical: true, required: false };
  value.checks.push(original); finding(value, original, 'fixed-verified');
  Object.assign(value.findings[0], { verificationIds: ['database-7', 'database-8'], fixAuthor: 'author-a', verifiedBy: 'verifier-b', independentEvidence: 'fixture://independent-review' });
  assert.equal(run(value).exitCode, 0);
  value.findings[0].verifiedBy = 'author-a'; assert.equal(run(value).exitCode, 2);
});
test('malformed record and asserted low risk do not produce a database release pass', () => {
  assert.equal(run(null).exitCode, 64);
  const value = fixture(); value.scope.highRisk = false; assert.equal(run(value).exitCode, 2);
});
test('CLI preserves every final status exit, rejects malformed JSON, and reports missing companion', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'database-gate-fixture-'));
  const script = fileURLToPath(new URL('./check-database-review.mjs', import.meta.url));
  const files = [];
  try {
    const cases = [fixture(), fixture(), fixture(), fixture()];
    finding(cases[1], cases[1].checks[0]); delete cases[2].database;
    finding(cases[3], cases[3].checks[0], 'accepted'); acceptance(cases[3]); cases[3].acceptances[0].expiresAt = '2099-01-01T00:00:00Z';
    for (const [i, value] of cases.entries()) {
      const file = path.join(temp, `record-${i}.json`); files.push(file); fs.writeFileSync(file, JSON.stringify(value));
      const child = spawnSync(process.execPath, [script, file], { encoding: 'utf8' }); if (child.error) throw child.error;
      assert.equal(child.status, [0, 1, 2, 3][i]);
    }
    const bad = path.join(temp, 'bad.json'); files.push(bad); fs.writeFileSync(bad, '{"sensitive-marker":');
    const invalid = spawnSync(process.execPath, [script, bad], { encoding: 'utf8' }); if (invalid.error) throw invalid.error;
    assert.equal(invalid.status, 64); assert.doesNotMatch(invalid.stdout, /sensitive-marker/);
    const isolated = path.join(temp, 'scripts'); fs.mkdirSync(isolated);
    const copy = path.join(isolated, 'check-database-review.mjs'); files.push(copy); fs.copyFileSync(script, copy);
    const missing = spawnSync(process.execPath, [copy, bad], { encoding: 'utf8' }); if (missing.error) throw missing.error;
    assert.equal(missing.status, 2);
  } finally {
    for (const file of files) if (fs.existsSync(file)) fs.unlinkSync(file);
    const isolated = path.join(temp, 'scripts'); if (fs.existsSync(isolated)) fs.rmdirSync(isolated);
    fs.rmdirSync(temp);
  }
});
