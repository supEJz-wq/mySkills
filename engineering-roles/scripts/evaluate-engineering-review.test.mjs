import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { evaluateEngineeringRecord, ROLES } from './evaluate-engineering-review.mjs';
import { QUALITY_METHODS } from '../../software-quality/scripts/evaluate-quality-gate.mjs';
import { DATABASE_DOMAINS } from '../../database-design/scripts/check-database-review.mjs';

const now = new Date('2026-10-26T00:00:00Z');
const run = value => evaluateEngineeringRecord(value, { now });
// Synthetic records test consistency only, never actual Git, CI or application controls.
function fixture(roles = ['senior-code-reviewer']) {
  const revision = 'synthetic-snapshot-2', files = ['synthetic/source'];
  const record = { schemaVersion: 1, scope: { highRisk: true, revision, reason: 'Synthetic risk fixture', files, routes: [] }, environment: { name: 'synthetic-test', kind: 'test', authorized: true }, checks: [], findings: [], acceptances: [], engineering: { purpose: 'scoped-review', reviewRevision: revision, requiredRoles: [...roles], reviews: [] } };
  for (const domain of ['manual-review', 'authorization-data', 'input-output-database', 'rate-resources', 'secrets-configuration', 'manual-runtime', 'automated-security']) record.checks.push({ id: domain, domain, method: domain === 'manual-runtime' ? 'manual-runtime' : domain === 'automated-security' ? 'automated' : 'manual-inspection', result: 'passed', required: true, revision, expected: 'Synthetic expected behavior', observed: 'Synthetic observed behavior', artifact: 'fixture://only', files, reviewer: 'reviewer-b', ...(domain === 'automated-security' ? { command: 'synthetic-tests-only', testCount: 3 } : {}) });
  for (const role of roles) record.engineering.reviews.push({ role, reviewer: 'reviewer-b', revision, files: [...files], checkIds: ['manual-review', 'automated-security'] });
  if (roles.includes('secure-git-workflow')) record.engineering.git = { available: true, reviewRevision: revision, head: 'synthetic-head', branch: 'synthetic-branch', baseRevision: 'synthetic-base', statusArtifact: 'fixture://status', inspected: { staged: true, unstaged: true, untracked: true } };
  return record;
}
function addQuality(record) {
  const revision = record.scope.revision;
  record.quality = { reviewRevision: revision, layers: ['backend'], requirements: [], journeys: [] };
  for (const [domain, methods] of Object.entries(QUALITY_METHODS)) {
    const ids = methods.map((method, i) => {
      const id = `quality-${domain}-${i}`;
      record.checks.push({ id, domain: `quality-${domain}`, method, result: 'passed', required: true, revision, expected: 'Synthetic expectation', observed: 'Synthetic observation', artifact: 'fixture://quality', files: record.scope.files, reviewer: 'reviewer-b', layers: ['backend'], ...(method === 'automated' ? { command: 'synthetic-tests', testCount: 2 } : {}), ...(method !== 'manual-inspection' ? { execution: { boundary: 'real', target: 'synthetic-only', runtime: 'synthetic-runtime', version: 'synthetic-version', revision } } : {}) }); return id;
    });
    record.quality.requirements.push({ domain, applicable: true, reason: 'Synthetic applicability', reviewer: 'reviewer-b', checkIds: ids });
  }
  record.quality.journeys.push({ id: 'synthetic-complete-journey', layers: ['backend'], checkIds: ['quality-end-to-end-0'] });
}
function addDatabase(record) {
  record.database = { engine: 'synthetic-engine', version: 'synthetic-version', driverOrOrm: 'synthetic-driver', migrationTool: 'synthetic-runner', schemaRevision: 'synthetic-schema', reviewRevision: record.scope.revision, runtimePrincipal: 'synthetic-runtime', objects: ['synthetic-object'] };
  for (const [domain, method] of Object.entries(DATABASE_DOMAINS)) record.checks.push({ ...record.checks[0], id: domain, domain, method, databaseObjects: record.database.objects, databaseEngine: record.database.engine, databaseVersion: record.database.version, databasePrincipal: record.database.runtimePrincipal, schemaRevision: record.database.schemaRevision, ...(method === 'automated' ? { command: 'synthetic-engine-tests', testCount: 2 } : {}) });
}
function failure(record, check, accepted = false) {
  check.result = 'failed'; check.findingIds = ['F-1'];
  record.findings.push({ id: 'F-1', severity: 'high', confirmed: true, blocksRelease: true, status: accepted ? 'accepted' : 'open', impact: 'Synthetic serious risk', location: 'synthetic/source', evidenceIds: [check.id] });
  if (accepted) record.acceptances.push({ id: 'A-1', revision: record.scope.revision, findingIds: ['F-1'], approvedBy: 'synthetic-human', approvedByType: 'human', authorityRecord: 'fixture://authority', decisionRecord: 'fixture://decision', reason: 'Synthetic exception', consequences: 'Synthetic consequence', compensatingControls: ['Synthetic limit'], expiresAt: '2099-01-01T00:00:00Z' });
}

