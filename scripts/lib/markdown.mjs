/**
 * Markdown -> HTML rendering with:
 *  - link rewriting (.md -> .html, out-of-tree links -> upstream GitHub)
 *  - heading anchors + TOC extraction
 *  - syntax highlighting via highlight.js
 *  - callout/blockquote styling hooks
 */
import { Marked } from 'marked';
import hljs from 'highlight.js/lib/common';

const LANG_ALIASES = {
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  console: 'bash',
  py: 'python',
  js: 'javascript',
  ts: 'typescript',
  yml: 'yaml',
  md: 'markdown',
  text: 'plaintext',
  txt: 'plaintext',
};

export function slugify(text) {
  return (
    String(text)
      .replace(/<[^>]+>/g, '')
      .trim()
      .toLowerCase()
      .replace(/[`*_~]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'section'
  );
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * @param {object} opts
 * @param {string} opts.docRel      doc path relative to docs root, e.g. "02-tech-stack/10-mcp-protocol.md"
 * @param {Set<string>} opts.known  set of doc rel paths that exist in this language
 * @param {string} opts.upstreamBlob base URL for upstream source links
 */
export function createRenderer({ docRel, known, upstreamBlob }) {
  const toc = [];
  const usedIds = new Map();

  const uniqueId = (base) => {
    const n = usedIds.get(base) || 0;
    usedIds.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };

  const dirOf = (p) => p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '';

  /** Resolve a relative markdown link to a site path, or to upstream if it escapes docs/. */
  function rewriteHref(href) {
    if (!href) return href;
    if (/^(https?:|mailto:|tel:|data:|#)/i.test(href)) return href;

    const [pathPart, hash = ''] = href.split('#');
    if (!pathPart) return href;

    // Only rewrite .md targets; leave assets alone.
    if (!/\.mdx?$/i.test(pathPart)) return href;

    // Resolve against the repository root, with docs/ as the tree we mirror.
    const stack = ['docs', ...(docRel.includes('/') ? docRel.slice(0, docRel.lastIndexOf('/')).split('/') : [])];
    for (const seg of pathPart.split('/')) {
      if (seg === '' || seg === '.') continue;
      if (seg === '..') {
        if (!stack.length) return href; // escapes the repo entirely; leave as-is
        stack.pop();
      } else {
        stack.push(seg);
      }
    }

    const repoPath = stack.join('/');
    const inDocs = repoPath.startsWith('docs/');
    const docRelTarget = repoPath.replace(/^docs\//, '').replace(/\.mdx?$/i, '.md');

    if (inDocs && known.has(docRelTarget)) {
      const html = repoPath.replace(/^docs\//, '').replace(/\.mdx?$/i, '.html');
      return `./${relativeFrom(dirOf(docRel), html)}${hash ? '#' + hash : ''}`;
    }
    // Anything outside the mirrored tree points at the upstream source.
    return `${upstreamBlob}/${repoPath}${hash ? '#' + hash : ''}`;
  }

  function relativeFrom(fromDir, toPath) {
    const a = fromDir ? fromDir.split('/') : [];
    const b = toPath.split('/');
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    const ups = a.length - i;
    return [...Array(ups).fill('..'), ...b.slice(i)].join('/');
  }

  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const plain = inner.replace(/<[^>]+>/g, '');
        const id = uniqueId(slugify(plain));
        if (depth >= 2 && depth <= 3) toc.push({ id, depth, text: plain.trim() });
        return `<h${depth} id="${id}" class="doc-h doc-h${depth}">${inner}<a class="anchor" href="#${id}" aria-label="Permalink">#</a></h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const newHref = rewriteHref(href);
        const t = title ? ` title="${escapeHtml(title)}"` : '';
        const ext = /^https?:/i.test(newHref || '');
        const rel = ext ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${escapeHtml(newHref || '')}"${t}${rel}>${inner}</a>`;
      },
      image({ href, title, text }) {
        const t = title ? ` title="${escapeHtml(title)}"` : '';
        return `<img src="${escapeHtml(href || '')}" alt="${escapeHtml(text || '')}"${t} loading="lazy">`;
      },
      code({ text, lang }) {
        const raw = (lang || '').split(/\s+/)[0].toLowerCase();
        const language = LANG_ALIASES[raw] || raw;
        let body;
        let cls = 'hljs';
        if (language && hljs.getLanguage(language)) {
          try {
            body = hljs.highlight(text, { language, ignoreIllegals: true }).value;
            cls += ` language-${language}`;
          } catch {
            body = escapeHtml(text);
          }
        } else {
          body = escapeHtml(text);
          if (language) cls += ` language-${language}`;
        }
        const label = raw ? `<span class="code-lang">${escapeHtml(raw)}</span>` : '';
        return `<div class="code-block">${label}<button class="copy-btn" type="button" aria-label="Copy code">Copy</button><pre><code class="${cls}">${body}</code></pre></div>\n`;
      },
      table(token) {
        // Rendered by hand so we can wrap in a horizontally scrollable container.
        const cell = (c) => this.parser.parseInline(c.tokens);
        const align = token.align || [];
        const style = (i) => (align[i] ? ` style="text-align:${align[i]}"` : '');

        const head = token.header
          .map((c, i) => `<th${style(i)}>${cell(c)}</th>`)
          .join('');
        const body = token.rows
          .map(
            (row) =>
              '<tr>' + row.map((c, i) => `<td${style(i)}>${cell(c)}</td>`).join('') + '</tr>'
          )
          .join('\n');

        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
    },
  });

  return {
    render(md) {
      const html = marked.parse(md);
      return { html, toc };
    },
  };
}

/** Strip markdown syntax for the search index. */
export function toPlainText(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\|/g, ' ')
    .replace(/[*_~]{1,3}/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
