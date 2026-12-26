#!/usr/bin/env node
// Validates every question page, the templates, and catalog.json.
// Run from anywhere: node scripts/validate.mjs
// No dependencies. Node.js 18+.
// © One AI Team. MIT License.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCAL_THREE = '/assets/why3d/three.module.min.js';
// Personal name that must never appear in repository files, built from code points
// so the name itself is not written here.
const FORBIDDEN_NAME = String.fromCharCode(104, 111, 110, 103, 121, 117);

const errors = [];
const warnings = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function listHtml(dirRel) {
  const dir = path.join(ROOT, dirRel);
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.posix.join(dirRel, entry.name);
    if (entry.isDirectory()) out.push(...listHtml(rel));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(rel);
  }
  return out.sort();
}

function walkFiles(dirRel = '') {
  const dir = path.join(ROOT, dirRel);
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const rel = dirRel ? path.posix.join(dirRel, entry.name) : entry.name;
    if (entry.isDirectory()) out.push(...walkFiles(rel));
    else if (entry.isFile()) out.push(rel);
  }
  return out;
}

// 1. Local Three.js runtime must be present.
for (const f of ['assets/why3d/three.module.min.js', 'assets/why3d/three.core.min.js', 'assets/why3d/THREE-LICENSE.txt']) {
  if (!fs.existsSync(path.join(ROOT, f))) fail(f, 'missing local Three.js runtime file');
}

// 1b. Trilingual docs (中文 / EN / FR) are the project default.
const READMES = ['README.md', 'README.zh.md', 'README.fr.md'];
for (const f of READMES) {
  const abs = path.join(ROOT, f);
  if (!fs.existsSync(abs)) { fail(f, 'missing trilingual README'); continue; }
  const text = read(f);
  if (text.trim().length === 0) { fail(f, 'file is empty'); continue; }
  for (const other of READMES) {
    if (!text.includes('](' + other + ')')) fail(f, `language switcher must link to ${other}`);
  }
  if (!text.includes('One AI Team')) fail(f, 'missing "One AI Team" copyright notice');
}
if (fs.existsSync(path.join(ROOT, 'CONTRIBUTING.md'))) {
  const contrib = read('CONTRIBUTING.md');
  if (!contrib.includes('Résumé en français')) fail('CONTRIBUTING.md', 'missing French summary');
}

// 2. Question folders.
const questionsDir = path.join(ROOT, 'questions');
const questionIds = [];
if (!fs.existsSync(questionsDir)) {
  fail('questions/', 'directory is missing');
} else {
  for (const entry of fs.readdirSync(questionsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory()) {
      fail(`questions/${entry.name}`, 'unexpected file; each question must be a folder questions/<id>/index.html');
      continue;
    }
    if (!/^\d{6}$/.test(entry.name)) fail(`questions/${entry.name}`, 'folder name must be a six-digit question ID');
    if (!fs.existsSync(path.join(questionsDir, entry.name, 'index.html'))) fail(`questions/${entry.name}`, 'missing index.html');
    questionIds.push(entry.name);
  }
  if (questionIds.length === 0) fail('questions/', 'no questions found');
}

// 3. HTML checks.
const pages = [...listHtml('questions'), ...listHtml('templates')];
if (listHtml('templates').length === 0) fail('templates/', 'no template HTML found');

