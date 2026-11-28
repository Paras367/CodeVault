#!/usr/bin/env node
// CyberVex CodeVault: lightweight Node validator (no dependencies). For the full check use validate-snippets.py.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const metas = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === 'snippet.json') metas.push(p);
  }
})(path.join(root, 'snippets'));

const ids = new Set();
let jsChecked = 0;
for (const mp of metas) {
  let m;
  try { m = JSON.parse(fs.readFileSync(mp, 'utf8')); } catch (e) { problems.push(`${mp}: invalid JSON`); continue; }
  if (ids.has(m.id)) problems.push(`duplicate id ${m.id}`); ids.add(m.id);
  const dir = path.dirname(mp);
  if (!fs.existsSync(path.join(dir, 'README.md'))) problems.push(`${dir}: README.md missing`);
  for (const f of m.files ?? []) {
    const fp = path.join(dir, f);
    if (!fs.existsSync(fp)) { problems.push(`${fp}: missing`); continue; }
    if (!fs.readFileSync(fp, 'utf8').trim()) problems.push(`${fp}: empty`);
    if (fp.endsWith('.js')) {
      jsChecked++;
      try { execFileSync(process.execPath, ['--check', fp], { stdio: 'pipe' }); } catch (e) { problems.push(`${fp}: ${String(e.stderr).split('\n')[0]}`); }
    }
  }
}
const cat = JSON.parse(fs.readFileSync(path.join(root, 'SNIPPET-CATALOG.json'), 'utf8'));
if (cat.count !== metas.length) problems.push(`catalog count ${cat.count} != ${metas.length}`);
console.log(`snippets=${metas.length} jsSyntaxChecked=${jsChecked}`);
if (problems.length) { console.log('FAILED:\n - ' + problems.join('\n - ')); process.exit(1); }
console.log('OK');
