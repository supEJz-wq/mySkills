import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRepository, sourceSnapshot } from './validate-repository.mjs';

const source = fileURLToPath(new URL('../../', import.meta.url));
function isolated(callback) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'quality-repository-fixture-'));
  try {
    const copy = path.join(temp, 'skills'); fs.cpSync(source, copy, { recursive: true, force: false, errorOnExist: true });
    return callback(copy);
  } finally {
    assert.equal(path.dirname(fs.realpathSync(temp)), fs.realpathSync(os.tmpdir())); assert.ok(path.basename(temp).startsWith('quality-repository-fixture-'));
    fs.rmSync(temp, { recursive: true });
  }
}
function writeAudit(copy) {
  const report = { schemaVersion: 1, type: 'software-quality-package-audit', productionReadiness: 'not-assessed', sourceHashes: sourceSnapshot(copy), checks: [{ id: 'synthetic-test', command: 'synthetic-only', status: 'passed', exitCode: 0, tests: 1, passed: 1, failed: 0, skipped: 0 }], limitations: ['Synthetic fixture only'] };
  fs.writeFileSync(path.join(copy, 'audits/SOFTWARE-QUALITY-VERIFICATION.json'), JSON.stringify(report)); return report;
}
test('actual nine-package repository has valid inventory, metadata, links and handoffs', () => {
  const result = validateRepository(source); assert.equal(result.ok, true, JSON.stringify(result.issues)); assert.equal(result.skills, 48);
});
test('Windows CRLF is accepted across all Markdown packages', () => isolated(copy => {
  const convert = folder => { for (const entry of fs.readdirSync(folder, { withFileTypes: true })) { const file = path.join(folder, entry.name); if (entry.isDirectory()) convert(file); else if (file.endsWith('.md')) fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n').replaceAll('\n', '\r\n')); } };
  convert(copy); const result = validateRepository(copy); assert.equal(result.ok, true, JSON.stringify(result.issues));
}));
test('missing required frontend skill is rejected even when its README entry and root route are removed', () => isolated(copy => {
  fs.unlinkSync(path.join(copy, 'frontend-design/skills/portfolio-design/SKILL.md')); fs.rmdirSync(path.join(copy, 'frontend-design/skills/portfolio-design'));
  for (const file of ['frontend-design/README.md', 'frontend-design/SKILL.md']) {
    const target = path.join(copy, file);
    fs.writeFileSync(target, fs.readFileSync(target, 'utf8').replace(/\[[^\]\n]*\]\([^\s)]*portfolio-design\/SKILL\.md\)/g, 'portfolio').replace(/^.*[├└]── portfolio-design\/SKILL\.md\r?\n/gm, ''));
  }
  const result = validateRepository(copy); assert.equal(result.ok, false); assert.ok(result.issues.some(issue => issue === 'frontend-design/skills/portfolio-design/SKILL.md: required file missing'));
}));
test('frontend identifier corruption and removed high-risk handoff are detected', () => isolated(copy => {
  const file = path.join(copy, 'frontend-design/SKILL.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('name: frontend-design-director', 'name: frontend-design').replace(/\[software-quality coordinator\]\([^)]*\)/, 'quality text only'));
  const result = validateRepository(copy); assert.equal(result.ok, false); assert.ok(result.issues.some(issue => issue.includes('metadata'))); assert.ok(result.issues.some(issue => issue.includes('required handoff')));
}));
test('broken, case-mismatched, outside and malformed encoded references are rejected', () => isolated(copy => {
  fs.appendFileSync(path.join(copy, 'README.md'), '\n[missing](missing.md)\n[case](frontend-design/skill.md)\n[outside](../outside.md)\n[encoding](%zz.md)\n');
  const result = validateRepository(copy); assert.equal(result.ok, false); assert.equal(result.issues.filter(issue => /missing\/outside\/case-mismatched|malformed local reference/.test(issue)).length, 4);
}));
test('empty files and stale frontend README trees fail', () => isolated(copy => {
  fs.writeFileSync(path.join(copy, 'frontend-design/references/color-system.md'), ''); fs.writeFileSync(path.join(copy, 'frontend-design/unlisted.md'), '# Synthetic\n');
  const result = validateRepository(copy); assert.equal(result.ok, false); assert.ok(result.issues.some(issue => issue.includes('empty file'))); assert.ok(result.issues.some(issue => issue.includes('tree differs')));
}));
test('fresh audit fingerprints pass and a harmless later source edit makes them stale', () => isolated(copy => {
  writeAudit(copy); let result = validateRepository(copy, { checkReport: true }); assert.equal(result.ok, true, JSON.stringify(result.issues));
  fs.appendFileSync(path.join(copy, 'software-quality/references/test-strategy.md'), '\nSynthetic later source edit.\n');
  result = validateRepository(copy, { checkReport: true }); assert.equal(result.ok, false); assert.ok(result.issues.some(issue => issue.includes('fingerprints are stale')));
}));
test('audit cannot assert passed tests with a failing exit or contradictory counts', () => isolated(copy => {
  for (const change of [report => { report.checks[0].exitCode = 1; }, report => { report.checks[0].passed = 2; }, report => { report.checks[0].tests = 0; }, report => { report.productionReadiness = 'ready'; }]) {
    const report = writeAudit(copy); change(report); fs.writeFileSync(path.join(copy, 'audits/SOFTWARE-QUALITY-VERIFICATION.json'), JSON.stringify(report));
    assert.equal(validateRepository(copy, { checkReport: true }).ok, false);
  }
}));
test('missing or truncated audit cannot support current-evidence validation', () => isolated(copy => {
  fs.writeFileSync(path.join(copy, 'audits/SOFTWARE-QUALITY-VERIFICATION.json'), '{'); assert.equal(validateRepository(copy, { checkReport: true }).ok, false);
  fs.unlinkSync(path.join(copy, 'audits/SOFTWARE-QUALITY-VERIFICATION.json')); assert.equal(validateRepository(copy, { checkReport: true }).ok, false);
}));
test('frontend delivery references are required even if a reduced tree is otherwise consistent', () => isolated(copy => {
  for (const name of ['browser-delivery-playbook','design-delivery-playbook']) fs.unlinkSync(path.join(copy,`frontend-design/references/${name}.md`));
  const result = validateRepository(copy); assert.equal(result.ok,false);
  for (const name of ['browser-delivery-playbook','design-delivery-playbook']) assert.ok(result.issues.some(issue => issue === `frontend-design/references/${name}.md: required file missing`));
}));
test('maintained frontend arithmetic checks cannot silently disappear from the package', () => isolated(copy => {
  fs.unlinkSync(path.join(copy,'frontend-design/scripts/reference-examples.test.mjs'));
  const result = validateRepository(copy); assert.equal(result.ok,false);
  assert.ok(result.issues.some(issue => issue === 'frontend-design/scripts/reference-examples.test.mjs: required file missing'));
}));
test('missing required engineering role cannot be hidden by editing its tree and route', () => isolated(copy => {
  fs.unlinkSync(path.join(copy,'engineering-roles/skills/secure-git-workflow/SKILL.md'));
  fs.rmdirSync(path.join(copy,'engineering-roles/skills/secure-git-workflow'));
  for (const file of ['engineering-roles/README.md','engineering-roles/SKILL.md']) {
    const target = path.join(copy,file);
    fs.writeFileSync(target,fs.readFileSync(target,'utf8').replace(/\[[^\]\n]*\]\([^\s)]*secure-git-workflow\/SKILL\.md\)/g,'git').replace(/^.*[├└]── secure-git-workflow\/SKILL\.md\r?\n/gm,''));
  }
  const result=validateRepository(copy);assert.equal(result.ok,false);
  assert.ok(result.issues.some(issue=>issue==='engineering-roles/skills/secure-git-workflow/SKILL.md: required file missing'));
}));
test('engineering roles retain their shared review and evidence handoffs', () => isolated(copy => {
  const target=path.join(copy,'engineering-roles/skills/senior-code-reviewer/SKILL.md');
  fs.writeFileSync(target,fs.readFileSync(target,'utf8').replace(/\[[^\]\n]*\]\(\.\.\/\.\.\/references\/(engineering-review-standard|evidence-requirements)\.md\)/g,'removed handoff'));
  const result=validateRepository(copy);assert.equal(result.ok,false);
  assert.equal(result.issues.filter(issue=>issue.startsWith('engineering-roles/skills/senior-code-reviewer/SKILL.md: required handoff')).length,2);
}));

