/** HTML templates for the workbench. All paths are relative so the site works
 *  under any GitHub Pages base path. */
import { SITE, UI, CATEGORIES, CATEGORY_BY_ID, LEVEL_CLASS } from '../../site/config.mjs';

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const ICONS = {
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  atom: '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5z"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>',
  hammer: '<path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>',
  chat: '<path d="M14 9a2 2 0 0 1-2 2H5l-4 4V4c0-1.1.9-2 2-2h9a2 2 0 0 1 2 2Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  sparkle: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-3"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  menu: '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  arrowLeft: '<path d="m15 18-6-6 6-6"/>',
  arrowRight: '<path d="m9 18 6-6-6-6"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
};

export const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${
    ICONS[name] || ''
  }</svg>`;

/** Depth of an output file relative to dist/, as a ../ prefix. */
export function rootPrefix(outPath) {
  const depth = outPath.split('/').length - 1;
  return depth === 0 ? '' : '../'.repeat(depth);
}

/** The other-language twin of an output path (may not exist). */
export function altLangPath(outPath, lang) {
  const other = lang === 'zh' ? 'en' : 'zh';
  const parts = outPath.split('/');
  if (parts[0] === 'zh' || parts[0] === 'en') {
    parts[0] = other;
    return parts.join('/');
  }
  return `${other}/${outPath}`;
}

/**
 * Sidebar navigation: every category with its docs.
 * @param {Array} docs all docs for this language
 * @param {string|null} activeId
 * @param {string} prefix root prefix for links
 */
export function sidebar(docs, activeId, prefix, lang) {
  const t = UI[lang];
  const byCat = new Map();
  for (const d of docs) {
    if (!byCat.has(d.category)) byCat.set(d.category, []);
    byCat.get(d.category).push(d);
  }

  const sections = CATEGORIES.filter((c) => byCat.has(c.id))
    .map((c) => {
      const items = byCat
        .get(c.id)
        .map((d) => {
          const href = prefix + d.outPath;
          const active = d.id === activeId;
          const cls = ['nav-item', active ? 'active' : '', d.isIndex ? 'nav-index' : '']
            .filter(Boolean)
            .join(' ');
          return `<li><a class="${cls}" href="${esc(href)}" data-doc-id="${esc(
            d.id
          )}"><span class="nav-label">${esc(d.title)}</span><span class="nav-state" data-state-for="${esc(
            d.id
          )}"></span></a></li>`;
        })
        .join('\n');

      const open = byCat.get(c.id).some((d) => d.id === activeId) ? ' open' : '';
      const activeCat = CATEGORY_BY_ID[c.id];
      return `<details class="nav-group"${open} data-cat="${esc(c.id)}">
  <summary class="nav-summary">${icon(c.icon, 'nav-icon')}<span>${esc(
        activeCat[lang].name
      )}</span><span class="nav-count">${byCat.get(c.id).length}</span></summary>
  <ul class="nav-list">${items}</ul>
</details>`;
    })
    .join('\n');

  return `<nav class="sidebar-nav" aria-label="${esc(t.contents)}">${sections}</nav>`;
}

/**
 * Full page shell.
 */
