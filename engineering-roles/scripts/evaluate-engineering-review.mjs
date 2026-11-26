import path from 'node:path';
import { fileURLToPath } from 'node:url';

let backend, quality, database;
try { backend = await import('../../backend-design/scripts/evaluate-release-gate.mjs'); } catch { backend = null; }
try { quality = await import('../../software-quality/scripts/evaluate-quality-gate.mjs'); } catch { quality = null; }
try { database = await import('../../database-design/scripts/check-database-review.mjs'); } catch { database = null; }
export const ROLES = Object.freeze(['senior-code-reviewer', 'secure-git-workflow']);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 8000;
const list = value => Array.isArray(value) && value.length > 0 && value.every(text) && new Set(value).size === value.length;
const known = value => text(value) && !/^(?:unknown|tbd|todo|pending|\?)(?:\b|$)/i.test(value.trim());
const outcome = (assessment, releaseAssessment, exitCode, issues, base) => ({ ...base, assessment, releaseAssessment, exitCode, issues, provisional: true,
  limitation: 'Supplied role/shared records only. Verify actual code, Git/platform state, artifacts, actors and approval authority externally. No Git action or deployment is authorized.' });

export function evaluateEngineeringRecord(record, options = {}) {
  if (!backend) return outcome('INCOMPLETE', 'INCOMPLETE', 2, ['Companion backend evaluator unavailable.']);
  let base = backend.evaluateRecord(record, options);
  if (base.exitCode === 64) return outcome(base.assessment, base.assessment, 64, base.issues, base);
  const engineering = record.engineering, gaps = [], errors = [];
  const finish = () => {
    const issues = [...base.issues, ...gaps];
    if (base.exitCode === 1) return outcome('FAIL', 'FAIL', 1, issues, base);
    if (base.exitCode === 2 || gaps.length) {
      const blocked = record.checks.some(check => check.historical !== true && check.required === true && check.revision === record.scope.revision && check.result === 'blocked');
      return outcome(blocked ? 'BLOCKED' : 'INCOMPLETE', 'INCOMPLETE', 2, issues, base);
    }
    return outcome(base.assessment, base.assessment, base.exitCode, issues, base);
  };
  if (!object(engineering)) { gaps.push('engineering: selected role plan missing'); return finish(); }
  if (!['scoped-review', 'release-readiness'].includes(engineering.purpose)) errors.push('engineering.purpose: supported review purpose required');
  if (!list(engineering.requiredRoles) || engineering.requiredRoles.some(role => !ROLES.includes(role))) errors.push('engineering.requiredRoles: unique supported roles required');
  if (!Array.isArray(engineering.reviews)) errors.push('engineering.reviews: array required');
  if (engineering.reviewRevision !== record.scope.revision) gaps.push('engineering.reviewRevision: plan must match current snapshot');
  if (errors.length) return outcome('INVALID RECORD', 'INVALID RECORD', 64, errors, base);
  if (engineering.purpose === 'release-readiness') {
    if (!quality) gaps.push('Companion quality evaluator unavailable; release readiness is incomplete.');
    else base = quality.evaluateQualityRecord(record, options);
  } else if (record.scope.highRisk && record.database !== undefined) {
    if (!database) gaps.push('Companion database evaluator unavailable.');
    else base = database.evaluateDatabaseRecord(record, options);
  }
  if (base.exitCode === 64) return outcome(base.assessment, base.assessment, 64, base.issues, base);
  const revision = record.scope.revision, reviews = new Map(), checks = new Map(record.checks.map(check => [check.id, check]));
  const now = options.now ?? new Date();
  const accepted = new Set(record.acceptances.filter(item => item.revision === revision && Date.parse(item.expiresAt) > now.getTime()).flatMap(item => item.findingIds));
  const current = check => check && check.historical !== true && check.required === true && check.revision === revision;
  const executed = check => current(check) && (check.result === 'passed' || (check.result === 'failed' && check.findingIds?.length > 0 && check.findingIds.every(id => accepted.has(id))));
  const inspectedFiles = new Set();
  for (const [i, review] of engineering.reviews.entries()) {
    const loc = `engineering.reviews[${i}]`;
    if (!object(review) || !engineering.requiredRoles.includes(review.role) || reviews.has(review.role) || !text(review.reviewer) || !text(review.revision) || !list(review.files) || !list(review.checkIds)) { errors.push(`${loc}: unique selected role, reviewer, revision, inspected files and checkIds required`); continue; }
    reviews.set(review.role, review);
    if (review.revision !== revision) gaps.push(`${loc}: stale review snapshot`);
    if (review.files.some(file => !record.scope.files.includes(file))) gaps.push(`${loc}.files: inspection outside declared scope`);
    const linked = review.checkIds.map(id => checks.get(id));
    if (linked.some(check => !executed(check))) gaps.push(`${loc}.checkIds: current required executed evidence missing`);
    const manual = linked.filter(check => current(check) && check.method === 'manual-inspection' && check.result === 'passed' && check.reviewer === review.reviewer);
    const inspected = new Set(manual.flatMap(check => check.files));
    if (!manual.length || review.files.some(file => !inspected.has(file))) gaps.push(`${loc}: actual passed inspection by the identified reviewer must cover its declared files`);
    else if (review.revision === revision) for (const file of review.files) inspectedFiles.add(file);
    if (record.scope.highRisk) {
      const automated = linked.filter(check => executed(check) && check.method === 'automated');
      if (!automated.length) gaps.push(`${loc}: high-risk review needs applicable executed automation alongside manual inspection`);
      if (automated.some(check => !Number.isSafeInteger(check.testCount) || check.testCount < 1)) gaps.push(`${loc}: automated role evidence needs a positive executed case count`);
    }
  }
  if (errors.length) return outcome('INVALID RECORD', 'INVALID RECORD', 64, errors, base);
  for (const role of engineering.requiredRoles) if (!reviews.has(role)) gaps.push(`required role ${role}: review evidence missing`);
  if (record.scope.files.some(file => !inspectedFiles.has(file))) gaps.push('engineering.reviews: declared scope not covered by identified current role inspections');
  if (engineering.requiredRoles.includes('secure-git-workflow')) {
    const git = engineering.git;
    if (!object(git) || git.available !== true) gaps.push('engineering.git: actual repository access/state unavailable');
    else {
      if (git.reviewRevision !== revision) gaps.push('engineering.git.reviewRevision: stale repository evidence');
      for (const field of ['head', 'branch', 'baseRevision', 'statusArtifact']) if (!known(git[field])) gaps.push(`engineering.git.${field}: actual inspected repository context required`);
      if (!object(git.inspected) || ['staged', 'unstaged', 'untracked'].some(field => git.inspected[field] !== true)) gaps.push('engineering.git.inspected: staged, unstaged and untracked state must all be inspected');
    }
  }
  return finish();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let result;
  if (!backend) result = outcome('INCOMPLETE', 'INCOMPLETE', 2, ['Companion backend evaluator unavailable.']);
  else if (process.argv.length !== 3) result = outcome('INVALID RECORD', 'INVALID RECORD', 64, ['Usage: node scripts/evaluate-engineering-review.mjs <record.json>']);
  else {
    try { result = evaluateEngineeringRecord(backend.readRecord(process.argv[2])); }
    catch { result = outcome('INVALID RECORD', 'INVALID RECORD', 64, ['Record unreadable, oversized, invalid UTF-8 or invalid JSON; input values are not echoed.']); }
  }
  process.stdout.write(JSON.stringify(result, null, 2) + '\n'); process.exitCode = result.exitCode;
}
