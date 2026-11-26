import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { validatePackage as validateBackend } from '../../backend-design/scripts/validate-package.mjs';
import { validatePackage as validateDatabase } from '../../database-design/scripts/validate-package.mjs';

const PACKAGES = ['architecture-engineering', 'frontend-design', 'backend-design', 'database-design', 'software-quality', 'engineering-roles', 'spec-driven-development', 'tdd-engineering', 'evidence-and-accuracy'];
const ARCH_REFS = ['architecture-styles-and-patterns', 'decision-framework-and-tech-selection', 'diagrams-and-documentation', 'modes-and-readiness-gates'];
const ARCH_ASSETS = ['adr-template', 'architecture-blueprint'];
const TDD_REFS = ['tdd-modes-and-legacy', 'test-doubles-and-automation', 'test-quality-and-advanced'];
const TDD_ASSETS = ['tdd-development-report'];
const ACCURACY_REFS = ['source-and-claim-checks', 'verification-and-corrections', 'worked-examples'];
const SDD_REFS = ['design-and-risk', 'project-discovery-interview', 'requirements-and-acceptance', 'tasks-and-execution', 'verification-and-change', 'worked-example'];
const SDD_ASSETS = ['design-plan', 'feature-spec', 'implementation-tasks', 'project-discovery-notes', 'verification-record'];
const ENGINEERING_ROLES = ['senior-code-reviewer', 'secure-git-workflow'];
const ENGINEERING_REFS = ['engineering-review-standard', 'severity-and-escalation', 'evidence-requirements', 'secure-git-checklist', 'ci-cd-security-checklist', 'production-release-checklist'];
const FRONTEND = ['anti-ai-slop-qa', 'api-data-integration', 'business-websites', 'component-architecture', 'design-art-direction', 'design-systems', 'frontend-engineering', 'frontend-performance', 'frontend-security', 'frontend-validation', 'interaction-ux', 'landing-pages', 'portfolio-design', 'project-structure', 'responsive-accessibility', 'seo-metadata', 'threejs-3d'];
const FRONTREFS = ['browser-delivery-playbook', 'color-system', 'component-patterns', 'design-delivery-playbook', 'frontend-security-checklist', 'frontend-testing-guide', 'frontend-validation-guide', 'interaction-patterns', 'performance-checklist', 'project-structure-guide', 'quality-checklist', 'seo-checklist', 'threejs-guide', 'typography-guide'];
const QUALITY = ['README.md', 'SKILL.md', 'references/test-strategy.md', 'references/cross-layer-verification.md', 'references/release-and-ci.md', 'scripts/evaluate-quality-gate.mjs', 'scripts/evaluate-quality-gate.test.mjs', 'scripts/validate-repository.mjs', 'scripts/validate-repository.test.mjs'];
const normalize = value => value.replaceAll('\\', '/');
const inside = relative => relative && relative !== '..' && !relative.startsWith('../') && !path.isAbsolute(relative);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

export function sourceSnapshot(directory) {
  const root = path.resolve(directory), hashes = {};
  function walk(relative) {
    const full = path.join(root, relative), stat = fs.lstatSync(full);
    if (stat.isSymbolicLink()) throw new Error('Source symlink requires explicit inspection');
    if (stat.isDirectory()) for (const name of fs.readdirSync(full).sort()) walk(`${relative}/${name}`);
    else if (stat.isFile()) hashes[normalize(relative)] = hash(full);
  }
  for (const item of ['README.md', ...PACKAGES]) walk(item);
  return Object.fromEntries(Object.entries(hashes).sort(([a], [b]) => a.localeCompare(b)));
}

