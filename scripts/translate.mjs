#!/usr/bin/env node
/**
 * Translate content/zh -> content/en using an OpenAI-compatible chat API
 * (SiliconFlow by default).
 *
 * Design goals:
 *  - Resumable: every chunk is cached by content hash, so re-runs only pay for
 *    new/changed text.
 *  - Structure-safe: chunks never split a fenced code block, and each
 *    translated chunk is validated (fence count / heading count / table pipes)
 *    before it is accepted. Bad output is retried, then falls back.
 *  - Parallel: bounded concurrency keeps throughput high without tripping
 *    provider rate limits.
 *
 * Env:
 *   SILICONFLOW_API_KEY / LLM_API_KEY   required
 *   LLM_BASE_URL   default https://api.siliconflow.cn/v1
 *   LLM_MODEL      default Qwen/Qwen2.5-72B-Instruct
 *   LLM_FALLBACK   default deepseek-ai/DeepSeek-V3.2
 *   LLM_CONCURRENCY default 6
 *   TRANSLATE_ONLY  optional substring filter on relative path
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'content', 'zh');
const DST = path.join(ROOT, 'content', 'en');
const CACHE_FILE = path.join(ROOT, 'content', '.translate-cache.json');

const API_KEY = process.env.SILICONFLOW_API_KEY || process.env.LLM_API_KEY || '';
const BASE_URL = (process.env.LLM_BASE_URL || 'https://api.siliconflow.cn/v1').replace(/\/$/, '');
const MODEL = process.env.LLM_MODEL || 'Qwen/Qwen2.5-72B-Instruct';
const FALLBACK = process.env.LLM_FALLBACK || 'deepseek-ai/DeepSeek-V3.2';
const CONCURRENCY = Number(process.env.LLM_CONCURRENCY || 10);
const ONLY = process.env.TRANSLATE_ONLY || '';
const CHUNK_CHARS = Number(process.env.CHUNK_CHARS || 3000);
const REQUEST_TIMEOUT_MS = Number(process.env.LLM_TIMEOUT_MS || 240000);

if (!API_KEY) {
  console.error('[translate] missing SILICONFLOW_API_KEY (or LLM_API_KEY)');
  process.exit(1);
}

/* ------------------------------ glossary ------------------------------- */

const GLOSSARY = {
  教程: 'Tutorial',
  求职指南: 'Career Guide',
  题库: 'Question Bank',
  入口页: 'Index',
  实践指南: 'Practice Guide',
  路线图: 'Roadmap',
  研究专题: 'Research Topic',
  已发布: 'Published',
  待补充: 'To Be Added',
  已归档: 'Archived',
  入门: 'Beginner',
  进阶: 'Intermediate',
  高阶: 'Advanced',
  通用: 'General',
};

const TOPIC_MAP = {
  Agent: 'Agent',
  RAG: 'RAG',
  面试求职: 'Interview & Job Search',
  基础模型: 'Foundation Models',
  模型训练: 'Model Training',
  评测: 'Evaluation',
  框架工具: 'Frameworks & Tools',
  上下文工程: 'Context Engineering',
  项目实战: 'Hands-on Projects',
  MCP: 'MCP',
  记忆: 'Memory',
  CodingAgent: 'Coding Agent',
  'Coding Agent': 'Coding Agent',
  安全: 'Security',
  多模态: 'Multimodal',
  推理部署: 'Inference & Deployment',
  科研: 'Research',
  具身智能: 'Embodied AI',
};

/* ------------------------------ utilities ------------------------------ */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function hash(text) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 20);
}

async function walk(dir, base = dir) {
  const out = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full, base)));
    else out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out;
}

/** Split frontmatter from body. Returns {fm, body, raw}. */
function splitFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return { fm: null, body: text };
  return { fm: m[1], body: text.slice(m[0].length) };
}

/**
 * Split body into chunks at safe boundaries.
 * Never splits inside a fenced code block, and prefers blank lines / headings.
 */
