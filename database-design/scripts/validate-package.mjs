import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function validatePackage(directory) {
  const root = path.resolve(directory), companion = path.resolve(root, '../backend-design'), quality = path.resolve(root, '../software-quality');
  const files = [], issues = [], links = [], names = new Set();
  function walk(folder) {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const full = path.join(folder, entry.name);
      if (entry.isSymbolicLink()) { issues.push('Package symlink needs explicit review'); continue; }
      if (entry.isDirectory()) walk(full);
      else files.push(path.relative(root, full).replaceAll('\\', '/'));
    }
  }
  walk(root); files.sort();
  const requiredSkills = ['backup-recovery', 'data-integrity', 'database-observability', 'database-security', 'database-testing', 'migrations-versioning', 'schema-design', 'sql-query-engineering'];
  const requiredReferences = ['database-design-checklist', 'database-security-checklist', 'schema-review-checklist', 'data-integrity-checklist', 'sql-review-checklist', 'index-performance-checklist', 'migration-safety-checklist', 'database-testing-guide', 'backup-recovery-checklist', 'database-documentation-template', 'database-release-gate', 'security-verification-playbook', 'safe-change-runbook', 'incident-recovery-runbook'];
  for (const required of ['README.md', 'SKILL.md', ...requiredSkills.map(name => `skills/${name}/SKILL.md`), ...requiredReferences.map(name => `references/${name}.md`)]) {
    if (!files.includes(required)) issues.push(`${required}: required package file missing`);
  }
  const md = files.filter(file => file.endsWith('.md'));
  const skills = files.filter(file => /(?:^|\/)SKILL\.md$/.test(file));
  const references = files.filter(file => file.startsWith('references/') && file.endsWith('.md'));
  function exactFile(base, relative) {
    let cursor = base;
    for (const part of relative.split('/')) {
      if (!fs.existsSync(cursor) || !fs.statSync(cursor).isDirectory() || !fs.readdirSync(cursor).includes(part)) return false;
      cursor = path.join(cursor, part);
      if (fs.lstatSync(cursor).isSymbolicLink()) return false;
    }
    return fs.statSync(cursor).isFile();
  }
  for (const file of files) if (fs.statSync(path.join(root, file)).size === 0) issues.push(`${file}: empty file`);
  for (const file of md) {
    let body;
    try { body = new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(path.join(root, file))).replaceAll('\r\n', '\n'); }
    catch { issues.push(`${file}: invalid UTF-8`); continue; }
    if (!body.endsWith('\n') || /\u0000|\ufffd/.test(body)) issues.push(`${file}: invalid text characters/termination`);
    if (/^(?:<<<<<<<|=======|>>>>>>>)$/m.test(body)) issues.push(`${file}: conflict marker`);
    if (file.endsWith('SKILL.md')) {
      const front = body.match(/^---\nname: ([a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: ([^\n]+)\n---\n/);
      if (!front || front[1].length > 64 || front[2].length > 1024 || /:\s|\s#|[<>]/.test(front[2])) issues.push(`${file}: invalid verified plain-string metadata subset`);
      else {
        if (front[1] !== (file === 'SKILL.md' ? 'database-design' : file.split('/').at(-2)) || names.has(front[1])) issues.push(`${file}: name mismatch/duplicate`);
        names.add(front[1]);
      }
      for (const heading of ['Purpose','When to activate','Scope and boundaries','Workflow','Implementation rules','Common failure modes','Completion criteria']) if (!body.includes(`## ${heading}\n`)) issues.push(`${file}: missing ${heading}`);
    }
    let fence = false;
    const prose = [];
    for (const line of body.split('\n')) {
      if (/^```/.test(line)) fence = !fence;
      else if (!fence) prose.push(line);
      if (/[ \t]+$/.test(line)) issues.push(`${file}: trailing whitespace`);
    }
    if (fence) issues.push(`${file}: unclosed fence`);
    const stripped = prose.join('\n').replace(/^---\n[\s\S]*?\n---\n/, ''), lines = stripped.split('\n');
    if ((stripped.match(/^# /gm) ?? []).length !== 1) issues.push(`${file}: expected one H1`);
    for (let i = 0; i < lines.length; i++) {
      if (/^#{1,6} /.test(lines[i]) && ((lines[i-1] ?? '').trim() || (lines[i+1] ?? '').trim())) issues.push(`${file}: heading separation`);
      if (/^[-*] /.test(lines[i]) && (lines[i-1] ?? '').trim() && !/^[-*] |^\s/.test(lines[i-1])) issues.push(`${file}: list separation`);
    }
    for (const match of stripped.matchAll(/!?\[[^\]\n]*\]\(([^\s)]+)\)/g)) {
      const target = match[1];
      if (/^https?:\/\//.test(target)) { try { new URL(target); } catch { issues.push(`${file}: external URL syntax`); } continue; }
      let absolute;
      try { absolute = path.resolve(root, path.dirname(file), decodeURIComponent(target.split('#')[0])); }
      catch { issues.push(`${file}: malformed local path encoding`); continue; }
      const local = path.relative(root, absolute).replaceAll('\\', '/');
      const peer = path.relative(companion, absolute).replaceAll('\\', '/');
      const qualityPeer = path.relative(quality, absolute).replaceAll('\\', '/');
      const inside = relative => relative && relative !== '..' && !relative.startsWith('../') && !path.isAbsolute(relative);
      const kind = inside(local) ? 'local' : inside(peer) ? 'backend' : inside(qualityPeer) ? 'quality' : null;
      const base = kind === 'local' ? root : kind === 'backend' ? companion : quality;
      const relative = kind === 'local' ? local : kind === 'backend' ? peer : qualityPeer;
      if (!kind || !exactFile(base, relative)) issues.push(`${file}: missing/outside/case-mismatched reference ${target}`);
      else links.push({ from:file, to:kind === 'local' ? local : kind === 'backend' ? `../backend-design/${peer}` : `../software-quality/${qualityPeer}`, kind });
    }
  }
  for (const skill of skills.filter(file => file !== 'SKILL.md')) {
    if (!links.some(link => link.from === 'SKILL.md' && link.to === skill)) issues.push(`${skill}: root route missing`);
  }
  for (const target of ['skills/database-security/SKILL.md', 'skills/database-testing/SKILL.md', 'references/database-release-gate.md', '../backend-design/skills/manual-security-review/SKILL.md', '../software-quality/SKILL.md']) {
    if (!links.some(link => link.from === 'SKILL.md' && link.to === target)) issues.push(`SKILL.md: required security/review/test/gate handoff missing to ${target}`);
  }
  for (const ref of references) if (!links.some(link => link.from.endsWith('SKILL.md') && link.to === ref)) issues.push(`${ref}: owning skill link missing`);
  const readmePath = path.join(root, 'README.md');
  const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf8').replaceAll('\r\n', '\n') : '';
  const tree = readme.match(/```text\n([\s\S]*?)\n```/)?.[1];
  if (!tree) issues.push('README: tree missing');
  else {
    const listed = [], stack = [];
    for (const line of tree.split('\n').slice(1)) {
      const m = line.match(/^(.*?)[├└]── (.+)$/);
      if (!m) { issues.push('README: invalid tree line'); continue; }
      stack.length = m[1].length / 4;
      if (m[2].endsWith('/')) stack.push(m[2].slice(0,-1));
      else listed.push([...stack,m[2]].join('/'));
    }
    if (JSON.stringify(listed.sort()) !== JSON.stringify(files)) issues.push('README: tree differs from actual files');
  }
  return { ok:issues.length === 0, files:files.length, skills:skills.length, specialists:skills.length-1, references:references.length, localLinks:links.filter(link=>link.kind === 'local').length, backendLinks:links.filter(link=>link.kind === 'backend').length, qualityLinks:links.filter(link=>link.kind === 'quality').length, issues };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const outcome = validatePackage(fileURLToPath(new URL('../', import.meta.url)));
    process.stdout.write(JSON.stringify(outcome,null,2)+'\n'); process.exitCode = outcome.ok ? 0 : 1;
  } catch { process.stderr.write('Package validation could not complete; check layout/permissions.\n'); process.exitCode = 2; }
}