test('missing SDD template is rejected even when its tree entry and links are removed', () => isolated(copy => {
  fs.unlinkSync(path.join(copy, 'spec-driven-development/assets/verification-record.md'));
  for (const file of ['spec-driven-development/README.md', 'spec-driven-development/SKILL.md', 'spec-driven-development/references/verification-and-change.md']) {
    const target = path.join(copy, file);
    fs.writeFileSync(target, fs.readFileSync(target, 'utf8').replace(/\[[^\]\n]*\]\([^\s)]*verification-record\.md\)/g, 'verification record').replace(/^.*[├└]── verification-record\.md\r?\n/gm, ''));
  }
  const result = validateRepository(copy); assert.equal(result.ok, false);
  assert.ok(result.issues.includes('spec-driven-development/assets/verification-record.md: required file missing'));
}));

test('SDD and quality retain their two-way evidence handoff', () => isolated(copy => {
  for (const [file, target] of [['software-quality/SKILL.md', 'spec-driven-development'], ['spec-driven-development/SKILL.md', 'software-quality']]) {
    const full = path.join(copy, file);
    fs.writeFileSync(full, fs.readFileSync(full, 'utf8').replaceAll(new RegExp(`\\[[^\\]\\n]*\\]\\(\\.\\./${target}/SKILL\\.md\\)`, 'g'), 'removed handoff'));
  }
  const result = validateRepository(copy); assert.equal(result.ok, false);
  for (const [from, to] of [['software-quality', 'spec-driven-development'], ['spec-driven-development', 'software-quality']]) {
    assert.ok(result.issues.includes(`${from}/SKILL.md: required handoff missing to ${to}/SKILL.md`));
  }
}));

