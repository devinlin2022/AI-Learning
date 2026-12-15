#!/usr/bin/env node
/**
 * Static site generator for the AI Learning Workbench.
 *
 * Reads content/{zh,en} and emits a fully static, bilingual site into dist/.
 * All URLs are relative, so the output works under any GitHub Pages base path.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

import { SITE, UI, CATEGORIES, CATEGORY_BY_ID, UPSTREAM_BLOB } from '../site/config.mjs';
import { loadDocs, walkFiles } from './lib/content.mjs';
import { createRenderer, toPlainText } from './lib/markdown.mjs';
import * as T from './lib/templates.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE_DIR = path.join(ROOT, 'site');
const LANGS = ['zh', 'en'];

async function writeFile(rel, content) {
  const dest = path.join(DIST, rel);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, content);
}

async function copyDir(from, to) {
  await fs.mkdir(to, { recursive: true });
  const entries = await fs.readdir(from, { withFileTypes: true });
  for (const e of entries) {
    const src = path.join(from, e.name);
    const dst = path.join(to, e.name);
    if (e.isDirectory()) await copyDir(src, dst);
    else await fs.copyFile(src, dst);
  }
}

/* ------------------------------- assets -------------------------------- */

async function buildAssets() {
  // CSS + client JS + favicon come from site/static.
  await copyDir(path.join(SITE_DIR, 'static'), path.join(DIST, 'assets'));

  // Bundle highlight.js (common languages) into a single browser file.
  try {
    await esbuild({
      entryPoints: [path.join(ROOT, 'scripts', 'lib', 'hljs-entry.js')],
      bundle: true,
      minify: true,
      format: 'iife',
      outfile: path.join(DIST, 'assets', 'hljs.js'),
      logLevel: 'silent',
    });
  } catch (err) {
    console.warn('[build] highlight.js bundle skipped:', err.message.split('\n')[0]);
  }
}

/* ------------------------------- search -------------------------------- */

function buildSearchIndex(docs) {
  return docs.map((d) => ({
    id: d.id,
    t: d.title,
    c: d.category,
    u: d.outPath,
    m: d.minutes,
    // Cap per-doc index text so the index stays a reasonable size.
    x: toPlainText(d.body).slice(0, 6000),
  }));
}

/* -------------------------------- pages -------------------------------- */

async function buildLang(lang, allDocs) {
  const docs = allDocs[lang];
  const t = UI[lang];
  const known = new Set(docs.map((d) => d.docRel));
  const byId = new Map(docs.map((d) => [d.id, d]));
  const enIds = new Set(allDocs.en.map((d) => d.id));
  const zhIds = new Set(allDocs.zh.map((d) => d.id));

  const stats = {
    docs: docs.length,
    words: docs.reduce((n, d) => n + d.words, 0),
    minutes: docs.reduce((n, d) => n + d.minutes, 0),
  };

  /* ---- doc pages ---- */
  for (const doc of docs) {
    const { html, toc } = createRenderer({
      docRel: doc.docRel,
      known,
      upstreamBlob: UPSTREAM_BLOB,
    }).render(doc.body);

    const sourceUrl = `${UPSTREAM_BLOB}/docs/${doc.docRel}`;
    const altExists = lang === 'zh' ? enIds.has(doc.id) : zhIds.has(doc.id);

    const body = T.docPage({ doc, html, toc, t, lang, sourceUrl, altExists });
    const page = T.layout({
      lang,
      outPath: doc.outPath,
      title: doc.title,
      description: doc.frontmatter?.topic
        ? `${doc.title} — ${[].concat(doc.frontmatter.topic).join(', ')}`
        : doc.title,
      body,
      docs,
      activeId: doc.id,
      toc,
      pageType: 'doc',
      altExists,
      assetPrefix: T.rootPrefix(doc.outPath),
    });
    await writeFile(doc.outPath, page);
  }

  /* ---- category pages ---- */
  for (const cat of CATEGORIES) {
    const catDocs = docs.filter((d) => d.category === cat.id);
    if (!catDocs.length) continue;
    const outPath = `${lang}/category/${cat.id}.html`;
    const body = T.categoryPage({
      lang,
      cat,
      docs: catDocs,
      t,
      prefix: T.rootPrefix(outPath),
    });
    await writeFile(
      outPath,
      T.layout({
        lang,
        outPath,
        title: cat[lang].name,
        description: cat[lang].desc,
        body,
        docs,
        pageType: 'category',
        assetPrefix: T.rootPrefix(outPath),
      })
    );
  }

  /* ---- home ---- */
  {
    const outPath = `${lang}/index.html`;
    const body = T.homePage({ lang, docs, t, stats, prefix: T.rootPrefix(outPath) });
    await writeFile(
      outPath,
      T.layout({
        lang,
        outPath,
        title: SITE[lang].title,
        description: SITE[lang].description,
        body,
        docs,
        pageType: 'home',
        assetPrefix: T.rootPrefix(outPath),
      })
    );
  }

  /* ---- search ---- */
  {
    const outPath = `${lang}/search.html`;
    await writeFile(
      outPath,
      T.layout({
        lang,
        outPath,
        title: t.search,
        body: T.searchPage({ lang, t, prefix: T.rootPrefix(outPath) }),
        docs,
        pageType: 'search',
        assetPrefix: T.rootPrefix(outPath),
      })
    );
    await writeFile(`${lang}/search-index.json`, JSON.stringify(buildSearchIndex(docs)));
  }

  /* ---- progress ---- */
  {
    const outPath = `${lang}/progress.html`;
    const cats = CATEGORIES.filter((c) => docs.some((d) => d.category === c.id)).map((c) => ({
      id: c.id,
      name: c[lang].name,
      total: docs.filter((d) => d.category === c.id).length,
      href: `${T.rootPrefix(outPath)}${lang}/category/${c.id}.html`,
    }));
    await writeFile(
      outPath,
      T.layout({
        lang,
        outPath,
        title: t.progress,
        body: T.progressPage({ lang, t, cats, totals: stats }),
        docs,
        pageType: 'progress',
        assetPrefix: T.rootPrefix(outPath),
      })
    );
    // Lightweight metadata the client uses to render progress without the big index.
    await writeFile(
      `${lang}/docs-meta.json`,
      JSON.stringify(
        docs.map((d) => ({ id: d.id, t: d.title, c: d.category, u: d.outPath, m: d.minutes })),
        null,
        0
      )
    );
  }

  /* ---- bookmarks ---- */
  {
    const outPath = `${lang}/bookmarks.html`;
    await writeFile(
      outPath,
      T.layout({
        lang,
        outPath,
        title: t.bookmarks,
        body: T.bookmarksPage({ lang, t }),
        docs,
        pageType: 'bookmarks',
        assetPrefix: T.rootPrefix(outPath),
      })
    );
  }

  return stats;
}

