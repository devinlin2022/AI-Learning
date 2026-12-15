// Bundled by esbuild into dist/assets/hljs.js.
// Code blocks are already highlighted at build time; this file only provides
// runtime helpers (copy button) and re-highlights any dynamically added code.
import hljs from 'highlight.js/lib/common';

window.hljs = hljs;

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('pre code:not(.hljs)').forEach((el) => {
    try {
      hljs.highlightElement(el);
    } catch {
      /* ignore */
    }
  });
});
