import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { validatePackage } from './validate-package.mjs';

const source = fileURLToPath(new URL('../', import.meta.url));
const backend = fileURLToPath(new URL('../../backend-design/', import.meta.url));
function isolated(callback, includeBackend = true) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'database-doc-fixture-'));
  try {
    const copy = path.join(temp,'database-design'); fs.cpSync(source,copy,{recursive:true,errorOnExist:true,force:false});
    if (includeBackend) fs.cpSync(backend,path.join(temp,'backend-design'),{recursive:true,errorOnExist:true,force:false});
    fs.cpSync(fileURLToPath(new URL('../../software-quality/',import.meta.url)),path.join(temp,'software-quality'),{recursive:true,errorOnExist:true,force:false});
    return callback(copy);
  } finally {
    const resolved = fs.realpathSync(temp);
    assert.equal(path.dirname(resolved),fs.realpathSync(os.tmpdir()));
    assert.ok(path.basename(resolved).startsWith('database-doc-fixture-'));
    const remove = folder => { for(const entry of fs.readdirSync(folder,{withFileTypes:true})){const file=path.join(folder,entry.name);if(entry.isDirectory())remove(file);else fs.unlinkSync(file);} fs.rmdirSync(folder); };
    remove(resolved);
  }
}
test('actual package validates with all specialists, references and backend links',()=>{
  const out=validatePackage(source); assert.equal(out.ok,true,JSON.stringify(out.issues)); assert.equal(out.specialists,8); assert.equal(out.references,14); assert.ok(out.backendLinks>0);
});
test('Windows CRLF retains valid metadata and exact README tree',()=>isolated(copy=>{
  const convert=folder=>{for(const entry of fs.readdirSync(folder,{withFileTypes:true})){const file=path.join(folder,entry.name);if(entry.isDirectory())convert(file);else if(entry.name.endsWith('.md'))fs.writeFileSync(file,fs.readFileSync(file,'utf8').replaceAll('\r\n','\n').replaceAll('\n','\r\n'));}};
  convert(copy);const out=validatePackage(copy);assert.equal(out.ok,true,JSON.stringify(out.issues));
}));
test('missing companion is an explicit integration failure',()=>isolated(copy=>{
  const out=validatePackage(copy);assert.equal(out.ok,false);assert.ok(out.issues.some(issue=>issue.includes('backend-design')));
},false));
test('broken/case-mismatched references and paths outside allowed packages fail',()=>isolated(copy=>{
  fs.appendFileSync(path.join(copy,'README.md'),'\n[broken](references/missing.md)\n[case](references/Database-release-gate.md)\n[outside](../unrelated.md)\n');
  const out=validatePackage(copy);assert.equal(out.ok,false);assert.equal(out.issues.filter(issue=>issue.includes('missing/outside/case-mismatched')).length,3);
}));
test('corrupt metadata, removed security handoff and stale tree are detected',()=>isolated(copy=>{
  const file=path.join(copy,'skills/schema-design/SKILL.md');
  fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('name: schema-design','name: Invalid Name'));
  const root=path.join(copy,'SKILL.md');
  fs.writeFileSync(root,fs.readFileSync(root,'utf8').replaceAll(/\[database-security\]\([^)]*\)/g,'removed reference'));
  fs.writeFileSync(path.join(copy,'unlisted.md'),'# Synthetic file\n');
  const out=validatePackage(copy);assert.equal(out.ok,false);assert.ok(out.issues.some(issue=>issue.includes('metadata')));assert.ok(out.issues.some(issue=>issue.includes('handoff')));assert.ok(out.issues.some(issue=>issue.includes('tree differs')));
}));
test('removing a required specialist cannot pass by also removing its links and tree entry',()=>isolated(copy=>{
  fs.unlinkSync(path.join(copy,'skills/migrations-versioning/SKILL.md'));
  fs.rmdirSync(path.join(copy,'skills/migrations-versioning'));
  for (const file of ['SKILL.md','README.md']) {
    const full=path.join(copy,file);
    fs.writeFileSync(full,fs.readFileSync(full,'utf8').replace(/\[[^\]\n]*\]\([^\s)]*migrations-versioning\/SKILL\.md\)/g,'migrations').replace(/^.*[├└]── migrations-versioning\/SKILL\.md\r?\n/gm,''));
  }
  const out=validatePackage(copy);assert.equal(out.ok,false);
  assert.ok(out.issues.some(issue=>issue==='skills/migrations-versioning/SKILL.md: required package file missing'));
}));