for (const rel of pages) {
  const html = read(rel);
  if (html.trim().length === 0) { fail(rel, 'file is empty'); continue; }
  if (rel.startsWith('questions/') && Buffer.byteLength(html) < 2000) fail(rel, 'page is suspiciously small');

  const checks = [
    [/<!doctype html>/i, 'missing <!DOCTYPE html>'],
    [/<html[\s>]/i, 'missing <html>'],
    [/<head[\s>]/i, 'missing <head>'],
    [/<title>[^<]+<\/title>/i, 'missing non-empty <title>'],
    [/<body[\s>]/i, 'missing <body>'],
    [/<\/html>/i, 'missing </html>'],
    [/<meta[^>]+name=["']viewport["']/i, 'missing viewport meta tag'],
  ];
  for (const [re, msg] of checks) if (!re.test(html)) fail(rel, msg);

  const importmap = html.match(/<script[^>]+type=["']importmap["'][^>]*>([\s\S]*?)<\/script>/i);
  if (!importmap) fail(rel, 'missing Three.js importmap');
  else {
    try {
      const map = JSON.parse(importmap[1]);
      if (!map.imports || map.imports.three !== LOCAL_THREE) {
        fail(rel, `importmap must map "three" to ${LOCAL_THREE}`);
      }
    } catch {
      fail(rel, 'importmap is not valid JSON');
    }
  }
  if (!/import\s+\*\s+as\s+THREE\s+from\s+["']three["']/.test(html) && !/from\s+["']three["']/.test(html)) {
    fail(rel, 'does not import three');
  }
  if (!/<canvas[\s>]/i.test(html) && !/WebGLRenderer/.test(html)) fail(rel, 'no 3D renderer found');

  // External scripts, stylesheets or module imports.
  const extTag = html.match(/<(?:script|link)\b[^>]*\b(?:src|href)\s*=\s*["'](?:https?:)?\/\/[^"']+["']/gi) || [];
  for (const m of extTag) fail(rel, `external resource is not allowed: ${m.slice(0, 120)}`);
  const extImport = html.match(/(?:from|import)\s*\(?\s*["'](?:https?:)?\/\/[^"']+["']/gi) || [];
  for (const m of extImport) fail(rel, `external module import is not allowed: ${m.slice(0, 120)}`);

  if (!html.includes('One AI Team')) fail(rel, 'missing "One AI Team" copyright notice');
  if (/noindex/i.test(html)) fail(rel, 'contains "noindex"');

  // Quality hints (warnings only).
  if (rel.startsWith('questions/')) {
    for (const lang of ['zh', 'en', 'fr']) {
      if (!html.includes(`data-lang="${lang}"`)) warnings.push(`${rel}: no language button data-lang="${lang}"`);
    }
  }
}

// 4. catalog.json must match questions/.
const catalogRel = 'catalog.json';
if (!fs.existsSync(path.join(ROOT, catalogRel))) {
  fail(catalogRel, 'missing');
} else {
  let catalog = null;
  try {
    catalog = JSON.parse(read(catalogRel));
  } catch (e) {
    fail(catalogRel, `invalid JSON (${e.message})`);
  }
  if (catalog) {
    const list = Array.isArray(catalog) ? catalog : catalog.questions;
    if (!Array.isArray(list)) {
      fail(catalogRel, 'must be an array or an object with a "questions" array');
    } else {
      const seen = new Set();
      for (const q of list) {
        if (!q || typeof q !== 'object') { fail(catalogRel, 'entry is not an object'); continue; }
        for (const key of ['id', 'title', 'path']) {
          if (typeof q[key] !== 'string' || q[key].trim() === '') fail(catalogRel, `entry ${q.id ?? '?'} is missing "${key}"`);
        }
        if (!('live_url' in q)) fail(catalogRel, `entry ${q.id ?? '?'} is missing "live_url" (use null if not published)`);
        if (typeof q.id === 'string') {
          if (seen.has(q.id)) fail(catalogRel, `duplicate id ${q.id}`);
          seen.add(q.id);
          if (!questionIds.includes(q.id)) fail(catalogRel, `lists ${q.id}, but questions/${q.id}/ does not exist`);
          const expected = `questions/${q.id}/index.html`;
          if (q.path && q.path !== expected) fail(catalogRel, `entry ${q.id} path should be ${expected}`);
        }
        if (q.path && !fs.existsSync(path.join(ROOT, q.path))) fail(catalogRel, `path does not exist: ${q.path}`);
        if (q.live_url && (typeof q.live_url !== 'string' || !/^https:\/\/why\.oneaiteam\.com\//.test(q.live_url))) {
          fail(catalogRel, `entry ${q.id} live_url should be null or a https://why.oneaiteam.com/ URL`);
        }
      }
      for (const id of questionIds) if (!seen.has(id)) fail(catalogRel, `questions/${id}/ is not listed`);
    }
  }
}

// 5. Repository-wide text scan: forbidden personal name, internal paths, secrets.
const TEXT_EXT = new Set(['.html', '.md', '.json', '.mjs', '.js', '.yml', '.yaml', '.txt', '.css', '']);
const secretPatterns = [
  [/gh[pousr]_[A-Za-z0-9]{20,}/, 'GitHub token'],
  [/github_pat_[A-Za-z0-9_]{20,}/, 'GitHub token'],
  [/AKIA[0-9A-Z]{16}/, 'cloud access key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
  [new RegExp('/' + 'work' + 'space/'), 'internal box path'],
  [new RegExp('/' + 'ho' + 'me/box/'), 'internal box path'],
];
for (const rel of walkFiles()) {
  const ext = path.extname(rel);
  if (!TEXT_EXT.has(ext) && path.basename(rel) !== 'LICENSE') continue;
  const text = read(rel);
  if (text.toLowerCase().includes(FORBIDDEN_NAME)) fail(rel, 'contains a personal name that must not appear');
  for (const [re, label] of secretPatterns) if (re.test(text)) fail(rel, `contains ${label}`);
}

for (const w of warnings) console.log(`warning  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error    ${e}`);
  console.error(`\nvalidate: ${errors.length} error(s) in ${pages.length} HTML file(s).`);
  process.exit(1);
}
console.log(`validate: OK. ${questionIds.length} question(s), ${pages.length} HTML file(s), catalog.json matches, ${warnings.length} warning(s).`);