for (const role of ROLES) test(`complete supplied ${role} evidence yields only a provisional scoped pass`, () => {
  const result = run(fixture([role])); assert.equal(result.exitCode, 0); assert.equal(result.provisional, true); assert.match(result.limitation, /externally/);
});
test('one actor can perform multiple roles without creating an independence claim', () => { assert.equal(run(fixture(ROLES)).exitCode, 0); });
test('missing role plan, selected review and source file coverage cannot pass', () => {
  for (const alter of [record => { delete record.engineering; }, record => { record.engineering.reviews = []; }, record => { record.scope.files.push('unreviewed'); }]) { const record = fixture(); alter(record); assert.equal(run(record).exitCode, 2); }
});
test('duplicate, unsupported or malformed role records are invalid', () => {
  for (const alter of [record => { record.engineering.requiredRoles.push('unknown-role'); }, record => { record.engineering.requiredRoles.push(record.engineering.requiredRoles[0]); }, record => { record.engineering.reviews.push(record.engineering.reviews[0]); }, record => { record.engineering.reviews[0].files = []; }, record => { record.engineering.purpose = 'auto-approve'; }]) { const record = fixture(); alter(record); assert.equal(run(record).exitCode, 64); }
});
test('role inspection must identify its actual reviewer and current scope', () => {
  for (const alter of [review => { review.reviewer = 'unrecorded-actor'; }, review => { review.revision = 'old'; }, review => { review.files = ['outside']; }]) { const record = fixture(); alter(record.engineering.reviews[0]); assert.equal(run(record).exitCode, 2); }
  const stale = fixture(); stale.engineering.reviewRevision = 'old'; assert.equal(run(stale).exitCode, 2);
});
test('high-risk source-only or automation-only role evidence is incomplete', () => {
  for (const ids of [['manual-review'], ['automated-security']]) { const record = fixture(); record.engineering.reviews[0].checkIds = ids; assert.equal(run(record).exitCode, 2); }
});
test('optional, stale, historical, unknown or not-applicable evidence cannot cover role execution', () => {
  for (const alter of [check => { check.required = false; }, check => { check.revision = 'old'; }, check => { check.historical = true; check.required = false; check.revision = 'old'; }, check => { check.result = 'not-applicable'; check.reason = 'Synthetic excluded check'; }]) {
    const record = fixture(); const extra = { ...record.checks.find(check => check.id === 'automated-security'), id: 'extra', domain: 'extra-control' }; alter(extra); record.checks.push(extra); record.engineering.reviews[0].checkIds = ['manual-review', 'extra']; assert.notEqual(run(record).exitCode, 0);
  }
  const missing = fixture(); missing.engineering.reviews[0].checkIds.push('unresolved'); assert.equal(run(missing).exitCode, 2);
});
test('omitted, zero or unsafe executed automation counts cannot pass', () => {
  for (const count of [undefined, 0, Number.MAX_SAFE_INTEGER + 1]) { const record = fixture(); record.checks.find(check => check.id === 'automated-security').testCount = count; assert.notEqual(run(record).exitCode, 0); }
});
test('low-risk scoped inspection can remain proportionate', () => {
  const record = fixture(); record.scope.highRisk = false; record.engineering.reviews[0].checkIds = ['manual-review']; assert.equal(run(record).exitCode, 0);
});
test('required blocked execution is BLOCKED and never a release pass', () => {
  const record = fixture(); record.checks.find(check => check.id === 'automated-security').result = 'blocked'; const result = run(record);
  assert.equal(result.assessment, 'BLOCKED'); assert.equal(result.releaseAssessment, 'INCOMPLETE'); assert.equal(result.exitCode, 2);
});
test('unperformed but unblocked execution is INCOMPLETE', () => {
  const record = fixture(); record.checks.find(check => check.id === 'automated-security').result = 'not-tested'; assert.equal(run(record).assessment, 'INCOMPLETE');
});
test('known unaccepted blocker takes precedence over missing or blocked evidence', () => {
  const record = fixture(); failure(record, record.checks.find(check => check.id === 'manual-runtime')); record.checks.find(check => check.id === 'automated-security').result = 'blocked'; delete record.engineering;
  assert.equal(run(record).assessment, 'FAIL');
});
test('scoped valid acceptance is conditional and cannot waive missing inspection', () => {
  const record = fixture(); failure(record, record.checks.find(check => check.id === 'automated-security'), true); assert.equal(run(record).exitCode, 3);
  record.engineering.reviews[0].checkIds = ['automated-security']; assert.equal(run(record).exitCode, 2);
});
test('expired acceptance cannot supply execution coverage', () => {
  const record = fixture(); failure(record, record.checks.find(check => check.id === 'automated-security'), true); record.acceptances[0].expiresAt = '2020-01-01T00:00:00Z'; assert.equal(run(record).exitCode, 1);
});
test('changing role labels does not make a same-author security fix independently verified', () => {
  const record = fixture(['senior-code-reviewer']);
  record.findings.push({ id:'F-1',severity:'high',confirmed:true,blocksRelease:true,status:'fixed-verified',impact:'Synthetic vulnerability impact',location:'synthetic/source',evidenceIds:['manual-review'],verificationIds:['automated-security'],fixAuthor:'reviewer-b',verifiedBy:'reviewer-b',independentEvidence:'fixture://asserted-only' });
  assert.equal(run(record).exitCode,2);
});
test('secure Git needs actual current staged, unstaged, untracked and comparison context', () => {
  for (const alter of [git => { git.available = false; }, git => { git.reviewRevision = 'old'; }, git => { git.head = 'unknown'; }, git => { delete git.baseRevision; }, git => { delete git.statusArtifact; }, git => { git.inspected.staged = false; }, git => { git.inspected.unstaged = false; }, git => { git.inspected.untracked = false; }]) {
    const record = fixture(['secure-git-workflow']); alter(record.engineering.git); assert.equal(run(record).exitCode, 2);
  }
});
test('release-readiness must compose actual quality evidence, not a scoped security pass', () => {
  const record = fixture(); record.engineering.purpose = 'release-readiness'; assert.equal(run(record).exitCode, 2);
  addQuality(record); assert.equal(run(record).exitCode, 0);
  record.checks.find(check => check.domain === 'quality-end-to-end').execution.boundary = 'mock'; assert.equal(run(record).exitCode, 2);
});
test('high-risk scoped database metadata composes database requirements', () => {
  const record = fixture(); addDatabase(record); assert.equal(run(record).exitCode, 0);
  delete record.database.runtimePrincipal; assert.equal(run(record).exitCode, 2);
});
test('malformed input fails safely', () => { assert.equal(run(null).exitCode, 64); });
test('CLI preserves all five outcomes and invalid input without executing Git or production actions', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'engineering-review-fixture-'));
  try {
    const script = fileURLToPath(new URL('./evaluate-engineering-review.mjs', import.meta.url));
    const values = [fixture(), fixture(), fixture(), fixture(), fixture()];
    failure(values[1], values[1].checks.find(check => check.id === 'automated-security')); delete values[2].engineering;
    values[3].checks.find(check => check.id === 'automated-security').result = 'blocked'; failure(values[4], values[4].checks.find(check => check.id === 'automated-security'), true);
    for (const [i, value] of values.entries()) {
      const file = path.join(temp, `${i}.json`); fs.writeFileSync(file, JSON.stringify(value)); const result = spawnSync(process.execPath, [script, file], { encoding: 'utf8' }); if (result.error) throw result.error;
      assert.equal(result.status, [0, 1, 2, 2, 3][i]); assert.equal(JSON.parse(result.stdout).assessment, ['PASS WITH EVIDENCE', 'FAIL', 'INCOMPLETE', 'BLOCKED', 'CONDITIONAL RISK ACCEPTANCE'][i]);
    }
    const bad = path.join(temp, 'bad.json'); fs.writeFileSync(bad, '{"secret-marker":'); const invalid = spawnSync(process.execPath, [script, bad], { encoding: 'utf8' }); assert.equal(invalid.status, 64); assert.doesNotMatch(invalid.stdout, /secret-marker/);
    const copy = path.join(temp, 'evaluate-engineering-review.mjs'); fs.copyFileSync(script, copy); const missing = spawnSync(process.execPath, [copy, bad], { encoding: 'utf8' }); assert.equal(missing.status, 2);
  } finally {
    assert.equal(path.dirname(fs.realpathSync(temp)), fs.realpathSync(os.tmpdir())); assert.ok(path.basename(temp).startsWith('engineering-review-fixture-')); fs.rmSync(temp, { recursive: true });
  }
});
