#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
/* eslint-enable @typescript-eslint/no-require-imports */

const ROOT = process.cwd();
const EXCLUDE_DIRS = ['node_modules', '.git', 'dist', '.next', 'public'];
const URL_REGEX = /https?:\/\/[\w\-._~:/?#[\]@!$&'()*+,;=%]+/g;

function walk(dir) {
  const results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (EXCLUDE_DIRS.includes(file)) continue;
      results.push(...walk(full));
    } else {
      // scan files with these extensions
      if (/\.(ts|tsx|js|jsx|md|json|html|css)$/.test(full)) results.push(full);
    }
  }
  return results;
}

function findUrlsInFile(file) {
  const txt = fs.readFileSync(file, 'utf8');
  const m = txt.match(URL_REGEX);
  if (!m) return [];
  return m.map(u => ({ url: u.replace(/[\),\].'" ]+$/,'').replace(/[)\]'"]+$/,''), file }));
}

async function checkUrl(url, timeout = 10000) {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    // prefer HEAD where possible
    let res;
    try {
      res = await fetch(url, { method: 'HEAD', signal: controller.signal });
    } catch {
      // fallback to GET
      res = await fetch(url, { method: 'GET', signal: controller.signal });
    }
    clearTimeout(id);
    return { ok: res.ok, status: res.status, statusText: res.statusText };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

async function main() {
  console.log('Scanning files for links...');
  const files = walk(ROOT);
  const map = new Map();
  for (const f of files) {
    const urls = findUrlsInFile(f);
    for (const u of urls) {
      if (!map.has(u.url)) map.set(u.url, new Set());
      map.get(u.url).add(u.file);
    }
  }

  const urls = Array.from(map.keys()).sort();
  console.log(`Found ${urls.length} unique URLs.`);

  const results = [];
  for (const url of urls) {
    process.stdout.write(`Checking ${url} ... `);
    // skip mailto and javascript pseudo URLs
    if (url.startsWith('mailto:') || url.startsWith('javascript:')) {
      console.log('skipped');
      results.push({ url, skipped: true });
      continue;
    }
    const r = await checkUrl(url);
    if (r.ok) console.log(`OK ${r.status}`);
    else if (r.status) console.log(`FAIL ${r.status}`);
    else console.log(`ERROR ${r.error}`);
    results.push({ url, ...r, files: Array.from(map.get(url)).slice(0,5) });
  }

  const bad = results.filter(r => !r.ok);
  console.log('\nSummary:');
  console.log(`Total checked: ${results.length}`);
  console.log(`OK: ${results.length - bad.length}`);
  console.log(`Broken/Errored: ${bad.length}`);
  if (bad.length) {
    console.log('\nBroken URLs:');
    for (const b of bad) console.log(`- ${b.url} => ${b.status || b.error} (in ${b.files.join(', ')})`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
