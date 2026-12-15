#!/usr/bin/env node
/**
 * Sync docs/ from an upstream AgentGuide repository into content/zh/.
 *
 * Usage:
 *   node scripts/sync.mjs                 # sync from default upstream
 *   UPSTREAM=owner/repo node scripts/sync.mjs
 *   UPSTREAM_TOKEN=ghp_xxx node scripts/sync.mjs
 *
 * Only files under `docs/` are pulled. Assets (svg/png/py/txt) are copied
 * verbatim so relative image links keep working.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UPSTREAM = process.env.UPSTREAM || 'adongwanai/AgentGuide';
const BRANCH = process.env.UPSTREAM_BRANCH || 'main';
const TOKEN = process.env.UPSTREAM_TOKEN || '';
const OUT = path.join(ROOT, 'content', 'zh');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'ai-learning-sync',
  'X-GitHub-Api-Version': '2022-11-28',
};
if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;

async function api(url, accept) {
  const h = { ...headers };
  if (accept) h.Accept = accept;
  const res = await fetch(url, { headers: h });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`${res.status} ${res.statusText} for ${url}\n${body.slice(0, 300)}`);
  }
  return res;
}

async function listTree() {
  const res = await api(
    `https://api.github.com/repos/${UPSTREAM}/git/trees/${BRANCH}?recursive=1`
  );
  const data = await res.json();
  if (!data.tree) throw new Error('Unexpected tree response: ' + JSON.stringify(data).slice(0, 300));
  return data.tree.filter(
    (t) => t.type === 'blob' && (t.path === 'docs' || t.path.startsWith('docs/'))
  );
}

async function fetchBlob(filePath) {
  const url = `https://api.github.com/repos/${UPSTREAM}/contents/${encodeURI(
    filePath
  )}?ref=${BRANCH}`;
  const res = await api(url, 'application/vnd.github.raw');
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  console.log(`[sync] upstream=${UPSTREAM} branch=${BRANCH}`);
  const blobs = await listTree();
  console.log(`[sync] found ${blobs.length} files under docs/`);

  // Clean previous mirror so deletions upstream propagate.
  await fs.rm(OUT, { recursive: true, force: true });

  let done = 0;
  let bytes = 0;
  const failures = [];

  // Modest concurrency keeps us well inside GitHub's secondary rate limits.
  const queue = [...blobs];
  const worker = async () => {
    while (queue.length) {
      const blob = queue.shift();
      try {
        const buf = await fetchBlob(blob.path);
        const dest = path.join(OUT, blob.path);
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.writeFile(dest, buf);
        bytes += buf.length;
        done++;
      } catch (err) {
        failures.push(`${blob.path}: ${err.message.split('\n')[0]}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));

  const manifest = {
    upstream: UPSTREAM,
    branch: BRANCH,
    syncedAt: new Date().toISOString(),
    files: blobs.length - failures.length,
    bytes,
  };
  await fs.writeFile(
    path.join(ROOT, 'content', 'sync-manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n'
  );

  console.log(`[sync] wrote ${done}/${blobs.length} files (${(bytes / 1048576).toFixed(2)} MB)`);
  if (failures.length) {
    console.warn(`[sync] ${failures.length} failures:`);
    failures.forEach((f) => console.warn('  - ' + f));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[sync] fatal:', err.message);
  process.exit(1);
});