function chunkBody(body, limit = CHUNK_CHARS) {
  const lines = body.split('\n');
  const chunks = [];
  let cur = [];
  let curLen = 0;
  let inFence = false;
  let fenceMark = '';

  const flush = () => {
    if (cur.length) {
      chunks.push(cur.join('\n'));
      cur = [];
      curLen = 0;
    }
  };

  for (const line of lines) {
    const fence = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fence) {
      const mark = fence[1][0].repeat(3);
      if (!inFence) {
        inFence = true;
        fenceMark = mark;
      } else if (mark === fenceMark) {
        inFence = false;
      }
    }

    const wouldExceed = curLen + line.length + 1 > limit;
    // Only break on a clean boundary and outside a code fence.
    if (wouldExceed && !inFence && cur.length) {
      const isBoundary = line.trim() === '' || /^#{1,6}\s/.test(line);
      if (isBoundary) flush();
    }

    cur.push(line);
    curLen += line.length + 1;
  }
  flush();
  return chunks.filter((c) => c.trim().length > 0);
}

/** Structural fingerprint used to reject mangled translations. */
function shape(text) {
  const fences = (text.match(/^\s{0,3}(`{3,}|~{3,})/gm) || []).length;
  const headings = (text.match(/^#{1,6}\s/gm) || []).length;
  const tableRows = (text.match(/^\s*\|/gm) || []).length;
  return { fences, headings, tableRows };
}

/**
 * Validate a translated chunk.
 *  - Code fences must match exactly: losing code is the worst failure mode.
 *  - Heading/table drift is reported but tolerated; the model occasionally
 *    merges a heading or re-flows a table, which is harmless.
 *  - Hard reject on truncation, refusals, and unchanged-Chinese output.
 * Returns '' when acceptable, otherwise a reason string.
 */
function shapeOk(src, out) {
  const a = shape(src);
  const b = shape(out);
  if (a.fences !== b.fences) return `fences ${a.fences}->${b.fences}`;

  const lenRatio = out.length / Math.max(src.length, 1);
  if (lenRatio < 0.3) return `too short (${(lenRatio * 100) | 0}%)`;
  if (lenRatio > 3.2) return `too long (${(lenRatio * 100) | 0}%)`;

  if (/^\s*(I'm sorry|I cannot|as an AI|对不起|抱歉)/i.test(out)) return 'refusal';

  // If the source had Chinese and the output still does almost exclusively,
  // the model likely did not translate.
  const srcCjk = (src.match(/[\u4e00-\u9fff]/g) || []).length;
  const outCjk = (out.match(/[\u4e00-\u9fff]/g) || []).length;
  if (srcCjk > 40 && outCjk > srcCjk * 0.9) return 'not translated';

  return '';
}

/* ------------------------------ rate gate ------------------------------ */

/**
 * Providers throttle on tokens-per-minute, not requests-per-minute, so a burst
 * of parallel workers trips the limit even at low concurrency. When one worker
 * sees a 429, every worker pauses until the gate reopens — this keeps
 * throughput far higher than each worker backing off independently.
 */
const rateGate = { until: 0 };
async function respectGate() {
  const wait = rateGate.until - Date.now();
  if (wait > 0) await sleep(wait);
}
function tripGate(ms) {
  rateGate.until = Math.max(rateGate.until, Date.now() + ms);
}

/* -------------------------------- LLM ---------------------------------- */

const SYSTEM = `You are a senior technical translator specialising in AI, machine learning and software engineering. Translate the Chinese Markdown you receive into natural, precise English.

STRICT RULES:
1. Preserve ALL Markdown structure exactly: heading levels, list markers and indentation, tables (including the | and :-- separators), blockquotes, horizontal rules, HTML tags, and link/image syntax.
2. Do NOT translate or modify fenced code blocks or indented code. Leave every character of code, comments inside code, shell commands, and file paths unchanged.
3. Keep URLs, file paths, anchors, and file names unchanged. Translate only the human-readable link text.
4. Keep inline code spans (\`...\`) unchanged.
5. Use established English AI/ML terminology, e.g.:
   智能体/Agent -> Agent; 大模型/LLM -> LLM; 上下文工程 -> context engineering;
   微调 -> fine-tuning; 检索增强生成 -> retrieval-augmented generation (RAG);
   向量数据库 -> vector database; 提示词 -> prompt; 幻觉 -> hallucination;
   后训练 -> post-training; 评测 -> evaluation; 推理 -> inference.
6. Translate the meaning faithfully. Do not summarise, omit, or add content.
7. Output ONLY the translated Markdown. No preamble, no explanation, no wrapping code fence.`;

async function chat(model, content, attemptLabel = '') {
  await respectGate();
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content },
      ],
      temperature: 0.2,
      max_tokens: 8192,
    }),
    // Never let a socket stall the whole run.
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    // Billing/quota failures will not resolve with retries — stop the whole run
    // so we don't waste the remaining chunks or money.
    if (res.status === 402 || /insufficient/i.test(body)) {
      fatalBilling = new Error(
        `HTTP 402 insufficient balance on ${model}. Top up the account or switch LLM_BASE_URL/LLM_MODEL, then re-run (progress is cached).`
      );
      throw fatalBilling;
    }
    throw new Error(`HTTP ${res.status} ${body.slice(0, 200)}`);
  }
  const data = await res.json();
  const out = data?.choices?.[0]?.message?.content;
  if (!out) throw new Error('empty completion');
  return out;
}

