import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { validatePackage } from './validate-package.mjs';

const source = fileURLToPath(new URL('../', import.meta.url));
function isolated(callback) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'backend-doc-fixture-'));
  try {
    const copy = path.join(temp, 'package');
    fs.cpSync(source, copy, { recursive: true, errorOnExist: true, force: false });
    for (const peer of ['software-quality', 'database-design', 'engineering-roles']) {
      fs.cpSync(fileURLToPath(new URL(`../../${peer}/`, import.meta.url)), path.join(temp, peer), { recursive: true, errorOnExist: true, force: false });
    }
    return callback(copy);
  } finally {
    // Verify this is exactly a test-created temporary directory before cleanup.
    const resolved = fs.realpathSync(temp), parent = fs.realpathSync(os.tmpdir());
    assert.equal(path.dirname(resolved), parent);
    assert.ok(path.basename(resolved).startsWith('backend-doc-fixture-'));
    const remove = folder => {
      for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
        const file = path.join(folder, entry.name);
        if (entry.isDirectory()) remove(file);
        else fs.unlinkSync(file);
      }
      fs.rmdirSync(folder);
    };
    remove(resolved);
  }
}

test('actual package passes its structural checks', () => {
  const result = validatePackage(source);
  assert.equal(result.ok, true, JSON.stringify(result.issues));
  assert.equal(result.specialists, 12);
  assert.equal(result.references, 9);
});
test('broken and case-mismatched local references are detected', () => isolated(temp => {
  fs.appendFileSync(path.join(temp, 'README.md'), '\n[broken](references/missing.md)\n[case](references/Primary-Sources.md)\n');
  const result = validatePackage(temp);
  assert.equal(result.ok, false);
  assert.equal(result.issues.filter(issue => issue.includes('broken/outside/case-mismatched')).length, 2);
}));
test('Windows CRLF line endings preserve metadata, links and README tree validity', () => isolated(temp => {
  const convert = folder => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) convert(file);
      else if (entry.name.endsWith('.md')) fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n').replaceAll('\n', '\r\n'));
    }
  };
  convert(temp);
  const result = validatePackage(temp);
  assert.equal(result.ok, true, JSON.stringify(result.issues));
}));
test('metadata corruption and stale README file tree are detected', () => isolated(temp => {
  const file = path.join(temp, 'skills/api-design/SKILL.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('name: api-design', 'name: Wrong Name'));
  fs.writeFileSync(path.join(temp, 'unlisted.md'), '# Synthetic fixture\n');
  const result = validatePackage(temp);
  assert.equal(result.ok, false);
  assert.ok(result.issues.some(issue => issue.includes('metadata')));
  assert.ok(result.issues.some(issue => issue.includes('tree differs')));
}));
test('unclosed fences and removed high-risk review handoffs are detected', () => isolated(temp => {
  const rootSkill = path.join(temp, 'SKILL.md');
  fs.writeFileSync(rootSkill, fs.readFileSync(rootSkill, 'utf8').replaceAll(/\[manual-security-review\]\([^)]*\)/g, 'manual-review text without link'));
  const file = path.join(temp, 'skills/api-design/SKILL.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8') + '\n```text\n');
  const result = validatePackage(temp);
  assert.equal(result.ok, false);
  assert.ok(result.issues.some(issue => issue.includes('unclosed')));
  assert.ok(result.issues.some(issue => issue.includes('missing high-risk handoff')));
}));
test('missing mandatory content and malformed reference encodings fail without crashing', () => isolated(temp => {
  fs.writeFileSync(path.join(temp, 'references/authorization-matrix.md'), '');
  fs.appendFileSync(path.join(temp, 'README.md'), '\n[bad](references/%zz.md)\n');
  const result = validatePackage(temp); assert.equal(result.ok, false);
  assert.ok(result.issues.some(issue => issue.includes('empty file')));
  assert.ok(result.issues.some(issue => issue.includes('malformed local reference')));
}));
test('removed core specialist is a missing required file', () => isolated(temp => {
  fs.unlinkSync(path.join(temp, 'skills/api-design/SKILL.md'));
  const result = validatePackage(temp); assert.equal(result.ok, false);
  assert.ok(result.issues.some(issue => issue === 'skills/api-design/SKILL.md: required file missing'));
}));
