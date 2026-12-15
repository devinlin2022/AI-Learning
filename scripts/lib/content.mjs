/** Content model: read the zh/en trees, parse frontmatter, order docs. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { CATEGORIES } from '../../site/config.mjs';

export function parseFrontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const block = m[1];
  const data = {};
  let currentKey = null;
  for (const line of block.split('\n')) {
    const listItem = /^\s*-\s+(.*)$/.exec(line);
    if (listItem && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(stripQuotes(listItem[1].trim()));
      continue;
    }
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    currentKey = kv[1];
    const val = kv[2].trim();
    if (val === '') {
      data[currentKey] = [];
    } else {
      data[currentKey] = stripQuotes(val);
    }
  }
  return { data, body: raw.slice(m[0].length) };
}

function stripQuotes(v) {
  return v.replace(/^['"]|['"]$/g, '');
}

export async function walkFiles(dir, base = dir) {
  const out = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walkFiles(full, base)));
    else out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out;
}

/** Count CJK chars + latin words, for reading-time estimates. */
export function countWords(text) {
  const cjk = (text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const latin = (text.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
  return cjk + latin;
}

export function readingMinutes(words, lang) {
  // ~350 CJK chars/min, ~220 English words/min.
  return Math.max(1, Math.round(words / (lang === 'zh' ? 350 : 220)));
}

/**
 * Load every markdown doc for one language.
 * @returns {Promise<Array>}
 */
export async function loadDocs(lang, root) {
  const base = path.join(root, 'content', lang);
  const files = (await walkFiles(base)).filter((f) => f.endsWith('.md'));
  const docs = [];

  for (const rel of files) {
    const raw = await fs.readFile(path.join(base, rel), 'utf8');
    const { data, body } = parseFrontmatter(raw);
    const docRel = rel.replace(/^docs\//, '');
    const id = docRel.replace(/\.md$/, '');
    const segments = docRel.split('/');
    const category = segments.length > 1 ? segments[0] : 'root';
    const isIndex = /(^|\/)README\.md$/i.test(rel);

    // First H1 wins as title; fall back to frontmatter title, then filename.
    const h1 = /^#\s+(.+)$/m.exec(body);
    const title = (h1 ? h1[1] : data.title || path.basename(id)).replace(/\s*#\s*$/, '').trim();

    const words = countWords(body);
    docs.push({
      lang,
      rel,
      docRel,
      id,
      category,
      isIndex,
      title,
      frontmatter: data,
      body,
      words,
      minutes: readingMinutes(words, lang),
      // Output path includes the language prefix so every link is root-relative-safe.
      outPath: `${lang}/${rel.replace(/\.md$/, '.html')}`,
    });
  }

  // Stable ordering: category order, then natural sort on filename.
  const catOrder = new Map(CATEGORIES.map((c, i) => [c.id, i]));
  docs.sort((a, b) => {
    const ca = catOrder.has(a.category) ? catOrder.get(a.category) : 99;
    const cb = catOrder.has(b.category) ? catOrder.get(b.category) : 99;
    if (ca !== cb) return ca - cb;
    if (a.category !== b.category) return a.category.localeCompare(b.category);
    if (a.isIndex !== b.isIndex) return a.isIndex ? -1 : 1;
    return a.docRel.localeCompare(b.docRel, 'en', { numeric: true });
  });

  // Prev/next within the same language.
  docs.forEach((d, i) => {
    d.prev = docs[i - 1] || null;
    d.next = docs[i + 1] || null;
  });

  return docs;
}