test('missing accuracy reference cannot be hidden by removing its entry link and tree entry', () => isolated(copy => {
  fs.unlinkSync(path.join(copy, 'evidence-and-accuracy/references/worked-examples.md'));
  for (const file of ['evidence-and-accuracy/README.md', 'evidence-and-accuracy/SKILL.md']) {
    const full = path.join(copy, file);
    fs.writeFileSync(full, fs.readFileSync(full, 'utf8').replace(/\[[^\]\n]*\]\([^\s)]*worked-examples\.md\)/g, 'examples').replace(/^.*[├└]── worked-examples\.md\r?\n/gm, ''));
  }
  const result = validateRepository(copy); assert.equal(result.ok, false);
  assert.ok(result.issues.includes('evidence-and-accuracy/references/worked-examples.md: required file missing'));
}));

test('accuracy routes remain required for direct consumers and the backend/database quality bridge', () => isolated(copy => {
  for (const name of ['architecture-engineering', 'frontend-design', 'software-quality', 'engineering-roles', 'spec-driven-development', 'tdd-engineering']) {
    const file = path.join(copy, name, 'SKILL.md');
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replaceAll('[evidence-and-accuracy](../evidence-and-accuracy/SKILL.md)', 'accuracy text only'));
  }
  const result = validateRepository(copy); assert.equal(result.ok, false);
  for (const name of ['architecture-engineering', 'frontend-design', 'software-quality', 'engineering-roles', 'spec-driven-development', 'tdd-engineering']) {
    assert.ok(result.issues.includes(`${name}/SKILL.md: required handoff missing to evidence-and-accuracy/SKILL.md`));
  }
}));

test('missing architecture-engineering asset is rejected even when its tree entry and links are removed', () => isolated(copy => {
  fs.unlinkSync(path.join(copy, 'architecture-engineering/assets/adr-template.md'));
  for (const file of ['architecture-engineering/README.md', 'architecture-engineering/SKILL.md', 'architecture-engineering/references/decision-framework-and-tech-selection.md']) {
    const target = path.join(copy, file);
    fs.writeFileSync(target, fs.readFileSync(target, 'utf8').replace(/\[[^\]\n]*\]\([^\s)]*adr-template\.md\)/g, 'adr template').replace(/^.*[├└]── adr-template\.md\r?\n/gm, ''));
  }
  const result = validateRepository(copy); assert.equal(result.ok, false);
  assert.ok(result.issues.includes('architecture-engineering/assets/adr-template.md: required file missing'));
}));

test('missing tdd-engineering asset is rejected even when its tree entry and links are removed', () => isolated(copy => {
  fs.unlinkSync(path.join(copy, 'tdd-engineering/assets/tdd-development-report.md'));
  for (const file of ['tdd-engineering/README.md', 'tdd-engineering/SKILL.md']) {
    const target = path.join(copy, file);
    fs.writeFileSync(target, fs.readFileSync(target, 'utf8').replace(/\[[^\]\n]*\]\([^\s)]*tdd-development-report\.md\)/g, 'tdd report').replace(/^.*[├└]── tdd-development-report\.md\r?\n/gm, ''));
  }
  const result = validateRepository(copy); assert.equal(result.ok, false);
  assert.ok(result.issues.includes('tdd-engineering/assets/tdd-development-report.md: required file missing'));
}));