/* --------------------------------- main -------------------------------- */

async function main() {
  const t0 = Date.now();
  // Best-effort clean. If the directory is locked (e.g. a preview server is
  // serving it), fall back to overwriting in place — stale pages are harmless.
  await fs.rm(DIST, { recursive: true, force: true }).catch(() => {
    console.warn('[build] could not clear dist/, overwriting in place');
  });
  await fs.mkdir(DIST, { recursive: true });

  console.log('[build] loading content…');
  const allDocs = {};
  for (const lang of LANGS) {
    allDocs[lang] = await loadDocs(lang, ROOT);
    console.log(`[build] ${lang}: ${allDocs[lang].length} docs`);
  }

  await buildAssets();

  for (const lang of LANGS) {
    const stats = await buildLang(lang, allDocs);
    console.log(
      `[build] ${lang}: ${stats.docs} pages, ${stats.words.toLocaleString()} words, ~${Math.round(
        stats.minutes / 60
      )}h reading`
    );
  }

  /* ---- copy non-markdown assets into both language trees ---- */
  // Assets are only mirrored under content/zh (translation only touches .md),
  // but English pages reference them with the same relative paths, so the zh
  // assets are copied into BOTH language output trees.
  {
    const zhBase = path.join(ROOT, 'content', 'zh');
    const files = await walkFiles(zhBase);
    for (const rel of files) {
      if (rel.endsWith('.md')) continue;
      for (const lang of LANGS) {
        const dest = path.join(DIST, lang, rel);
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.copyFile(path.join(zhBase, rel), dest);
      }
    }
  }

  /* ---- root redirect + .nojekyll ---- */
  await writeFile(
    'index.html',
    `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AI 学习工作台 · AI Learning Workbench</title>
<meta http-equiv="refresh" content="0; url=./zh/index.html">
<link rel="canonical" href="./zh/index.html">
</head>
<body>
<p>Redirecting… <a href="./zh/index.html">中文</a> · <a href="./en/index.html">English</a></p>
<script>location.replace('./zh/index.html');</script>
</body>
</html>
`
  );
  await writeFile('.nojekyll', '');

  const pages = (await walkFiles(DIST)).filter((f) => f.endsWith('.html')).length;
  console.log(`[build] done: ${pages} HTML pages in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

main().catch((err) => {
  console.error('[build] fatal:', err);
  process.exit(1);
});
