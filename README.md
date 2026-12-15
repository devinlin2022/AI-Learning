# AI 学习工作台 · AI Learning Workbench

A bilingual (中文 / English) learning workbench for AI Agents and LLMs.

Content is mirrored from the open-source
[AgentGuide](https://github.com/adongwanai/AgentGuide) `docs/` tree — 107 Markdown
files covering Agents, context engineering, RAG, post-training, evaluation,
interview prep, roadmaps and research frontiers — then machine-translated into
English and published as a static site on GitHub Pages.

---

## Features

- **Fully bilingual.** Every page exists in Chinese and English with a one-click
  language toggle. Code blocks, URLs and file paths are never translated.
- **Structured navigation.** Seven categories, collapsible sidebar, breadcrumb
  prev/next, and a per-page table of contents with scroll-spy.
- **Full-text search.** Client-side index with keyword highlighting and snippets.
- **Study progress.** Mark docs as read, track per-category completion, streaks,
  and a "recently read" rail — all stored in `localStorage`, no backend.
- **Bookmarks.** Save docs for later.
- **Light / dark theme**, responsive layout, syntax highlighting, copy-code buttons.

## Project layout

```
scripts/
  sync.mjs          mirror upstream docs/ into content/zh/
  translate.mjs     zh -> en translation (chunked, cached, resumable)
  build.mjs         static site generator -> dist/
  serve.mjs         local preview server
  lib/              markdown renderer, content model, templates
site/
  config.mjs        categories + all UI strings (zh/en)
  static/           stylesheet, client runtime, favicon
content/
  zh/               mirrored upstream Chinese docs
  en/               translated English docs
  .translate-cache.json   chunk-level translation cache
.github/workflows/
  deploy.yml        build + deploy to GitHub Pages
  sync.yml          daily upstream sync + incremental translation
```

## Local usage

```bash
npm install

npm run sync       # pull latest docs from upstream
npm run translate  # translate new/changed chunks (needs an API key)
npm run build      # generate dist/
npm run serve      # preview at http://127.0.0.1:4173
```

### Translation

`scripts/translate.mjs` uses any OpenAI-compatible chat endpoint. Defaults target
[SiliconFlow](https://siliconflow.cn):

| Variable | Default | Purpose |
| :-- | :-- | :-- |
| `SILICONFLOW_API_KEY` | — | **required** for translation |
| `LLM_BASE_URL` | `https://api.siliconflow.cn/v1` | API base |
| `LLM_MODEL` | `Qwen/Qwen2.5-72B-Instruct` | primary model |
| `LLM_FALLBACK` | `deepseek-ai/DeepSeek-V3.2` | used when the primary fails |
| `LLM_CONCURRENCY` | `10` | parallel requests |
| `CHUNK_CHARS` | `3000` | max characters per chunk |
| `TRANSLATE_ONLY` | — | substring filter on the doc path |

The translator is designed to be safe to interrupt and cheap to re-run:

- Markdown is split at safe boundaries — **never inside a fenced code block**.
- Every chunk is cached by content hash, so re-runs only pay for changed text.
- Each result is structurally validated (code-fence, heading and table-row counts)
  before it is accepted; failures retry, fall back to a second model, and
  finally keep the original Chinese so the page still renders.
- Progress is written to the cache every ~20 seconds.

## Automation

**`.github/workflows/deploy.yml`** — builds and publishes to GitHub Pages on every
push to `main` (and on manual dispatch).

**`.github/workflows/sync.yml`** — runs daily at 18:17 UTC. It re-syncs the
upstream `docs/` tree, translates only new or changed chunks, and commits the
result, which in turn triggers a deploy.

Required repository secret:

- `SILICONFLOW_API_KEY` — used by the daily translation job.

Optional:

- `UPSTREAM_TOKEN` — a GitHub token, only needed if the upstream repository
  becomes private or the API rate limit becomes a problem.

If `SILICONFLOW_API_KEY` is absent the sync job logs a warning and keeps the
existing English content, so the site never breaks.

## Content & licensing

All Markdown content under `content/` originates from
[adongwanai/AgentGuide](https://github.com/adongwanai/AgentGuide). Refer to that
repository for the upstream licence and attribution requirements. The English
text is machine-generated and may contain translation errors — the Chinese
original is the authoritative source.