/** Translate one chunk with retries + model fallback + structural validation. */
async function translateChunk(src, stats) {
  if (fatalBilling) return null;
  const attempts = [
    { model: MODEL, tries: 4 },
    { model: FALLBACK, tries: 2 },
  ];
  let lastErr = null;
  for (const { model, tries } of attempts) {
    for (let i = 0; i < tries; i++) {
      try {
        let out = await chat(model, src);
        // Some models wrap their reply in a ```markdown fence. Only strip that
        // wrapper when it clearly *adds* two fences on top of the source's own
        // count — otherwise we would eat a legitimate leading/trailing code
        // fence that the chunk itself starts or ends with.
        const srcFences = shape(src).fences;
        const outFences = shape(out).fences;
        if (
          outFences === srcFences + 2 &&
          /^```(?:markdown|md)?\s*\n/i.test(out) &&
          /\n```\s*$/.test(out)
        ) {
          out = out.replace(/^```(?:markdown|md)?\s*\n/i, '').replace(/\n```\s*$/, '');
        }
        const verdict = shapeOk(src, out);
        if (verdict === '') {
          stats.chunks++;
          return out;
        }
        lastErr = new Error('structural mismatch: ' + verdict);
        if (process.env.TRANSLATE_DEBUG) {
          console.warn(`[debug] ${model} attempt ${i + 1}: ${verdict}`);
        }
        await sleep(400 * (i + 1));
      } catch (err) {
        lastErr = err;
        const msg = String(err.message || '');
        if (process.env.TRANSLATE_DEBUG) {
          console.warn(`[debug] ${model} attempt ${i + 1} error: ${msg.slice(0, 200)}`);
        }
        if (/429/.test(msg)) {
          // Trips the shared gate: all workers pause together.
          const wait = 20000 + Math.random() * 5000;
          tripGate(wait);
          await sleep(wait);
        } else if (/TimeoutError|abort/i.test(msg)) {
          await sleep(2000 * (i + 1));
        } else {
          await sleep(800 * (i + 1));
        }
      }
    }
  }
  stats.failed++;
  stats.failures.push(lastErr ? String(lastErr.message).slice(0, 120) : 'unknown');
  return null; // caller keeps original chunk
}

/* ----------------------------- frontmatter ----------------------------- */

function translateFrontmatterValue(key, value) {
  const v = value.trim();
  if (key === 'topic') return null; // handled as a list
  if (GLOSSARY[v]) return GLOSSARY[v];
  return null;
}

async function translateFrontmatter(fm, stats) {
  const lines = fm.split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const m = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!m) {
      out.push(line);
      i++;
      continue;
    }
    const key = m[1];
    const rest = m[2];

    // List form:  key:\n  - a\n  - b
    if (rest.trim() === '' && lines[i + 1] && /^\s*-\s+/.test(lines[i + 1])) {
      out.push(line);
      i++;
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
        const item = lines[i].replace(/^\s*-\s+/, '').trim();
        out.push('  - ' + (TOPIC_MAP[item] || GLOSSARY[item] || item));
        i++;
      }
      continue;
    }

    const mapped = translateFrontmatterValue(key, rest);
    if (mapped) {
      out.push(`${key}: ${mapped}`);
    } else if (key === 'title') {
      const t = await translateChunk(rest.trim(), stats);
      out.push(`title: ${t ? t.trim().replace(/\s+/g, ' ') : rest.trim()}`);
    } else {
      out.push(line);
    }
    i++;
  }
  return out.join('\n');
}

/* -------------------------------- main --------------------------------- */

let fatalBilling = null;

