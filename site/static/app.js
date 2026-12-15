/* ============================================================
   AI Learning Workbench — client runtime
   Progress, bookmarks, search, theme and navigation state all
   live in localStorage (per browser, no backend required).
   ============================================================ */
(function () {
  'use strict';

  var CTX = window.__WB__ || { lang: 'zh', pageType: 'doc', docId: null };
  var LANG = CTX.lang;

  /* ------------------------------ storage ----------------------------- */

  var K = {
    theme: 'wb-theme',
    read: 'wb-read',
    bookmarks: 'wb-bookmarks',
    recent: 'wb-recent',
    streak: 'wb-streak',
  };

  function getJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* quota or private mode — progress just won't persist */
    }
  }

  var read = getJSON(K.read, {});
  var bookmarks = getJSON(K.bookmarks, []);

  /* ------------------------------ helpers ----------------------------- */

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function today() {
    var d = new Date();
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }

  /** Relative prefix back to the site root, derived from the stylesheet URL. */
  var ROOT = (function () {
    var link = document.querySelector('link[rel="stylesheet"]');
    if (!link) return '';
    return link.getAttribute('href').replace(/assets\/style\.css.*$/, '');
  })();

  /* ------------------------------- theme ------------------------------ */

  function initTheme() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action="toggle-theme"]');
      if (!btn) return;
      var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(K.theme, next);
      } catch (err) {}
    });
  }

  /* ------------------------------ sidebar ----------------------------- */

  function initSidebar() {
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-action="toggle-sidebar"]')) {
        document.body.classList.toggle('sidebar-open');
      } else if (e.target.closest('[data-action="close-sidebar"]')) {
        document.body.classList.remove('sidebar-open');
      } else if (e.target.closest('.sidebar a')) {
        document.body.classList.remove('sidebar-open');
      }
    });

    // Scroll the active item into view.
    var active = $('.nav-item.active');
    if (active && active.scrollIntoView) {
      var sb = $('#sidebar');
      if (sb) {
        var top = active.offsetTop - sb.clientHeight / 2;
        sb.scrollTop = Math.max(0, top);
      }
    }
  }

  /* ------------------------------ progress ---------------------------- */

  function touchStreak() {
    var s = getJSON(K.streak, { last: null, count: 0 });
    var t = today();
    if (s.last === t) return;
    var y = new Date();
    y.setDate(y.getDate() - 1);
    var yStr =
      y.getFullYear() +
      '-' +
      String(y.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(y.getDate()).padStart(2, '0');
    s.count = s.last === yStr ? s.count + 1 : 1;
    s.last = t;
    setJSON(K.streak, s);
  }

  function markRead(id) {
    read[id] = Date.now();
    setJSON(K.read, read);
    touchStreak();
    pushRecent(id);
    refreshStates();
  }

  function markUnread(id) {
    delete read[id];
    setJSON(K.read, read);
    refreshStates();
  }

  function pushRecent(id) {
    var meta = window.__WB_META__ || {};
    var m = meta[id];
    if (!m) return;
    var recent = getJSON(K.recent, []).filter(function (r) {
      return r.id !== id;
    });
    recent.unshift({ id: id, t: m.t, u: m.u, m: m.m, ts: Date.now() });
    setJSON(K.recent, recent.slice(0, 12));
  }

  function refreshStates() {
    $$('[data-state-for]').forEach(function (el) {
      var id = el.getAttribute('data-state-for');
      el.classList.toggle('is-read', !!read[id]);
      el.classList.toggle('is-bookmarked', bookmarks.indexOf(id) !== -1);
    });

    var readBtn = $('[data-action="toggle-read"]');
    if (readBtn && CTX.docId) {
      var isRead = !!read[CTX.docId];
      readBtn.classList.toggle('is-on', isRead);
      var lbl = $('[data-read-label]', readBtn);
      if (lbl) lbl.textContent = isRead ? LANG === 'zh' ? '已读' : 'Read' : LANG === 'zh' ? '标记为已读' : 'Mark as read';
    }

    var bmBtn = $('[data-action="toggle-bookmark"]');
    if (bmBtn && CTX.docId) {
      var isBm = bookmarks.indexOf(CTX.docId) !== -1;
      bmBtn.classList.toggle('is-on', isBm);
      var bl = $('[data-bookmark-label]', bmBtn);
      if (bl) bl.textContent = isBm ? LANG === 'zh' ? '已收藏' : 'Bookmarked' : LANG === 'zh' ? '收藏' : 'Bookmark';
    }
  }

  function initDocActions() {
    document.addEventListener('click', function (e) {
      var r = e.target.closest('[data-action="toggle-read"]');
      if (r) {
        var id = r.getAttribute('data-doc-id') || CTX.docId;
        if (read[id]) markUnread(id);
        else markRead(id);
        return;
      }
      var b = e.target.closest('[data-action="toggle-bookmark"]');
      if (b) {
        var bid = b.getAttribute('data-doc-id') || CTX.docId;
        var i = bookmarks.indexOf(bid);
        if (i === -1) bookmarks.push(bid);
        else bookmarks.splice(i, 1);
        setJSON(K.bookmarks, bookmarks);
        refreshStates();
        if (CTX.pageType === 'bookmarks') renderBookmarks();
      }
    });

    // Opening a doc counts as visiting it for the "recently read" rail.
    if (CTX.pageType === 'doc' && CTX.docId) {
      pushRecent(CTX.docId);
    }
  }

  /* ------------------------------- copy ------------------------------- */

  function initCopy() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.copy-btn');
      if (!btn) return;
      var block = btn.closest('.code-block');
      var code = block && block.querySelector('pre code');
      if (!code) return;
      var text = code.textContent || '';
      var done = function () {
        var prev = btn.textContent;
        btn.textContent = LANG === 'zh' ? '已复制' : 'Copied';
        btn.classList.add('done');
        setTimeout(function () {
          btn.textContent = prev;
          btn.classList.remove('done');
        }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          done();
        } catch (err) {}
        document.body.removeChild(ta);
      }
    });
  }

  /* ------------------------------- TOC -------------------------------- */

  function initTocSpy() {
    var links = $$('.toc-list a');
    if (!links.length) return;
    var map = {};
    var targets = [];
    links.forEach(function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var el = document.getElementById(id);
      if (el) {
        map[id] = a;
        targets.push(el);
      }
    });
    if (!targets.length) return;

    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY + 100;
      var current = targets[0];
      for (var i = 0; i < targets.length; i++) {
        if (targets[i].offsetTop <= y) current = targets[i];
        else break;
      }
      links.forEach(function (a) {
        a.classList.remove('active');
      });
      var active = map[current.id];
      if (active) active.classList.add('active');
    }
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ------------------------------ search ------------------------------ */

  function initSearch() {
    var input = $('#search-input');
    var results = $('#search-results');
    var status = $('#search-status');
    if (!input || !results) return;

    var index = null;
    var loading = false;

    function load(cb) {
      if (index) return cb(index);
      if (loading) return;
      loading = true;
      fetch(ROOT + LANG + '/search-index.json')
        .then(function (r) {
          return r.json();
        })
        .then(function (data) {
          index = data;
          cb(index);
        })
        .catch(function () {
          status.textContent = LANG === 'zh' ? '索引加载失败' : 'Failed to load index';
        });
    }

    function snippet(text, q) {
      var i = text.toLowerCase().indexOf(q.toLowerCase());
      if (i === -1) return escapeHtml(text.slice(0, 180));
      var start = Math.max(0, i - 70);
      var raw = text.slice(start, i + q.length + 110);
      var before = escapeHtml(raw.slice(0, i - start));
      var hit = escapeHtml(raw.slice(i - start, i - start + q.length));
      var after = escapeHtml(raw.slice(i - start + q.length));
      return (start > 0 ? '…' : '') + before + '<mark>' + hit + '</mark>' + after + '…';
    }

    function highlightTitle(title, q) {
      var i = title.toLowerCase().indexOf(q.toLowerCase());
      if (i === -1) return escapeHtml(title);
      return (
        escapeHtml(title.slice(0, i)) +
        '<mark>' +
        escapeHtml(title.slice(i, i + q.length)) +
        '</mark>' +
        escapeHtml(title.slice(i + q.length))
      );
    }

    function run(q) {
      q = q.trim();
      if (!q) {
        results.innerHTML = '';
        status.textContent = LANG === 'zh' ? '输入关键词开始搜索' : 'Type a keyword to search';
        return;
      }
      load(function (idx) {
        var ql = q.toLowerCase();
        var hits = [];
        for (var i = 0; i < idx.length; i++) {
          var d = idx[i];
          var inTitle = d.t.toLowerCase().indexOf(ql) !== -1;
          var inBody = d.x.toLowerCase().indexOf(ql) !== -1;
          if (inTitle || inBody) {
            hits.push({ d: d, score: (inTitle ? 100 : 0) + (inBody ? 10 : 0) });
          }
        }
        hits.sort(function (a, b) {
          return b.score - a.score;
        });
        var top = hits.slice(0, 60);
        status.textContent =
          hits.length + (LANG === 'zh' ? ' 条结果' : ' results');
        results.innerHTML = top
          .map(function (h) {
            var d = h.d;
            return (
              '<a class="result" href="' +
              escapeHtml(ROOT + d.u) +
              '">' +
              '<h4>' +
              highlightTitle(d.t, q) +
              '</h4>' +
              '<p>' +
              snippet(d.x, q) +
              '</p>' +
              '<div class="result-foot"><span>' +
              escapeHtml(d.c) +
              '</span><span>·</span><span>' +
              d.m +
              (LANG === 'zh' ? ' 分钟' : ' min') +
              '</span></div></a>'
            );
          })
          .join('');
      });
    }

    var timer = null;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        run(input.value);
        var u = new URL(location.href);
        u.searchParams.set('q', input.value);
        history.replaceState(null, '', u);
      }, 160);
    });

    var form = $('#search-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        run(input.value);
      });
    }

    var initial = new URLSearchParams(location.search).get('q');
    if (initial) {
      input.value = initial;
      run(initial);
    }
  }

  /* ------------------------------ meta load --------------------------- */

  function loadMeta(cb) {
    if (window.__WB_META__) return cb();
    fetch(ROOT + LANG + '/docs-meta.json')
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        var map = {};
        data.forEach(function (d) {
          map[d.id] = d;
        });
        window.__WB_META__ = map;
        cb();
      })
      .catch(function () {
        window.__WB_META__ = {};
        cb();
      });
  }

  /* ------------------------------ home page --------------------------- */

  function renderHome() {
    var recentSection = $('[data-recent-section]');
    var recentList = $('[data-recent-list]');
    if (!recentList) return;
    var recent = getJSON(K.recent, []);
    if (!recent.length) return;
    recentSection.hidden = false;
    recentList.innerHTML = recent
      .slice(0, 6)
      .map(function (r) {
        return (
          '<a class="recent-item" href="' +
          escapeHtml(ROOT + r.u) +
          '"><b>' +
          escapeHtml(r.t) +
          '</b><span>' +
          (r.m || '') +
          (LANG === 'zh' ? ' 分钟' : ' min') +
          '</span></a>'
        );
      })
      .join('');

    // Per-category completion badges.
    loadMeta(function () {
      $$('[data-cat-progress]').forEach(function (el) {
        var cat = el.getAttribute('data-cat-progress');
        var all = Object.keys(window.__WB_META__).filter(function (id) {
          return window.__WB_META__[id].c === cat;
        });
        var done = all.filter(function (id) {
          return !!read[id];
        }).length;
        if (done) el.textContent = done + '/' + all.length;
      });
    });
  }

  /* ---------------------------- progress page ------------------------- */

  function renderProgress() {
    var root = $('.progress-page');
    if (!root) return;
    loadMeta(function () {
      var meta = window.__WB_META__;
      var ids = Object.keys(meta);
      var total = ids.length;
      var done = ids.filter(function (id) {
        return !!read[id];
      }).length;

      var elRead = $('[data-stat="read"]');
      var elPct = $('[data-stat="pct"]');
      var elStreak = $('[data-stat="streak"]');
      if (elRead) elRead.textContent = done + ' / ' + total;
      if (elPct) elPct.textContent = (total ? Math.round((done / total) * 100) : 0) + '%';
      if (elStreak) {
        var s = getJSON(K.streak, { count: 0 });
        elStreak.textContent = s.count + (LANG === 'zh' ? ' 天' : ' d');
      }

      $$('[data-prog-count]').forEach(function (el) {
        var cat = el.getAttribute('data-prog-count');
        var all = ids.filter(function (id) {
          return meta[id].c === cat;
        });
        var d = all.filter(function (id) {
          return !!read[id];
        }).length;
        el.textContent = d + ' / ' + all.length;
        var fill = $('[data-prog-fill="' + cat + '"]');
        if (fill) fill.style.width = (all.length ? (d / all.length) * 100 : 0) + '%';
      });

      var empty = $('[data-empty-progress]');
      if (empty) empty.hidden = done > 0;
    });

    var reset = $('[data-action="reset-progress"]');
    if (reset) {
      reset.addEventListener('click', function () {
        var msg =
          LANG === 'zh' ? '确定要清空全部学习进度吗？此操作无法撤销。' : 'Clear all study progress? This cannot be undone.';
        if (!window.confirm(msg)) return;
        read = {};
        setJSON(K.read, read);
        setJSON(K.recent, []);
        setJSON(K.streak, { last: null, count: 0 });
        renderProgress();
        refreshStates();
      });
    }
  }

  /* --------------------------- bookmarks page ------------------------- */

  function renderBookmarks() {
    var list = $('[data-bookmark-list]');
    if (!list) return;
    loadMeta(function () {
      var meta = window.__WB_META__;
      var items = bookmarks
        .map(function (id) {
          return meta[id];
        })
        .filter(Boolean);
      var empty = $('[data-empty-bookmarks]');
      if (empty) empty.hidden = items.length > 0;
      list.innerHTML = items
        .map(function (d) {
          return (
            '<a class="doc-row" href="' +
            escapeHtml(ROOT + d.u) +
            '"><div class="doc-row-main"><b>' +
            escapeHtml(d.t) +
            '</b><div class="doc-row-meta"><span class="badge">' +
            escapeHtml(d.c) +
            '</span></div></div><div class="doc-row-side"><span>' +
            d.m +
            (LANG === 'zh' ? ' 分钟' : ' min') +
            '</span></div></a>'
          );
        })
        .join('');
    });
  }

  /* -------------------------------- init ------------------------------ */

  function init() {
    initTheme();
    initSidebar();
    initDocActions();
    initCopy();
    initTocSpy();
    refreshStates();
    if (CTX.pageType === 'search') initSearch();
    if (CTX.pageType === 'home') renderHome();
    if (CTX.pageType === 'progress') renderProgress();
    if (CTX.pageType === 'bookmarks') renderBookmarks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
