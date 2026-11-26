import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { evaluateQualityRecord, QUALITY_METHODS } from './evaluate-quality-gate.mjs';
import { DATABASE_DOMAINS } from '../../database-design/scripts/check-database-review.mjs';

const now = new Date('2026-10-26T00:00:00Z');
const run = value => evaluateQualityRecord(value, { now });
// Synthetic records exercise decision logic only; they are not real application evidence.
function fixture(layers = ['frontend', 'backend']) {
  const revision = 'synthetic-final-2', files = ['synthetic/implementation'];
  const record = { schemaVersion: 1, scope: { highRisk: true, revision, reason: 'Synthetic boundary exercise', files, routes: [] }, environment: { name: 'synthetic-only', kind: 'test', authorized: true }, checks: [], findings: [], acceptances: [], quality: { reviewRevision: revision, layers, requirements: [], journeys: [] } };
  const add = (id, domain, method, extra = {}) => {
    const check = { id, domain, method, result: 'passed', required: true, revision, expected: 'Synthetic expected invariant', observed: 'Synthetic observation only', artifact: 'fixture://only', files, reviewer: 'verifier-b', ...(method === 'automated' ? { command: 'synthetic-fixture-command', testCount: 2 } : {}), ...extra };
    record.checks.push(check); return check;
  };
  for (const domain of ['manual-review', 'authorization-data', 'input-output-database', 'rate-resources', 'secrets-configuration', 'manual-runtime', 'automated-security']) add(domain, domain, domain === 'manual-runtime' ? 'manual-runtime' : domain === 'automated-security' ? 'automated' : 'manual-inspection');
  if (layers.includes('database')) {
    record.database = { engine: 'synthetic-engine', version: 'synthetic-version', driverOrOrm: 'synthetic-driver', migrationTool: 'synthetic-runner', runtimePrincipal: 'synthetic-app', schemaRevision: 'synthetic-schema', reviewRevision: revision, objects: ['synthetic-object'] };
    for (const [domain, method] of Object.entries(DATABASE_DOMAINS)) add(domain, domain, method, { databaseObjects: record.database.objects, databaseEngine: record.database.engine, databaseVersion: record.database.version, databasePrincipal: record.database.runtimePrincipal, schemaRevision: record.database.schemaRevision });
  }
  for (const [domain, methods] of Object.entries(QUALITY_METHODS)) {
    const checkIds = methods.map((method, index) => add(`quality-${domain}-${index}`, `quality-${domain}`, method, { layers, ...(method !== 'manual-inspection' ? { execution: { boundary: 'real', target: 'synthetic-target', runtime: 'synthetic-runtime', version: 'synthetic-version', revision } } : {}) }).id);
    record.quality.requirements.push({ domain, applicable: true, reason: 'Synthetic applicable contract', reviewer: 'verifier-b', checkIds });
  }
  record.quality.journeys.push({ id: 'synthetic-journey', layers: [...layers], checkIds: [...record.quality.requirements.find(item => item.domain === 'end-to-end').checkIds] });
  return record;
}
function fail(record, check, accepted = false) {
  check.result = 'failed'; check.findingIds = ['F-1'];
  record.findings.push({ id: 'F-1', severity: 'high', confirmed: true, blocksRelease: true, status: accepted ? 'accepted' : 'open', impact: 'Synthetic serious user impact', location: 'synthetic/implementation', evidenceIds: [check.id] });
  if (accepted) record.acceptances.push({ id: 'A-1', revision: record.scope.revision, findingIds: ['F-1'], approvedBy: 'synthetic-human-owner', approvedByType: 'human', authorityRecord: 'fixture://authority', decisionRecord: 'fixture://decision', reason: 'Synthetic exception', consequences: 'Synthetic residual risk', compensatingControls: ['Synthetic restriction'], expiresAt: '2099-01-01T00:00:00Z' });
}
test('complete supplied cross-layer record gives only a provisional pass', () => {
  const result = run(fixture()); assert.equal(result.exitCode, 0); assert.equal(result.provisional, true); assert.match(result.limitation, /externally/);
});
test('database scope composes the existing database gate', () => {
  const record = fixture(['frontend', 'backend', 'database']); assert.equal(run(record).exitCode, 0);
  delete record.database; assert.equal(run(record).exitCode, 2);
});
for (const domain of Object.keys(QUALITY_METHODS)) test(`missing quality applicability decision ${domain} is incomplete`, () => {
  const record = fixture(); record.quality.requirements = record.quality.requirements.filter(item => item.domain !== domain); assert.equal(run(record).exitCode, 2);
});
test('missing quality plan and stale plan cannot pass', () => {
  const missing = fixture(); delete missing.quality; assert.equal(run(missing).exitCode, 2);
  const stale = fixture(); stale.quality.reviewRevision = 'old'; assert.equal(run(stale).exitCode, 2);
});
test('high-risk manual and automated security reviews cannot be replaced by quality passes', () => {
  for (const domain of ['manual-review', 'automated-security']) {
    const record = fixture(); record.checks = record.checks.filter(check => check.domain !== domain); assert.equal(run(record).exitCode, 2);
  }
});
test('duplicate or unsupported quality domains/layers are invalid', () => {
  for (const alter of [record => record.quality.layers.push('frontend'), record => record.quality.layers.push('unknown'), record => record.quality.requirements.push(record.quality.requirements[0]), record => { record.quality.requirements[0].domain = 'unknown'; }]) {
    const record = fixture(); alter(record); assert.equal(run(record).exitCode, 64);
  }
});
test('optional, blocked, historical, wrong-method and unrelated domain evidence cannot cover a requirement', () => {
  for (const alter of [check => { check.required = false; }, check => { check.result = 'blocked'; }, check => { check.historical = true; check.required = false; check.revision = 'old'; }, check => { check.method = 'manual-inspection'; }, check => { check.domain = 'automated-security'; }]) {
    const record = fixture(); alter(record.checks.find(check => check.domain === 'quality-correctness')); assert.notEqual(run(record).exitCode, 0);
  }
});
test('automated count cannot be omitted, zero or unsafe', () => {
  for (const count of [undefined, 0, Number.MAX_SAFE_INTEGER + 1]) {
    const record = fixture(); record.checks.find(check => check.domain === 'quality-correctness').testCount = count; assert.notEqual(run(record).exitCode, 0);
  }
});
test('real runtime-sensitive coverage cannot be replaced by mock, absent or stale execution metadata', () => {
  for (const alter of [check => { delete check.execution; }, check => { check.execution.boundary = 'mock'; }, check => { check.execution.revision = 'old'; }, check => { delete check.execution.version; }]) {
    const record = fixture(); alter(record.checks.find(check => check.domain === 'quality-end-to-end')); assert.equal(run(record).exitCode, 2);
  }
});
test('multiple layers require actual complete journeys, not assembled partial test passes', () => {
  const missing = fixture(); missing.quality.journeys = []; assert.equal(run(missing).exitCode, 2);
  const partial = fixture(), full = partial.checks.find(check => check.domain === 'quality-end-to-end'); full.layers = ['frontend'];
  const second = { ...full, id: 'partial-backend', layers: ['backend'] }; partial.checks.push(second);
  partial.quality.requirements.find(item => item.domain === 'end-to-end').checkIds.push(second.id);
  partial.quality.journeys[0].checkIds.push(second.id); assert.equal(run(partial).exitCode, 2);
});
test('journey evidence must be declared end-to-end coverage on supported layers', () => {
  for (const alter of [record => { record.quality.journeys[0].checkIds = ['quality-correctness-0']; }, record => { record.quality.journeys[0].layers = ['database']; }, record => { record.checks.find(check => check.domain === 'quality-end-to-end').layers = ['database']; }]) {
    const record = fixture(); alter(record); assert.equal(run(record).exitCode, 2);
  }
});
test('reasoned single-layer exclusion is allowed but cannot exclude required high-risk domains', () => {
  const single = fixture(['backend']), e2e = single.quality.requirements.find(item => item.domain === 'end-to-end');
  e2e.applicable = false; e2e.reason = 'Synthetic isolated library, no integrated journey claimed'; e2e.checkIds = []; single.quality.journeys = [];
  single.checks = single.checks.filter(check => check.domain !== 'quality-end-to-end'); assert.equal(run(single).exitCode, 0);
  for (const domain of ['correctness', 'test-data', 'ci-delivery']) {
    const record = structuredClone(single), req = record.quality.requirements.find(item => item.domain === domain); req.applicable = false; req.checkIds = []; assert.equal(run(record).exitCode, 2);
  }
});
test('demonstrated blocker preserves FAIL despite missing unrelated quality evidence', () => {
  const record = fixture(); fail(record, record.checks.find(check => check.domain === 'quality-accessibility')); record.quality.journeys = []; assert.equal(run(record).exitCode, 1);
});
test('accepted executed quality failure is conditional and cannot waive missing review or runtime evidence', () => {
  const record = fixture(), check = record.checks.find(check => check.domain === 'quality-reliability'); fail(record, check, true); assert.equal(run(record).exitCode, 3);
  delete check.execution; assert.equal(run(record).exitCode, 2);
  const missing = fixture(); fail(missing, missing.checks.find(check => check.domain === 'quality-correctness'), true); missing.checks = missing.checks.filter(check => check.domain !== 'manual-review'); assert.equal(run(missing).exitCode, 2);
});
test('expired acceptance and an unrelated failed control cannot yield conditional approval', () => {
  const record = fixture(); fail(record, record.checks.find(check => check.domain === 'quality-reliability'), true); record.acceptances[0].expiresAt = '2020-01-01T00:00:00Z'; assert.equal(run(record).exitCode, 1);
  const other = fixture(); fail(other, other.checks.find(check => check.domain === 'quality-reliability'), true);
  const control = other.checks.find(check => check.domain === 'quality-correctness'); control.result = 'failed'; control.findingIds = ['F-2']; other.findings.push({ ...other.findings[0], id: 'F-2', status: 'open', evidenceIds: [control.id] }); assert.equal(run(other).exitCode, 1);
});
test('malformed records fail safely', () => {
  assert.equal(run(null).exitCode, 64);
  const record = fixture(); record.quality.requirements[0].checkIds = [null]; assert.equal(run(record).exitCode, 64);
});
test('CLI preserves pass, fail, incomplete, conditional and invalid exits without echoing input', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'quality-gate-fixture-'));
  try {
    const values = [fixture(), fixture(), fixture(), fixture()]; fail(values[1], values[1].checks.find(check => check.domain === 'quality-correctness')); delete values[2].quality; fail(values[3], values[3].checks.find(check => check.domain === 'quality-correctness'), true);
    const script = fileURLToPath(new URL('./evaluate-quality-gate.mjs', import.meta.url));
    for (const [i, value] of values.entries()) {
      const file = path.join(temp, `${i}.json`); fs.writeFileSync(file, JSON.stringify(value));
      const result = spawnSync(process.execPath, [script, file], { encoding: 'utf8' }); if (result.error) throw result.error; assert.equal(result.status, [0, 1, 2, 3][i]);
    }
    const bad = path.join(temp, 'bad.json'); fs.writeFileSync(bad, '{"secret-marker":');
    const invalid = spawnSync(process.execPath, [script, bad], { encoding: 'utf8' }); assert.equal(invalid.status, 64); assert.doesNotMatch(invalid.stdout, /secret-marker/);
    const copy = path.join(temp, 'evaluate-quality-gate.mjs'); fs.copyFileSync(script, copy);
    const missing = spawnSync(process.execPath, [copy, bad], { encoding: 'utf8' }); assert.equal(missing.status, 2);
  } finally {
    assert.equal(path.dirname(fs.realpathSync(temp)), fs.realpathSync(os.tmpdir())); assert.ok(path.basename(temp).startsWith('quality-gate-fixture-'));
    fs.rmSync(temp, { recursive: true });
  }
});