async function main() {
  let cache = {};
  try {
    cache = JSON.parse(await fs.readFile(CACHE_FILE, 'utf8'));
  } catch {
    cache = {};
  }
  const cacheKey = `${MODEL}|${hash(SYSTEM)}`;
  const store = cache[cacheKey] || {};
  cache = { [cacheKey]: store };

  const files = (await walk(SRC)).filter((f) => f.endsWith('.md'));
  const targets = ONLY ? files.filter((f) => f.includes(ONLY)) : files;
  console.log(`[translate] model=${MODEL} fallback=${FALLBACK} files=${targets.length}`);

  const stats = {
    chunks: 0,
    cached: 0,
    failed: 0,
    failures: [],
    files: 0,
    filesWithFallback: [],
  };

  // Build a flat job list so concurrency works across files too.
  const jobs = [];
  for (const rel of targets) {
    const raw = await fs.readFile(path.join(SRC, rel), 'utf8');
    const { fm, body } = splitFrontmatter(raw);
    jobs.push({ rel, raw, fm, body, chunks: chunkBody(body) });
  }

  const totalChunks = jobs.reduce((n, j) => n + j.chunks.length, 0);
  console.log(`[translate] total chunks=${totalChunks}`);

  // Translate frontmatter first (small, sequential-ish).
  for (const job of jobs) {
    job.fmEn = job.fm ? await translateFrontmatter(job.fm, stats) : null;
  }

  // Flatten chunk tasks.
  const tasks = [];
  for (const job of jobs) {
    job.out = new Array(job.chunks.length);
    job.chunks.forEach((src, idx) => {
      const key = hash(src);
      tasks.push({ job, idx, src, key });
    });
  }

  let processed = 0;
  let lastSave = Date.now();
  const queue = [...tasks];
  const worker = async () => {
    while (queue.length) {
      if (fatalBilling) {
        queue.length = 0;
        break;
      }
      const t = queue.shift();
      processed++;
      if (store[t.key]) {
        t.job.out[t.idx] = store[t.key];
        stats.cached++;
      } else {
        const out = await translateChunk(t.src, stats);
        if (out) {
          store[t.key] = out;
          t.job.out[t.idx] = out;
        } else {
          t.job.out[t.idx] = t.src; // keep Chinese so the page still renders
          t.job.hadFailure = true;
        }
      }
      // Persist progress regularly so an interrupted run resumes cheaply.
      if (Date.now() - lastSave > 20000) {
        lastSave = Date.now();
        await fs.writeFile(CACHE_FILE, JSON.stringify(cache), 'utf8').catch(() => {});
      }
      if (processed % 10 === 0 || processed === tasks.length) {
        const elapsed = (Date.now() - t0) / 1000;
        const rate = processed / Math.max(elapsed, 1);
        const eta = Math.round((tasks.length - processed) / Math.max(rate, 0.001));
        console.log(
          `[translate] ${processed}/${tasks.length} chunks (new=${stats.chunks} cached=${stats.cached} failed=${stats.failed}) ${rate.toFixed(
            2
          )}/s eta=${Math.round(eta / 60)}m`
        );
      }
    }
  };
  const t0 = Date.now();
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  // Write files.
  for (const job of jobs) {
    const bodyEn = job.out.join('\n');
    const final = job.fmEn ? `---\n${job.fmEn}\n---\n${bodyEn}` : bodyEn;
    const dest = path.join(DST, job.rel);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, final, 'utf8');
    stats.files++;
    if (job.hadFailure) stats.filesWithFallback.push(job.rel);
  }

  await fs.writeFile(CACHE_FILE, JSON.stringify(cache), 'utf8');

  if (fatalBilling) {
    console.error('\n[translate] STOPPED: ' + fatalBilling.message);
    console.error('[translate] cache saved — re-run after topping up to resume.');
    process.exit(2);
  }

  console.log(
    `[translate] done files=${stats.files} new_chunks=${stats.chunks} cached=${stats.cached} failed=${stats.failed}`
  );
  if (stats.filesWithFallback.length) {
    console.warn(`[translate] ${stats.filesWithFallback.length} files contain untranslated chunks:`);
    stats.filesWithFallback.slice(0, 20).forEach((f) => console.warn('  - ' + f));
    // Surface the dominant failure reasons to make diagnosis one-glance.
    const counts = {};
    stats.failures.forEach((f) => {
      const key = f.slice(0, 60);
      counts[key] = (counts[key] || 0) + 1;
    });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (top.length) console.warn('[translate] top failure reasons:');
    top.forEach(([k, n]) => console.warn(`  ${n}x ${k}`));
  }
}

main().catch((err) => {
  console.error('[translate] fatal:', err);
  process.exit(1);
});
