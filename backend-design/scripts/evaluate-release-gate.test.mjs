import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { evaluateRecord, readRecord, EXIT } from './evaluate-release-gate.mjs';

const now = new Date('2026-10-25T00:00:00Z');
const run = record => evaluateRecord(record, { now });
const domains = ['manual-review', 'authorization-data', 'input-output-database', 'rate-resources', 'secrets-configuration', 'manual-runtime', 'automated-security'];

// Synthetic records test evaluator behavior. They are not application review evidence.
function fixture() {
  return {
    schemaVersion: 1,
    scope: { revision: 'fixture-snapshot-1', highRisk: true, reason: 'Synthetic evaluator test', files: ['src/orders.ts'], routes: ['/orders/:id'] },
    environment: { name: 'synthetic-only', kind: 'test', authorized: true },
    checks: domains.map((domain, i) => ({
      id: `check-${i}`, domain, method: i < 5 ? 'manual-inspection' : i === 5 ? 'manual-runtime' : 'automated',
      result: 'passed', revision: 'fixture-snapshot-1', expected: 'Synthetic invariant', observed: 'Synthetic observation',
      artifact: `fixture://check-${i}`, required: true, files: ['src/orders.ts'], reviewer: 'reviewer-b',
      ...(i === 6 ? { command: 'synthetic-runner security-cases', testCount: 4 } : {}),
    })),
    findings: [], acceptances: [],
  };
}
function addFinding(record, overrides = {}) {
  record.findings.push({ id: 'F-1', severity: 'high', status: 'open', confirmed: true, blocksRelease: true, impact: 'Synthetic cross-tenant exposure', location: 'src/orders.ts', evidenceIds: ['check-1'], nonBlockingReason: 'Synthetic evaluator fixture; real impact classification requires review', ...overrides });
}
function addAcceptance(record, overrides = {}) {
  record.acceptances.push({ id: 'A-1', revision: record.scope.revision, findingIds: ['F-1'], approvedBy: 'human-risk-owner', approvedByType: 'human', authorityRecord: 'fixture://authority', decisionRecord: 'fixture://decision', reason: 'Synthetic bounded exception', consequences: 'Synthetic residual risk', compensatingControls: ['Synthetic restriction'], expiresAt: '2027-01-01T00:00:00Z', ...overrides });
}