export function layout({
  lang,
  outPath,
  title,
  description,
  body,
  docs,
  activeId = null,
  toc = null,
  pageType = 'doc',
  altExists = true,
  extraHead = '',
  assetPrefix,
}) {
  const t = UI[lang];
  const s = SITE[lang];
  const prefix = rootPrefix(outPath);
  const alt = altLangPath(outPath, lang);
  const otherLang = lang === 'zh' ? 'en' : 'zh';
  const fullTitle = title === s.title ? s.title : `${title} · ${s.title}`;

  const navLinks = [
    { href: prefix + `${lang}/index.html`, icon: 'home', label: t.home, key: 'home' },
    { href: prefix + `${lang}/search.html`, icon: 'search', label: t.search, key: 'search' },
    { href: prefix + `${lang}/progress.html`, icon: 'chart', label: t.progress, key: 'progress' },
    { href: prefix + `${lang}/bookmarks.html`, icon: 'bookmark', label: t.bookmarks, key: 'bookmarks' },
  ]
    .map(
      (n) =>
        `<a class="topnav-link${pageType === n.key ? ' active' : ''}" href="${esc(
          n.href
        )}">${icon(n.icon)}<span>${esc(n.label)}</span></a>`
    )
    .join('');

  const tocHtml =
    toc && toc.length
      ? `<aside class="toc" aria-label="${esc(t.onThisPage)}">
  <div class="toc-title">${esc(t.onThisPage)}</div>
  <ul class="toc-list">${toc
    .map(
      (h) =>
        `<li class="toc-l${h.depth}"><a href="#${esc(h.id)}">${esc(h.text)}</a></li>`
    )
    .join('')}</ul>
</aside>`
      : '<aside class="toc toc-empty"></aside>';

  const langSwitch = altExists
    ? `<a class="lang-switch" href="${esc(prefix + alt)}" title="${esc(
        t.langSwitchHint
      )}" hreflang="${otherLang}">${icon('globe')}<span>${esc(t.langSwitch)}</span></a>`
    : `<span class="lang-switch disabled" title="${esc(t.langSwitch)}">${icon('globe')}<span>${esc(
        t.langSwitch
      )}</span></span>`;

  return `<!DOCTYPE html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description || s.description)}">
<link rel="stylesheet" href="${assetPrefix}assets/style.css">
<link rel="icon" href="${assetPrefix}assets/favicon.svg" type="image/svg+xml">
${extraHead}
<script>
  (function(){try{var t=localStorage.getItem('wb-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();
</script>
</head>
<body class="page-${pageType}">
<a class="skip-link" href="#main">${esc(lang === 'zh' ? '跳到正文' : 'Skip to content')}</a>

<header class="topbar">
  <button class="icon-btn menu-btn" type="button" aria-label="Menu" data-action="toggle-sidebar">${icon('menu')}</button>
  <a class="brand" href="${esc(prefix + lang + '/index.html')}">
    <span class="brand-mark">${icon('sparkle')}</span>
    <span class="brand-text">${esc(s.title)}</span>
  </a>
  <form class="topsearch" action="${esc(prefix + lang + '/search.html')}" method="get" role="search">
    ${icon('search')}
    <input type="search" name="q" placeholder="${esc(t.searchPlaceholder)}" aria-label="${esc(
      t.search
    )}" autocomplete="off">
  </form>
  <nav class="topnav">${navLinks}</nav>
  <div class="topbar-actions">
    ${langSwitch}
    <button class="icon-btn" type="button" data-action="toggle-theme" aria-label="${esc(
      t.toggleTheme
    )}">${icon('sun', 'only-light')}${icon('moon', 'only-dark')}</button>
  </div>
</header>

<div class="layout">
  <aside class="sidebar" id="sidebar">
    ${sidebar(docs, activeId, prefix, lang)}
  </aside>
  <div class="sidebar-backdrop" data-action="close-sidebar"></div>

  <main class="content" id="main">
    ${body}
  </main>

  ${tocHtml}
</div>

<script>window.__WB__=${JSON.stringify({ lang, pageType, docId: activeId })};</script>
<script src="${assetPrefix}assets/app.js"></script>
<script src="${assetPrefix}assets/hljs.js"></script>
</body>
</html>
`;
}

/* ------------------------------- badges -------------------------------- */

export function badge(text, cls = '') {
  if (!text) return '';
  return `<span class="badge ${cls}">${esc(text)}</span>`;
}

export function levelBadge(level) {
  return badge(level, LEVEL_CLASS[level] || 'lv-general');
}

/* ------------------------------- doc page ------------------------------ */

