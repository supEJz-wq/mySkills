import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function validatePackage(directory) {
  const root = path.resolve(directory), files = [], issues = [], links = [];
  const walk = folder => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const full = path.join(folder, entry.name);
      if (entry.isSymbolicLink()) { issues.push('Package symlink requires manual inspection'); continue; }
      if (entry.isDirectory()) walk(full);
      else files.push(path.relative(root, full).replaceAll('\\', '/'));
    }
  };
  walk(root); files.sort();
  const requiredSkills = ['api-design', 'authentication-authorization', 'backend-deployment-operations', 'backend-integrations', 'backend-performance', 'backend-testing', 'business-logic-validation', 'caching-background-jobs', 'error-handling-logging', 'file-upload-security', 'input-validation-output-encoding', 'manual-security-review'];
  const requiredRefs = ['authorization-matrix', 'data-integrity-patterns', 'integration-upload-boundaries', 'manual-security-review-checklist', 'operations-recovery', 'primary-sources', 'rate-limit-verification', 'security-release-gate', 'security-testing-playbook'];
  for (const file of ['README.md', 'SKILL.md', ...requiredSkills.map(name => `skills/${name}/SKILL.md`), ...requiredRefs.map(name => `references/${name}.md`)]) if (!files.includes(file)) issues.push(`${file}: required file missing`);
  for (const file of files) if (fs.statSync(path.join(root, file)).size === 0) issues.push(`${file}: empty file`);
  const siblings = {
    quality: path.resolve(root, '../software-quality'),
    database: path.resolve(root, '../database-design'),
    roles: path.resolve(root, '../engineering-roles')
  };
  const exactFile = (base, relative) => {
    let cursor = base;
    if (!fs.existsSync(cursor) || fs.lstatSync(cursor).isSymbolicLink()) return false;
    for (const part of relative.split('/')) {
      if (!fs.statSync(cursor).isDirectory() || !fs.readdirSync(cursor).includes(part)) return false;
      cursor = path.join(cursor, part);
      if (fs.lstatSync(cursor).isSymbolicLink()) return false;
    }
    return fs.statSync(cursor).isFile();
  };
  const skillFiles = files.filter(file => /(?:^|\/)SKILL\.md$/.test(file));
  const refs = files.filter(file => file.startsWith('references/') && file.endsWith('.md'));
  const markdown = files.filter(file => file.endsWith('.md'));
  const ids = new Set();
  for (const file of markdown) {
    let text;
    try { text = new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(path.join(root, file))).replaceAll('\r\n', '\n'); }
    catch { issues.push(`${file}: invalid UTF-8`); continue; }
    if (!text.endsWith('\n') || /\u0000|\ufffd/.test(text)) issues.push(`${file}: invalid text termination/characters`);
    if (/^(?:<<<<<<<|=======|>>>>>>>)$/m.test(text)) issues.push(`${file}: conflict marker`);
    if (file.endsWith('SKILL.md')) {
      const front = text.match(/^---\nname: ([a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: ([^\n]+)\n---\n/);
      if (!front || front[1].length > 64 || front[2].length > 1024 || /:\s|\s#|[<>]/.test(front[2])) issues.push(`${file}: invalid verified plain-string metadata subset`);
      else {
        const expected = file === 'SKILL.md' ? 'backend-design' : file.split('/').at(-2);
        if (front[1] !== expected || ids.has(front[1])) issues.push(`${file}: mismatched/duplicate name`);
        ids.add(front[1]);
      }
      for (const heading of ['Purpose', 'When to activate', 'Scope and boundaries', 'Workflow', 'Implementation rules', 'Common failure modes', 'Completion criteria']) {
        if (!text.includes(`## ${heading}\n`)) issues.push(`${file}: missing ${heading}`);
      }
    }
    let fenced = false;
    const prose = [];
    for (const line of text.split('\n')) {
      if (/^```/.test(line)) fenced = !fenced;
      else if (!fenced) prose.push(line);
      if (/[ \t]+$/.test(line)) issues.push(`${file}: trailing whitespace`);
    }
    if (fenced) issues.push(`${file}: unclosed code fence`);
    const body = prose.join('\n').replace(/^---\n[\s\S]*?\n---\n/, '');
    if ((body.match(/^# /gm) ?? []).length !== 1) issues.push(`${file}: expected one document H1`);
    const lines = body.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (/^#{1,6} /.test(lines[i]) && ((lines[i - 1] ?? '').trim() || (lines[i + 1] ?? '').trim())) issues.push(`${file}: heading separation`);
      if (/^[-*] /.test(lines[i]) && (lines[i - 1] ?? '').trim() && !/^[-*] |^\s/.test(lines[i - 1])) issues.push(`${file}: list separation`);
    }
    for (const match of body.matchAll(/!?\[[^\]\n]*\]\(([^\s)]+)\)/g)) {
      const url = match[1];
      if (/^https?:\/\//.test(url)) { try { new URL(url); } catch { issues.push(`${file}: invalid external URL syntax`); } continue; }
      let target;
      try { target = path.resolve(root, path.dirname(file), decodeURIComponent(url.split('#')[0])); }
      catch { issues.push(`${file}: malformed local reference encoding`); continue; }
      const relative = path.relative(root, target).replaceAll('\\', '/');
      const inside = r => r && r !== '..' && !r.startsWith('../') && !path.isAbsolute(r);
      const qPeer = path.relative(siblings.quality, target).replaceAll('\\', '/');
      const dPeer = path.relative(siblings.database, target).replaceAll('\\', '/');
      const rPeer = path.relative(siblings.roles, target).replaceAll('\\', '/');
      if (inside(relative) && files.includes(relative)) links.push({ from: file, to: relative, kind: 'local' });
      else if (inside(qPeer) && exactFile(siblings.quality, qPeer)) links.push({ from: file, to: `../software-quality/${qPeer}`, kind: 'quality' });
      else if (inside(dPeer) && exactFile(siblings.database, dPeer)) links.push({ from: file, to: `../database-design/${dPeer}`, kind: 'database' });
      else if (inside(rPeer) && exactFile(siblings.roles, rPeer)) links.push({ from: file, to: `../engineering-roles/${rPeer}`, kind: 'roles' });
      else issues.push(`${file}: broken/outside/case-mismatched local link ${url}`);
    }
  }
  for (const file of skillFiles.filter(file => file !== 'SKILL.md')) {
    if (!links.some(link => link.from === 'SKILL.md' && link.to === file)) issues.push(`${file}: missing root route`);
  }
  for (const target of ['skills/manual-security-review/SKILL.md', 'references/security-release-gate.md', '../software-quality/SKILL.md', '../database-design/SKILL.md']) {
    if (!links.some(link => link.from === 'SKILL.md' && link.to === target)) issues.push(`SKILL.md: missing high-risk handoff to ${target}`);
  }
  for (const file of refs) if (!links.some(link => link.from.endsWith('SKILL.md') && link.to === file)) issues.push(`${file}: no skill owner link`);
  const readme = fs.existsSync(path.join(root, 'README.md')) ? fs.readFileSync(path.join(root, 'README.md'), 'utf8').replaceAll('\r\n', '\n') : '';
  const tree = readme.match(/```text\n([\s\S]*?)\n```/)?.[1];
  if (!tree) issues.push('README: tree missing');
  else {
    const listed = [], branches = [];
    for (const line of tree.split('\n').slice(1)) {
      const match = line.match(/^(.*?)[├└]── (.+)$/);
      if (!match) { issues.push('README: unrecognized tree line'); continue; }
      const depth = match[1].length / 4;
      branches.length = depth;
      if (match[2].endsWith('/')) branches.push(match[2].slice(0, -1));
      else listed.push([...branches, match[2]].join('/'));
    }
    if (JSON.stringify(listed.sort()) !== JSON.stringify(files)) issues.push('README: tree differs from actual package files');
  }
  return { ok: issues.length === 0, files: files.length, skills: skillFiles.length, specialists: skillFiles.length - 1, references: refs.length, localLinks: links.filter(link => link.kind === 'local').length, qualityLinks: links.filter(link => link.kind === 'quality').length, issues };
}

const directory = fileURLToPath(new URL('../', import.meta.url));
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = validatePackage(directory);
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    process.exitCode = result.ok ? 0 : 1;
  } catch {
    process.stderr.write('Package validation could not complete; inspect file permissions and package layout.\n');
    process.exitCode = 2;
  }
}