export function validateRepository(directory, { checkReport = false } = {}) {
  const root = path.resolve(directory), issues = [], files = [], links = [], packageResults = {};
  function walk(folder) {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const full = path.join(folder, entry.name);
      if (entry.isSymbolicLink()) { issues.push('Repository symlink requires explicit inspection'); continue; }
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) files.push(normalize(path.relative(root, full)));
    }
  }
  walk(root); files.sort();
  const inventory = new Set(files);
  const required = ['README.md', 'frontend-design/scripts/reference-examples.test.mjs', ...PACKAGES.flatMap(name => [`${name}/README.md`, `${name}/SKILL.md`]), ...FRONTEND.map(name => `frontend-design/skills/${name}/SKILL.md`), ...FRONTREFS.map(name => `frontend-design/references/${name}.md`), ...QUALITY.map(file => `software-quality/${file}`), ...ENGINEERING_ROLES.map(name => `engineering-roles/skills/${name}/SKILL.md`), ...ENGINEERING_REFS.map(name => `engineering-roles/references/${name}.md`), 'engineering-roles/scripts/evaluate-engineering-review.mjs', 'engineering-roles/scripts/evaluate-engineering-review.test.mjs'];
  for (const file of required) if (!inventory.has(file)) issues.push(`${file}: required file missing`);
  for (const file of [...ACCURACY_REFS.map(name => `evidence-and-accuracy/references/${name}.md`), 'evidence-and-accuracy/assets/claim-evidence-record.md']) {
    if (!inventory.has(file)) issues.push(`${file}: required file missing`);
  }
  for (const [folder, names] of [['references', ARCH_REFS], ['assets', ARCH_ASSETS]]) {
    for (const name of names) {
      const file = `architecture-engineering/${folder}/${name}.md`;
      if (!inventory.has(file)) issues.push(`${file}: required file missing`);
    }
  }
  for (const [folder, names] of [['references', TDD_REFS], ['assets', TDD_ASSETS]]) {
    for (const name of names) {
      const file = `tdd-engineering/${folder}/${name}.md`;
      if (!inventory.has(file)) issues.push(`${file}: required file missing`);
    }
  }
  for (const [folder, names] of [['references', SDD_REFS], ['assets', SDD_ASSETS]]) {
    for (const name of names) {
      const file = `spec-driven-development/${folder}/${name}.md`;
      if (!inventory.has(file)) issues.push(`${file}: required file missing`);
    }
  }
  for (const [name, validator] of [['backend-design', validateBackend], ['database-design', validateDatabase]]) {
    try { const result = validator(path.join(root, name)); packageResults[name] = result; if (!result.ok) issues.push(...result.issues.map(issue => `${name}/${issue}`)); }
    catch { issues.push(`${name}: package validation could not complete`); }
  }
  const names = new Set(), bodies = new Map();
  const markdown = files.filter(file => file.endsWith('.md'));
  for (const file of files) if (fs.statSync(path.join(root, file)).size === 0) issues.push(`${file}: empty file`);
  for (const file of markdown) {
    let body;
    try { body = new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(path.join(root, file))).replaceAll('\r\n', '\n'); }
    catch { issues.push(`${file}: invalid UTF-8`); continue; }
    if (!body.endsWith('\n') || /\u0000|\ufffd/.test(body)) issues.push(`${file}: invalid text termination/characters`);
    if (/^(?:<<<<<<< .*|=======|>>>>>>> .*)$/m.test(body)) issues.push(`${file}: unresolved merge marker`);
    if (file.endsWith('/SKILL.md')) {
      const metadata = body.match(/^---\nname: ([a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: ([^\n]+)\n---\n/);
      const expected = file === 'frontend-design/SKILL.md' ? 'frontend-design-director' : file.split('/').at(-2);
      if (!metadata || metadata[1] !== expected || metadata[1].length > 64 || metadata[2].length > 1024 || /:\s|\s#|[<>]/.test(metadata[2])) issues.push(`${file}: invalid supported metadata`);
      else if (names.has(metadata[1])) issues.push(`${file}: duplicate skill identifier`);
      else names.add(metadata[1]);
      for (const heading of ['Purpose', 'When to activate', 'Scope and boundaries', 'Workflow', 'Implementation rules', 'Common failure modes', 'Completion criteria']) if (!body.includes(`## ${heading}\n`)) issues.push(`${file}: missing ${heading}`);
    }
    let fence;
    const prose = [];
    for (const line of body.split('\n')) {
      const marker = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
      if (marker) {
        if (!fence) fence = { char: marker[1][0], length: marker[1].length };
        else if (marker[1][0] === fence.char && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
      } else if (!fence) prose.push(line);
    }
    if (fence) issues.push(`${file}: unclosed fence`);
    const stripped = prose.join('\n').replace(/^---\n[\s\S]*?\n---\n/, '');
    bodies.set(file, body);
    if ((stripped.match(/^# /gm) ?? []).length !== 1) issues.push(`${file}: expected one H1`);
    if (/^\s*\[TODO:[^\n]*\]\s*$/m.test(stripped)) issues.push(`${file}: unfinished skill scaffold`);
    if (!file.startsWith('audits/') || file === 'audits/CURRENT.md') {
      for (const match of stripped.matchAll(/!?\[[^\]\n]*\]\((?:<([^>\n]+)>|([^\s)]+))(?:\s+"[^"\n]*")?\)/g)) {
        const target = match[1] ?? match[2];
        if (/^https?:\/\//i.test(target)) { try { new URL(target); } catch { issues.push(`${file}: invalid external URL syntax`); } continue; }
        let resolved;
        try { const local = decodeURIComponent(target.split('#')[0]); resolved = local ? path.resolve(root, path.dirname(file), local) : path.resolve(root, file); }
        catch { issues.push(`${file}: malformed local reference encoding`); continue; }
        const relative = normalize(path.relative(root, resolved));
        if (!inside(relative) || !inventory.has(relative)) issues.push(`${file}: missing/outside/case-mismatched reference ${target}`);
        else links.push({ from: file, to: relative });
      }
    }
  }
  for (const name of ['architecture-engineering', 'frontend-design', 'software-quality', 'engineering-roles', 'spec-driven-development', 'tdd-engineering', 'evidence-and-accuracy']) {
    const body = bodies.get(`${name}/README.md`) ?? '', tree = body.match(/```text\n([\s\S]*?)\n```/)?.[1];
    const listed = [], stack = [];
    if (!tree) issues.push(`${name}/README.md: package tree missing`);
    else {
      for (const line of tree.split('\n').slice(1)) {
        const item = line.match(/^(.*?)[├└]── (.+)$/);
        if (!item || item[1].length % 4) { issues.push(`${name}/README.md: malformed tree`); continue; }
        stack.length = item[1].length / 4;
        if (item[2].endsWith('/')) stack.push(item[2].slice(0, -1));
        else listed.push(`${name}/${[...stack, item[2]].join('/')}`);
      }
      if (JSON.stringify(listed.sort()) !== JSON.stringify(files.filter(file => file.startsWith(`${name}/`)))) issues.push(`${name}/README.md: tree differs from actual files`);
    }
  }
  const requireLink = (from, to) => { if (!links.some(link => link.from === from && link.to === to)) issues.push(`${from}: required handoff missing to ${to}`); };
  for (const name of PACKAGES) requireLink('README.md', `${name}/SKILL.md`);
  for (const name of PACKAGES.filter(name => name !== 'software-quality')) requireLink(`${name}/SKILL.md`, 'software-quality/SKILL.md');
  for (const name of ['architecture-engineering', 'frontend-design', 'software-quality', 'engineering-roles', 'spec-driven-development', 'tdd-engineering']) requireLink(`${name}/SKILL.md`, 'evidence-and-accuracy/SKILL.md');
  for (const name of ['frontend-design', 'backend-design', 'database-design', 'engineering-roles', 'spec-driven-development', 'tdd-engineering']) requireLink('architecture-engineering/SKILL.md', `${name}/SKILL.md`);
  for (const [folder, names] of [['references', ARCH_REFS], ['assets', ARCH_ASSETS]]) {
    for (const name of names) requireLink('architecture-engineering/SKILL.md', `architecture-engineering/${folder}/${name}.md`);
  }
  for (const name of ['software-quality', 'spec-driven-development', 'engineering-roles']) requireLink(`${name}/SKILL.md`, 'architecture-engineering/SKILL.md');
  for (const name of ['architecture-engineering', 'spec-driven-development', 'frontend-design', 'backend-design', 'database-design', 'engineering-roles']) requireLink('tdd-engineering/SKILL.md', `${name}/SKILL.md`);
  for (const [folder, names] of [['references', TDD_REFS], ['assets', TDD_ASSETS]]) {
    for (const name of names) requireLink('tdd-engineering/SKILL.md', `tdd-engineering/${folder}/${name}.md`);
  }
  for (const from of ['software-quality/SKILL.md', 'architecture-engineering/SKILL.md', 'spec-driven-development/SKILL.md', 'frontend-design/skills/frontend-validation/SKILL.md']) requireLink(from, 'tdd-engineering/SKILL.md');
  for (const name of ACCURACY_REFS) requireLink('evidence-and-accuracy/SKILL.md', `evidence-and-accuracy/references/${name}.md`);
  requireLink('evidence-and-accuracy/SKILL.md', 'evidence-and-accuracy/assets/claim-evidence-record.md');
  for (const name of FRONTEND) requireLink('frontend-design/SKILL.md', `frontend-design/skills/${name}/SKILL.md`);
  for (const ref of FRONTREFS) if (!links.some(link => link.from.startsWith('frontend-design/') && link.from.endsWith('SKILL.md') && link.to === `frontend-design/references/${ref}.md`)) issues.push(`frontend-design/references/${ref}.md: owning skill link missing`);
  for (const from of ['frontend-design/skills/frontend-security/SKILL.md', 'frontend-design/skills/frontend-validation/SKILL.md']) requireLink(from, 'software-quality/SKILL.md');
  for (const name of ['test-strategy', 'cross-layer-verification', 'release-and-ci']) requireLink('software-quality/SKILL.md', `software-quality/references/${name}.md`);
  for (const name of ['frontend-design', 'backend-design', 'database-design']) requireLink('software-quality/SKILL.md', `${name}/SKILL.md`);
  requireLink('software-quality/SKILL.md', 'engineering-roles/SKILL.md');
  requireLink('software-quality/SKILL.md', 'spec-driven-development/SKILL.md');
  for (const name of ['frontend-design', 'backend-design', 'database-design', 'engineering-roles']) requireLink('spec-driven-development/SKILL.md', `${name}/SKILL.md`);
  for (const [folder, names] of [['references', SDD_REFS], ['assets', SDD_ASSETS]]) {
    for (const name of names) requireLink('spec-driven-development/SKILL.md', `spec-driven-development/${folder}/${name}.md`);
  }
  for (const name of ['frontend-design', 'backend-design', 'database-design']) requireLink('engineering-roles/SKILL.md', `${name}/SKILL.md`);
  for (const role of ENGINEERING_ROLES) {
    const file = `engineering-roles/skills/${role}/SKILL.md`;
    requireLink('engineering-roles/SKILL.md', file);
    for (const ref of ['engineering-review-standard', 'evidence-requirements']) requireLink(file, `engineering-roles/references/${ref}.md`);
  }
  for (const ref of ENGINEERING_REFS) requireLink('engineering-roles/SKILL.md', `engineering-roles/references/${ref}.md`);
  let reportStatus = 'not-requested';
  if (checkReport) {
    reportStatus = 'checked';
    try {
      const file = path.join(root, 'audits/SOFTWARE-QUALITY-VERIFICATION.json');
      if (fs.statSync(file).size > 1024 * 1024) throw new Error('Oversized record');
      const report = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(file)));
      if (report.schemaVersion !== 1 || report.type !== 'software-quality-package-audit' || report.productionReadiness !== 'not-assessed' || !object(report.sourceHashes) || !Array.isArray(report.checks) || !report.checks.length || !Array.isArray(report.limitations)) throw new Error('Invalid audit schema');
      const actual = sourceSnapshot(root);
      if (JSON.stringify(Object.keys(report.sourceHashes).sort()) !== JSON.stringify(Object.keys(actual).sort()) || Object.keys(actual).some(file => report.sourceHashes[file] !== actual[file])) issues.push('Current audit source fingerprints are stale or incomplete');
      const ids = new Set();
      for (const check of report.checks) {
        if (!object(check) || typeof check.id !== 'string' || !check.id.trim() || ids.has(check.id) || typeof check.command !== 'string' || !check.command.trim() || !['passed', 'failed', 'blocked', 'not-tested'].includes(check.status) || (check.status === 'passed' && check.exitCode !== 0) || (check.status === 'failed' && (!Number.isInteger(check.exitCode) || check.exitCode === 0))) issues.push('Current audit check records are inconsistent');
        else ids.add(check.id);
        if (object(check) && check.tests !== undefined && (!Number.isSafeInteger(check.tests) || check.tests < 1 || !Number.isSafeInteger(check.passed) || !Number.isSafeInteger(check.failed) || !Number.isSafeInteger(check.skipped) || check.passed < 0 || check.failed < 0 || check.skipped < 0 || check.tests !== check.passed + check.failed + check.skipped || (check.status === 'passed' && check.failed !== 0))) issues.push('Current audit test counts are inconsistent');
      }
    } catch { issues.push('Current audit record unavailable or invalid; no current-evidence claim is established'); }
  }
  return { ok: issues.length === 0, files: files.length, markdown: markdown.length, skills: names.size, localLinks: links.length, packageResults, reportStatus, issues };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.slice(2).some(arg => arg !== '--check-report') || process.argv.length > 3) throw new Error('Unsupported argument');
    const result = validateRepository(fileURLToPath(new URL('../../', import.meta.url)), { checkReport: process.argv.includes('--check-report') });
    process.stdout.write(JSON.stringify(result, null, 2) + '\n'); process.exitCode = result.ok ? 0 : 1;
  } catch { process.stderr.write('Repository validation could not complete; inspect layout, permissions and invocation.\n'); process.exitCode = 2; }
}