export function docPage({ doc, html, toc, t, lang, sourceUrl, altExists }) {
  const fm = doc.frontmatter || {};
  const topics = Array.isArray(fm.topic) ? fm.topic : fm.topic ? [fm.topic] : [];
  const meta = [
    badge(fm.type, 'badge-type'),
    levelBadge(fm.level),
    ...topics.map((x) => badge(x, 'badge-topic')),
  ]
    .filter(Boolean)
    .join('');

  const nav = `<nav class="pager">
  ${
    doc.prev
      ? `<a class="pager-link prev" href="./${esc(
          toHtml(relFrom(doc.docRel, doc.prev.docRel))
        )}">${icon('arrowLeft')}<span><small>${esc(t.prev)}</small><b>${esc(
          doc.prev.title
        )}</b></span></a>`
      : '<span class="pager-spacer"></span>'
  }
  ${
    doc.next
      ? `<a class="pager-link next" href="./${esc(
          toHtml(relFrom(doc.docRel, doc.next.docRel))
        )}"><span><small>${esc(t.next)}</small><b>${esc(
          doc.next.title
        )}</b></span>${icon('arrowRight')}</a>`
      : '<span class="pager-spacer"></span>'
  }
</nav>`;

  return `<article class="doc" data-doc-id="${esc(doc.id)}">
  <div class="doc-head">
    <div class="doc-meta">${meta}</div>
    <h1 class="doc-title">${esc(doc.title)}</h1>
    <div class="doc-actions">
      <span class="doc-stat">${icon('clock')}<span>${doc.minutes} ${esc(t.readTime)}</span></span>
      <button class="btn btn-read" type="button" data-action="toggle-read" data-doc-id="${esc(
        doc.id
      )}">${icon('check')}<span data-read-label>${esc(t.markRead)}</span></button>
      <button class="btn btn-bookmark" type="button" data-action="toggle-bookmark" data-doc-id="${esc(
        doc.id
      )}">${icon('bookmark')}<span data-bookmark-label>${esc(t.bookmark)}</span></button>
      <a class="btn btn-ghost" href="${esc(sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(
        t.source
      )}</a>
    </div>
  </div>
  <div class="doc-body prose">${html}</div>
  ${nav}
</article>`;
}

/** Relative link between two docRel paths (same depth space). */
export function relFrom(fromRel, toRel) {
  const a = fromRel.includes('/') ? fromRel.slice(0, fromRel.lastIndexOf('/')).split('/') : [];
  const b = toRel.split('/');
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return [...Array(a.length - i).fill('..'), ...b.slice(i)].join('/');
}

/** docRel (.md) -> site page (.html). */
export function toHtml(rel) {
  return String(rel).replace(/\.mdx?$/i, '.html');
}

/* ------------------------------ home page ------------------------------ */

export function homePage({ lang, docs, t, stats, prefix }) {
  const s = SITE[lang];
  const byCat = new Map();
  for (const d of docs) {
    if (!byCat.has(d.category)) byCat.set(d.category, []);
    byCat.get(d.category).push(d);
  }

  const cards = CATEGORIES.filter((c) => byCat.has(c.id))
    .map((c) => {
      const list = byCat.get(c.id);
      const first = list[0];
      const totalMin = list.reduce((n, d) => n + d.minutes, 0);
      return `<a class="cat-card" href="${esc(prefix + first.outPath)}" data-cat="${esc(c.id)}">
  <div class="cat-icon">${icon(c.icon)}</div>
  <div class="cat-body">
    <h3>${esc(c[lang].name)}</h3>
    <p>${esc(c[lang].desc)}</p>
    <div class="cat-foot"><span>${list.length} ${esc(t.docs)}</span><span>·</span><span>≈ ${Math.round(
        totalMin / 60
      )} h</span><span class="cat-progress" data-cat-progress="${esc(c.id)}"></span></div>
  </div>
</a>`;
    })
    .join('\n');

  const startDocs = docs
    .filter((d) => d.id.startsWith('00-getting-started'))
    .slice(0, 4)
    .map(
      (d) =>
        `<a class="start-item" href="${esc(prefix + d.outPath)}"><b>${esc(
          d.title
        )}</b><span>${d.minutes} ${esc(t.readTime)}</span></a>`
    )
    .join('\n');

  return `<section class="hero">
  <div class="hero-inner">
    <h1>${esc(s.title)}</h1>
    <p class="hero-sub">${esc(s.subtitle)}</p>
    <div class="hero-stats">
      <div><b>${stats.docs}</b><span>${esc(t.docs)}</span></div>
      <div><b>${stats.words.toLocaleString('en-US')}</b><span>${esc(t.words)}</span></div>
      <div><b>${Math.round(stats.minutes / 60)}</b><span>h</span></div>
    </div>
  </div>
</section>

<section class="section">
  <h2 class="section-title">${icon('rocket')}<span>${esc(t.startHere)}</span></h2>
  <div class="start-grid">${startDocs}</div>
</section>

<section class="section">
  <h2 class="section-title">${icon('layers')}<span>${esc(t.browseByCategory)}</span></h2>
  <div class="cat-grid">${cards}</div>
</section>

<section class="section" data-recent-section hidden>
  <h2 class="section-title">${icon('clock')}<span>${esc(t.recentlyRead)}</span></h2>
  <div class="recent-list" data-recent-list></div>
</section>`;
}