test('complete synthetic evidence yields a provisional pass only', () => {
  const result = run(fixture());
  assert.equal(result.exitCode, EXIT.PASS);
  assert.equal(result.assessment, 'PASS WITH EVIDENCE');
  assert.equal(result.provisional, true);
  assert.match(result.limitation, /external verification/);
});
for (const domain of domains) test(`missing mandatory ${domain} cannot pass`, () => {
  const record = fixture(); record.checks = record.checks.filter(check => check.domain !== domain);
  assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
});
test('source-only and scan-only records cannot pass high risk', () => {
  for (const method of ['manual-inspection', 'automated']) {
    const record = fixture(); record.checks = record.checks.filter(check => check.method === method);
    assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
  }
});
test('blocked runtime remains incomplete', () => {
  const record = fixture(); record.checks[5].result = 'blocked';
  assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
});
test('not-tested required automation remains incomplete', () => {
  const record = fixture(); record.checks[6].result = 'not-tested';
  assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
});
test('unknown result, severity, duplicate and unresolved IDs never pass', () => {
  const cases = [
    record => { record.checks[0].result = 'looks-secure'; },
    record => { record.checks.push({ ...record.checks[0] }); },
    record => { addFinding(record, { severity: 'informational' }); },
    record => { addFinding(record, { evidenceIds: ['missing'] }); },
    record => { record.checks[1].result = 'failed'; record.checks[1].findingIds = ['missing']; },
  ];
  for (const mutate of cases) { const record = fixture(); mutate(record); assert.equal(run(record).exitCode, EXIT.INVALID); }
});
test('mandatory checks cannot be relabeled optional', () => {
  const record = fixture(); record.checks[6].required = false;
  assert.equal(run(record).exitCode, EXIT.INVALID);
});
test('stale snapshots and uncovered manual file scope are incomplete', () => {
  const record = fixture(); record.checks[0].revision = 'old';
  assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
  const other = fixture(); other.scope.files.push('src/admin.ts');
  assert.equal(run(other).exitCode, EXIT.INCOMPLETE);
});
test('critical/high findings block even when blocksRelease is false', () => {
  for (const severity of ['critical', 'high']) {
    const record = fixture(); addFinding(record, { severity, blocksRelease: false });
    assert.equal(run(record).exitCode, EXIT.FAIL);
  }
});
test('an explicit blocking lower-severity finding and ineffective required control fail', () => {
  const record = fixture(); addFinding(record, { severity: 'medium' });
  assert.equal(run(record).exitCode, EXIT.FAIL);
  const other = fixture(); addFinding(other, { severity: 'low', blocksRelease: false });
  other.checks[1].result = 'failed'; other.checks[1].findingIds = ['F-1'];
  assert.equal(run(other).exitCode, EXIT.FAIL);
});
test('demonstrated blocker takes precedence over missing unrelated evidence', () => {
  const record = fixture(); addFinding(record); record.checks[5].result = 'blocked';
  assert.equal(run(record).exitCode, EXIT.FAIL);
});
test('unverified patch is not a resolution', () => {
  const record = fixture(); addFinding(record, { status: 'changed-unverified' });
  assert.equal(run(record).exitCode, EXIT.FAIL);
});
test('unresolved suspected concern is incomplete rather than dismissed', () => {
  const record = fixture(); addFinding(record, { confirmed: false, blocksRelease: false });
  assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
});
test('a documented nonblocking low finding does not imply universal perfection', () => {
  const record = fixture(); addFinding(record, { severity: 'low', blocksRelease: false });
  assert.equal(run(record).exitCode, EXIT.PASS);
  delete record.findings[0].nonBlockingReason;
  assert.equal(run(record).exitCode, EXIT.INVALID);
});
test('fixed high-risk finding needs current executed verification and a separate actual actor', () => {
  const make = () => { const record = fixture(); addFinding(record, { status: 'fixed-verified', verificationIds: ['check-5', 'check-6'], fixAuthor: 'author-a', verifiedBy: 'reviewer-b', independentEvidence: 'fixture://independent-review' }); return record; };
  assert.equal(run(make()).exitCode, EXIT.PASS);
  const same = make(); same.findings[0].verifiedBy = 'author-a';
  assert.equal(run(same).exitCode, EXIT.INCOMPLETE);
  const unrelated = make(); unrelated.findings[0].verifiedBy = 'unrecorded-reviewer';
  assert.equal(run(unrelated).exitCode, EXIT.INCOMPLETE);
  const sourceOnly = make(); sourceOnly.findings[0].verificationIds = ['check-0'];
  assert.equal(run(sourceOnly).exitCode, EXIT.INCOMPLETE);
  const notApplicable = make(); notApplicable.checks[5].result = 'not-applicable'; notApplicable.checks[5].reason = 'Synthetic no runtime'; notApplicable.findings[0].verificationIds = ['check-5'];
  assert.equal(run(notApplicable).exitCode, EXIT.INCOMPLETE);
});
test('original pre-fix failure is retained as history without overriding current independent verification', () => {
  const record = fixture();
  record.checks.push({ ...record.checks[1], id: 'original-failure', revision: 'fixture-before-fix', historical: true, required: false, result: 'failed', findingIds: ['F-1'] });
  addFinding(record, { status: 'fixed-verified', evidenceIds: ['original-failure'], verificationIds: ['check-5', 'check-6'], fixAuthor: 'author-a', verifiedBy: 'reviewer-b', independentEvidence: 'fixture://independent-review' });
  const result = run(record);
  assert.equal(result.exitCode, EXIT.PASS);
  assert.equal(result.counts.historicalChecks, 1);
  const staleVerification = structuredClone(record); staleVerification.findings[0].verificationIds = ['original-failure'];
  assert.equal(run(staleVerification).exitCode, EXIT.INCOMPLETE);
});
test('a current failure cannot be hidden by a historical flag or supply missing domain coverage', () => {
  const record = fixture(); record.checks[1].historical = true; record.checks[1].required = false;
  assert.equal(run(record).exitCode, EXIT.INVALID);
  const old = fixture(); old.checks[1].historical = true; old.checks[1].required = false; old.checks[1].revision = 'old';
  assert.equal(run(old).exitCode, EXIT.INCOMPLETE);
});
test('valid scoped acceptance stays conditional and nonzero', () => {
  const record = fixture(); addFinding(record, { status: 'accepted' }); addAcceptance(record);
  record.checks[1].result = 'failed'; record.checks[1].findingIds = ['F-1'];
  assert.equal(run(record).exitCode, EXIT.CONDITIONAL);
  assert.equal(run(record).assessment, 'CONDITIONAL RISK ACCEPTANCE');
});
test('acceptance cannot waive mandatory missing review or a different failure', () => {
  const record = fixture(); addFinding(record, { status: 'accepted' }); addAcceptance(record);
  record.checks[0].result = 'blocked';
  assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
  const other = fixture(); addFinding(other, { status: 'accepted' }); addAcceptance(other);
  other.findings.push({ ...other.findings[0], id: 'F-2', status: 'open', severity: 'low', blocksRelease: false, evidenceIds: ['check-2'] });
  other.checks[2].result = 'failed'; other.checks[2].findingIds = ['F-2'];
  assert.equal(run(other).exitCode, EXIT.FAIL);
});
test('expired, wrong-revision and machine-approved exceptions cannot authorize a pass', () => {
  for (const override of [{ expiresAt: '2026-01-01T00:00:00Z' }, { revision: 'old' }, { approvedByType: 'agent' }]) {
    const record = fixture(); addFinding(record, { status: 'accepted' }); addAcceptance(record, override);
    assert.notEqual(run(record).exitCode, EXIT.PASS);
    assert.notEqual(run(record).exitCode, EXIT.CONDITIONAL);
  }
});
test('calendar-invalid expiry and unrelated finding evidence cannot cover failure', () => {
  const record = fixture(); addFinding(record, { status: 'accepted' }); addAcceptance(record, { expiresAt: '2027-02-31T00:00:00Z' });
  assert.equal(run(record).exitCode, EXIT.INVALID);
  const other = fixture(); addFinding(other, { status: 'accepted' }); addAcceptance(other);
  other.checks[2].result = 'failed'; other.checks[2].findingIds = ['F-1'];
  assert.equal(run(other).exitCode, EXIT.INVALID);
});
test('not-applicable requires a reviewer/rationale and cannot replace manual review or automation', () => {
  const record = fixture(); record.checks[3].result = 'not-applicable';
  assert.equal(run(record).exitCode, EXIT.INVALID);
  record.checks[3].reason = 'Synthetic route does not admit external requests; source reviewed';
  assert.equal(run(record).exitCode, EXIT.PASS);
  for (const index of [0, 6]) { const other = fixture(); other.checks[index].result = 'not-applicable'; other.checks[index].reason = 'Synthetic exclusion'; assert.equal(run(other).exitCode, EXIT.INCOMPLETE); }
});
test('unauthorized environment and zero discovered tests cannot pass', () => {
  const record = fixture(); record.environment.authorized = false;
  assert.equal(run(record).exitCode, EXIT.INCOMPLETE);
  const empty = fixture(); empty.checks[6].testCount = 0;
  assert.equal(run(empty).exitCode, EXIT.INVALID);
});
test('invalid input shapes fail safely without echoing sensitive values', () => {
  for (const value of [null, [], {}, { checks: [null] }, { schemaVersion: 1, scope: { revision: 'sensitive-input-value' } }]) {
    const result = run(value); assert.equal(result.exitCode, EXIT.INVALID); assert.doesNotMatch(JSON.stringify(result), /sensitive-input-value/);
  }
});
test('bounded JSON reader and CLI return non-success for malformed/oversized input', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'backend-gate-fixture-'));
  const script = fileURLToPath(new URL('./evaluate-release-gate.mjs', import.meta.url));
  try {
    const good = path.join(dir, 'record.json'); fs.writeFileSync(good, JSON.stringify(fixture()));
    assert.equal(readRecord(good).schemaVersion, 1);
    const malformed = path.join(dir, 'bad.json'); fs.writeFileSync(malformed, '{"sensitive-input-value":');
    assert.throws(() => readRecord(malformed));
    const tooLarge = path.join(dir, 'large.json'); fs.writeFileSync(tooLarge, ' '.repeat(1024 * 1024 + 1));
    assert.throws(() => readRecord(tooLarge), /size limit/);
    const child = spawnSync(process.execPath, [script, malformed], { encoding: 'utf8' });
    if (child.error) throw child.error;
    assert.equal(child.status, EXIT.INVALID); assert.doesNotMatch(child.stdout, /sensitive-input-value/);
    const valid = spawnSync(process.execPath, [script, good], { encoding: 'utf8' });
    if (valid.error) throw valid.error;
    assert.equal(valid.status, EXIT.PASS);
  } finally {
    // Only exact synthetic files in this test-created directory are removed.
    for (const name of ['record.json', 'bad.json', 'large.json']) { const file = path.join(dir, name); if (fs.existsSync(file)) fs.unlinkSync(file); }
    fs.rmdirSync(dir);
  }
});