/* ---------------------------- category page ---------------------------- */

export function categoryPage({ lang, cat, docs, t, prefix }) {
  const list = docs
    .map(
      (d) => `<a class="doc-row" href="${esc(prefix + d.outPath)}" data-doc-id="${esc(d.id)}">
  <div class="doc-row-main">
    <b>${esc(d.title)}</b>
    <div class="doc-row-meta">${badge(d.frontmatter?.type, 'badge-type')}${levelBadge(
        d.frontmatter?.level
      )}</div>
  </div>
  <div class="doc-row-side"><span>${d.minutes} ${esc(t.readTime)}</span><span class="nav-state" data-state-for="${esc(
        d.id
      )}"></span></div>
</a>`
    )
    .join('\n');

  return `<section class="cat-page">
  <header class="cat-head">
    <div class="cat-icon lg">${icon(cat.icon)}</div>
    <div>
      <h1>${esc(cat[lang].name)}</h1>
      <p>${esc(cat[lang].desc)}</p>
    </div>
  </header>
  <div class="doc-list">${list}</div>
</section>`;
}

/* ----------------------------- search page ----------------------------- */

export function searchPage({ lang, t, prefix }) {
  return `<section class="search-page">
  <h1>${esc(t.search)}</h1>
  <form class="search-form" id="search-form" role="search">
    ${icon('search')}
    <input type="search" id="search-input" name="q" placeholder="${esc(
      t.searchPlaceholder
    )}" autocomplete="off" autofocus>
  </form>
  <div class="search-status" id="search-status">${esc(t.searchHint)}</div>
  <div class="search-results" id="search-results"></div>
</section>`;
}

/* ---------------------------- progress page ---------------------------- */

export function progressPage({ lang, t, cats, totals }) {
  const rows = cats
    .map(
      (c) => `<div class="prog-row" data-cat="${esc(c.id)}">
  <div class="prog-head"><b>${esc(c.name)}</b><span data-prog-count="${esc(c.id)}">0 / ${
        c.total
      }</span></div>
  <div class="prog-bar"><i data-prog-fill="${esc(c.id)}" style="width:0%"></i></div>
  <a class="prog-link" href="${esc(c.href)}">${esc(t.continueLearning)} →</a>
</div>`
    )
    .join('\n');

  return `<section class="progress-page">
  <h1>${esc(t.progress)}</h1>
  <div class="stat-cards">
    <div class="stat-card"><span>${esc(t.totalRead)}</span><b data-stat="read">0</b></div>
    <div class="stat-card"><span>${esc(t.completed)}</span><b data-stat="pct">0%</b></div>
    <div class="stat-card"><span>${esc(t.streak)}</span><b data-stat="streak">0 ${esc(
      t.days
    )}</b></div>
  </div>
  <div class="prog-list">${rows}</div>
  <button class="btn btn-danger" type="button" data-action="reset-progress">${esc(
    t.resetProgress
  )}</button>
  <p class="muted" data-empty-progress hidden>${esc(t.nothingYet)}</p>
</section>`;
}

/* ---------------------------- bookmarks page --------------------------- */

export function bookmarksPage({ lang, t }) {
  return `<section class="bookmarks-page">
  <h1>${esc(t.bookmarks)}</h1>
  <div class="doc-list" data-bookmark-list></div>
  <p class="muted" data-empty-bookmarks hidden>${esc(t.nothingYet)}</p>
</section>`;
}
