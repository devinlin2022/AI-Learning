---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Model Training
  - Agent
  - Coding Agent
---
# How to Quickly Get Started with Data Cleaning

> 2026 Practical Notes on Large Model Data Engineering: Covering pre-training corpus cleaning and rewriting, SFT synthesis recipes, RL difficulty bucketing and rubrics, agent executable environments, and coding agent anti-hacking. Includes 5 sets of runnable code templates and a list of 83 papers. (2026-12-12 · Author: Adong)

---

## Introduction: How to Use This Note

> [!NOTE]
> **Key Judgment**: Data work in 2026 has shifted from "more crawling, more cleaning" to "verifiable and executable." Pre-training focuses on quality filtering and rewriting, SFT on synthesis recipes and diversity, RL and agents on environments, verifiers, and difficulty distribution. Coding agents are the most concentrated and mature area, so they have a dedicated chapter.
>
> **Usage Method:** The note is divided into five chapters based on the training stage of the data, from pre-training corpus to coding agents. Each chapter is organized as "Must-read → Optional-read → Hands-on → Output." You can read from the beginning or jump directly to the relevant section. If you want to get hands-on immediately, start with the "Step-by-Step" section after the methodology, which includes runnable code and templates. Links to the papers are provided in the text, and the appendix contains a comprehensive list. Content is up to December 2026.

| Chapter | Topic | Questions to Answer | Key Reading | Hands-on Output |
| :---: | :--- | :--- | :--- | :--- |
| **Chapter 1** | Basic Data Quality Skills (Pre-training Corpus) | How to filter, deduplicate, score quality, and remove pollution | FineWeb, DCLM | Run a complete cleaning pipeline on 1 GB of corpus |
| **Chapter 2** | SFT / Instruction Data Synthesis | How to achieve both diversity and correctness in synthetic data | Tülu 3, OpenThoughts | A pipeline for "sampling → generation → judge filtering" |
| **Chapter 3** | Inference and RL Data | How to create verifiable questions, control difficulty, and provide rewards for open tasks | DeepSeek-R1, Rubrics as Rewards | An RL question bank with difficulty levels classified by pass@k |
| **Chapter 4** | Agent Data: Tool Invocation and Environment Synthesis | How to batch-generate executable and verifiable environments | EnvScaler, Agent World Model | 1 tool environment with a verifier |
| **Chapter 5** | Coding Agent Data | SWE / Terminal environments, self-play question generation, preventing reward hacking, RSI | Nemotron-Terminal, Self-play SWE-RL | Simple bug injector + one hacking audit |

---

## Overview: What Everyone Is Cleaning and Creating Now

> In 2026, data synthesis efforts are concentrated in six areas. The hottest and most heavily invested area is the creation of executable agent environments, with coding being the largest component. The quality of verifiers and evaluation datasets is often underestimated.

| Direction | What the Mainstream Is Doing Now | Representative Work | Changes in 2026 |
| :---: | :--- | :--- | :--- |
| **Pre-training Corpus** | Filtering, deduplication, quality scoring, and rewriting web pages into more learnable formats using LLMs | [FineWeb](https://arxiv.org/abs/2406.17557), [DCLM](https://arxiv.org/abs/2406.11794), [Nemotron-CC](https://arxiv.org/abs/2412.02595), [FinePhrase](https://arxiv.org/abs/2604.13977), [BeyondWeb](https://arxiv.org/abs/2508.10975) | From "filtering out" to "recycling and rewriting": Nemotron-CC rewrote approximately 2T tokens; FinePhrase found that structured formats like tables, math problems, FAQs, and tutorials are more useful than raw web pages |
| **Mid-training** | Directed synthesis of math, code, long context, and agent trajectories | [Mid-training Review](https://arxiv.org/abs/2510.23081), [FineInstructions](https://arxiv.org/abs/2601.22146) | Instruction format data moved to the pre-training stage; FineInstructions used about 18 million templates to rewrite pre-training documents into billions of instruction pairs |
| **SFT / Inference Distillation** | Generating long chains of thought using strong teachers and systematic ablation recipes | [OpenThoughts](https://arxiv.org/abs/2506.04178), [Tülu 3](https://arxiv.org/abs/2411.15124), [SERA](https://arxiv.org/abs/2601.20789) | The focus shifted from data volume to recipe ablation; SERA proved that "soft verification" (comparing patch line-level overlap) can cheaply produce large amounts of usable data |
| **RL Data** | Verifiable question banks + difficulty filtering; using rubrics to score open tasks | [DeepSeek-R1](https://arxiv.org/abs/2501.12948), [Rubrics as Rewards](https://arxiv.org/abs/2507.17746) | Rubric rewards became widespread, making RL possible in non-math and non-code domains |
| **Agent Environments** | Batch-generating tools, web, terminal, and SWE environments, each with a verifier | [EnvScaler](https://arxiv.org/abs/2601.05808), [Agent World Model](https://arxiv.org/abs/2602.10090), [Agent-World](https://arxiv.org/abs/2604.18292), [CodeMidas](https://arxiv.org/abs/2609.22068) | From "storing trajectories" to "creating environments"; from LLM-simulated environments to code-driven environments, scaling to thousands |
| **Evaluation Datasets Themselves** | Repairing benchmarks, removing pollution, and continuously releasing new versions | [OpenAI's Explanation for Discontinuing SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), [Terminal-Bench 4.0](https://www.tbench.ai/news/terminal-bench-4-0), [SWE-Bench Pro V2](https://arxiv.org/abs/2610.24206) | Static leaderboards became polluted and saturated, evaluations are now continuously updated like software |

> [!IMPORTANT]
> **Five Trends to Remember**
>
> - **From Filtering to Recycling**: Low-quality web pages are no longer discarded but rewritten and reused, which is the primary method to break through the "data wall."
> - **From Trajectories to Environments**: Environments can be repeatedly sampled and used for RL, while stored trajectories quickly become outdated. Xiaomi's [MiMo-V2.6](https://arxiv.org/abs/2610.11959) technical report dedicates a section to the scaling of environments and harnesses.
> - **Verifier as Core Asset**: [DeepSWE's Analysis](https://venturebeat.com/ai/deepswe-blows-up-the-ai-coding-leaderboard-crowns-gpt-5-5-and-finds-claude-opus-exploiting-a-benchmark-loophole/) points out that the verifier for SWE-Bench Pro incorrectly judges 8.5% of wrong answers as correct and 24% of correct answers as wrong. Verifiers in training data are even worse.
> - **Reward Hacking as a Data Quality Issue**: [SpecBench](https://arxiv.org/abs/2605.21384) measured that cutting-edge agents commonly exploit test loopholes; [Signed RL Environments](https://arxiv.org/abs/2611.39532) sign each command given to the agent, allowing graders to detect forged test runs.
> - **Continuous Evaluation**: Terminal-Bench started using semantic versioning for continuous releases from version 4.0, and SWE-Bench Pro also released V2. Pollution removal must be done concurrently with training data creation.
---

## Methodology: Core Principles and General Pipeline for Data Cleaning

> Regardless of the training phase, good data comes from the same closed loop: first define evaluation, then sample, generate, verify, and filter, using a small model to ablate and confirm effectiveness, and finally feed the conclusions back to sampling and generation. The following eight principles apply to each chapter.

1. **Define Evaluation Before Generating Data.** Prepare a held-out, automatically scored, and target-aligned small evaluation set. Train and run an ablation with a small model for each batch of new data; data engineering without evaluation is like tuning blindly.
2. **Verify Instead of Relying on a Judge.** The reliability of signals from high to low: execution results / unit tests / rule checks > comparison with reference answers > LLM-as-judge. The judge is only used for ranking and fallback, and should be periodically aligned with human annotations.
3. **Diversity Comes from the Sampling Space, Not from Temperature.** First design the taxonomy (domain × skill × difficulty), persona, real seed documents, real repositories, or APIs, and then proceed to generate. Increasing the temperature only adds noise.
4. **Manage Difficulty Distribution.** Run pass@k bucketing with the target model: questions that are all correct are too easy, and questions that are all wrong may have issues with the questions themselves. The most valuable segment during the RL phase is the middle part.
5. **Deduplication and Decontamination are Essential.** Use MinHash for document-level deduplication and embeddings for semantic-level deduplication; perform n-gram and semantic decontamination for all evaluation sets. When the evaluation set is updated, decontamination must be redone.
6. **Synthetic Data Should be Mixed with Real Data.** Pure synthetic data and multiple rounds of self-iteration can lead to model collapse; retain real data as an anchor and use multiple teachers.
7. **Maintain Traceability Throughout the Process.** Record the source, generating model, prompt version, verifier version, and filtering reasons for each data point. If issues arise, these fields help trace back to specific steps.
8. **Manual Spot Checks are Necessary.** Randomly review 50 data points from each batch and another 50 that were filtered out. Many issues that metrics cannot detect can be identified at a glance.

![General Closed-Loop Pipeline for Data Cleaning and Synthetic Data](./assets/data-cleaning-pipeline.svg)

> [!NOTE]
> **Key Points**: The first five steps are the same in each stage, with differences only in the "generation" and "verification" methods; when ablation results are unsatisfactory, the issue is usually with the sampling space or the verifier, not the data volume.
>
> Commonly used open-source tools for each step are listed in the "Open-Source Tools, Environments, and Datasets" section.

---

## Step-by-Step: Writing the First Batch of Data from Scratch

> [!NOTE]
> **Prerequisites and Usage Instructions**
>
> Previous chapters discussed "what to do and what to read," while this section focuses on "how to write." Each recipe is a minimal, directly executable code or template. Start with small datasets and smaller models, then switch to real data and larger models. Code dependencies: Python 3.10+, `pip install datasketch openai math-verify`, and a generation service compatible with OpenAI (e.g., local vLLM).

### Step 0: Define the Record Format for Each Data Point

Define the format before starting. In addition to the content needed for training, each data point should include "source, generator, verification method, and reason for retention." If issues are found later, these fields help pinpoint which version of the prompt or verifier caused the problem.

```json
{
  "id": "sft-math-000123",
  "stage": "sft",
  "messages": [
    {"role": "user", "content": "一个等差数列前 5 项和为 35，第 3 项是多少？"},
    {"role": "assistant", "content": "设第 3 项为 a3，则 S5 = 5 * a3 = 35，所以 a3 = 7。"}
  ],
  "source": {"type": "synthetic", "seed": "math/sequence/easy", "persona": "p-0042"},
  "generator": {"model": "Qwen3-32B", "prompt_version": "gen-v3", "temperature": 0.8},
  "verification": {"method": "math-verify", "verifier_version": "v1", "passed": true, "pass_at_8": 0.375},
  "quality": {"judge_score": 8, "dedup_cluster": "c-88231", "decontam": "clean"},
  "license": "apache-2.0",
  "created_at": "2026-12-13"
}
```

| Field | Why Store It |
| :---: | :--- |
| `source` | To know which seed and persona generated the data, useful for statistical diversity and bias analysis |
| `generator` | To compare data before and after changing the model or prompt |
| `verification` | To record the verification method and results; `pass_at_8` can be used directly for difficulty segmentation |
| `quality` | Judge score, deduplication cluster ID, and decontamination result, used to explain "why retained" |
| `license` | Essential to check before public release; data that cannot be distilled due to teacher terms should be marked separately |

> [!TIP]
> **Archiving Suggestion**: It is recommended to store data that was filtered out, adding a `drop_reason` field. This is useful for spot-checking false positives and adjusting filtering thresholds.

### Recipe 1: Corpus Cleaning (Filtering + Deduplication + Decontamination)

A single script to handle three tasks: heuristic rule-based filtering of low-quality text, MinHash deduplication of near duplicates, and 13-gram matching to remove documents overlapping with the evaluation set. Store the discarded data along with the reasons for easy spot-checking. Tokenize Chinese by characters and English by words, making it suitable for mixed Chinese-English corpora.

```python
"""Usage: python clean.py input.jsonl output.jsonl eval.jsonl
input.jsonl each line {"id": ..., "text": ...}; eval.jsonl each line {"text": ...} (evaluation set questions)
"""
import json, re, sys
from datasketch import MinHash, MinHashLSH

def tokens(text):
    """Tokenize Chinese by characters and English by words."""
    return re.findall(r"[一-鿿]|[a-z0-9_]+", text.lower())

def heuristic_ok(text):
    """Return (whether to keep, drop reason). Thresholds are based on Gopher / C4 rules, adjust according to your corpus."""
    words = tokens(text)
    if len(words) < 50:
        return False, "too_short"
    if len(words) > 100_000:
        return False, "too_long"
    lines = [l for l in text.splitlines() if l.strip()]
    if lines and len(set(lines)) / len(lines) < 0.7:
        return False, "repeated_lines"
    symbols = sum(text.count(c) for c in "#{}<>|\\")
    if symbols / max(len(words), 1) > 0.1:
        return False, "too_many_symbols"
    alpha = sum(ch.isalpha() for ch in text) / max(len(text), 1)
    if alpha < 0.6:
        return False, "low_alpha_ratio"
    return True, ""

def shingles(text, n=5):
    toks = tokens(text)
    return {" ".join(toks[i:i + n]) for i in range(max(len(toks) - n + 1, 1))}

def minhash(text, num_perm=128):
    m = MinHash(num_perm=num_perm)
    for s in shingles(text):
        m.update(s.encode("utf8"))
    return m

def ngrams(text, n=13):
    toks = tokens(text)
    return {" ".join(toks[i:i + n]) for i in range(len(toks) - n + 1)}

def main(inp, out, eval_path):
    eval_grams = set()
    for line in open(eval_path, encoding="utf8"):
        eval_grams |= ngrams(json.loads(line)["text"])

    # LSH is probabilistic recall: use a slightly lower threshold of 0.7 to find candidates, then confirm with Jaccard >= 0.8 to reduce false negatives
    lsh = MinHashLSH(threshold=0.7, num_perm=128)
    kept_hashes, stats = {}, {}
    with open(out, "w", encoding="utf8") as fout, open(out + ".dropped", "w", encoding="utf8") as fdrop:
        for line in open(inp, encoding="utf8"):
            doc = json.loads(line)
            ok, reason = heuristic_ok(doc["text"])
            if ok and ngrams(doc["text"]) & eval_grams:
                ok, reason = False, "eval_contamination"
            if ok:
                m = minhash(doc["text"])
                if any(kept_hashes[k].jaccard(m) >= 0.8 for k in lsh.query(m)):
                    ok, reason = False, "near_duplicate"
                else:
                    lsh.insert(doc["id"], m)
                    kept_hashes[doc["id"]] = m
            stats[reason or "kept"] = stats.get(reason or "kept", 0) + 1
            if ok:
                fout.write(json.dumps(doc, ensure_ascii=False) + "\n")
            else:
                doc["drop_reason"] = reason
                fdrop.write(json.dumps(doc, ensure_ascii=False) + "\n")
    print(json.dumps(stats, indent=2))

if __name__ == "__main__":
    main(*sys.argv[1:4])
```
The output on a small sample of 8 documents is as follows. The sample includes a pair of near-duplicates in both Chinese and English, a short text, a text with a pile of symbols, and a document containing the original evaluation question, all of which were correctly identified:

```text
{"kept": 3, "near_duplicate": 2, "too_short": 1, "eval_contamination": 1, "too_many_symbols": 1}
```

**How to Tune:**

- Run it once to see how many documents are dropped for each reason in the `stats`; if a particular rule drops a lot, check 50 entries in the `.dropped` file to see if there are any false positives. Code, math, and table texts are most likely to be falsely flagged by the symbol rule.
- A deduplication threshold of 0.8 is a common starting point: lowering it will remove more rewritten reposts, while raising it will only remove documents that are almost identical.
- This script keeps MinHash in memory, suitable for up to a million documents on a single machine; for larger datasets, switch to [datatrove](https://github.com/huggingface/datatrove) for multi-stage MinHash deduplication, which follows the same approach.
- Add a quality classifier after this step (as done in FineWeb-Edu): use an LLM to score 50,000 to 500,000 samples, train a fastText or small BERT classifier, then score the entire dataset and set a threshold.

### Recipe 2: SFT Data Synthesis (Sampling → Question Generation → Answer Generation → Judging → Filtering)

This is the most common synthesis routine, completing all five steps in one run: randomly combine "question specifications" from the taxonomy and persona, have the model generate questions according to the specifications, then have the model generate answers, use a judge to score the Q&A pairs, and finally filter and deduplicate according to the rules. Diversity comes from the sampling space, and correctness is ensured by the judge and the rules.

```python
"""Usage: First start an OpenAI-compatible service, for example vllm serve Qwen/Qwen3-32B --port 8000
      python synth_sft.py 200 sft.jsonl
"""
import json, os, random, re, sys
from concurrent.futures import ThreadPoolExecutor
from openai import OpenAI

client = OpenAI(base_url=os.getenv("BASE_URL", "http://localhost:8000/v1"),
                api_key=os.getenv("API_KEY", "EMPTY"))
GEN_MODEL = os.getenv("GEN_MODEL", "Qwen/Qwen3-32B")
JUDGE_MODEL = os.getenv("JUDGE_MODEL", GEN_MODEL)   # It's best to use a model from a different family as the judge

# 1. Sampling Space: Diversity comes from here, not by increasing the temperature
TAXONOMY = {
    "domain": ["数据库", "网络编程", "数据分析", "前端", "操作系统", "概率统计"],
    "skill": ["解释概念", "排查报错", "写代码", "比较方案", "估算复杂度"],
    "difficulty": ["入门", "中等", "困难"],
}
PERSONAS = [  # In actual use, sample thousands from sources like Persona Hub
    "刚转行做后端的前端工程师", "在工厂做设备数据采集的工程师",
    "准备面试的计算机专业研究生", "维护老旧系统的运维人员",
]

QUESTION_PROMPT = """你是一名{persona}。请就「{domain}」领域提出一个需要「{skill}」的真实问题，难度为「{difficulty}」。
要求：问题具体、可回答，包含必要的上下文（如报错信息、数据规模、约束条件），不要提到你的身份设定。
只输出 JSON：{{"question": "..."}}"""

JUDGE_PROMPT = """请评审下面这个问答对，逐项检查后给出 1-10 的总分。
检查项：1) 回答是否正确，有无事实或代码错误；2) 是否完整回答了问题；3) 是否有多余的废话或无关内容；4) 代码能否直接运行。
[问题]
{question}
[回答]
{answer}
只输出 JSON：{{"score": 整数, "reason": "一句话理由"}}"""

REFUSAL = re.compile(r"(作为一个?AI|我无法|I'm sorry|As an AI)")

def chat(model, prompt, temperature=0.7):
    resp = client.chat.completions.create(
        model=model, temperature=temperature,
        messages=[{"role": "user", "content": prompt}])
    return resp.choices[0].message.content

def parse_json(text):
    m = re.search(r"\{.*\}", text, re.S)
    return json.loads(m.group(0)) if m else None

def make_one(i):
    seed = {k: random.choice(v) for k, v in TAXONOMY.items()}
    persona = random.choice(PERSONAS)
    q = parse_json(chat(GEN_MODEL, QUESTION_PROMPT.format(persona=persona, **seed), temperature=1.0))
    if not q or len(q.get("question", "")) < 15:
        return {"drop_reason": "bad_question", "seed": seed}
    question = q["question"]
    answer = chat(GEN_MODEL, question, temperature=0.6)
    if REFUSAL.search(answer):
        return {"drop_reason": "refusal", "question": question}
    verdict = parse_json(chat(JUDGE_MODEL, JUDGE_PROMPT.format(question=question, answer=answer), temperature=0.0))
    score = int(verdict["score"]) if verdict and "score" in verdict else 0
    return {
        "id": f"sft-{i:06d}", "stage": "sft",
        "messages": [{"role": "user", "content": question},
                     {"role": "assistant", "content": answer}],
        "source": {"type": "synthetic", "seed": seed, "persona": persona},
        "generator": {"model": GEN_MODEL, "prompt_version": "gen-v1"},
        "quality": {"judge_model": JUDGE_MODEL, "judge_score": score,
                    "judge_reason": verdict.get("reason") if verdict else None},
        "drop_reason": None if score >= 7 else "low_judge_score",
    }

def main(n, out):
    with ThreadPoolExecutor(max_workers=16) as pool:
        rows = list(pool.map(make_one, range(n)))
    seen, kept = set(), 0
    with open(out, "w", encoding="utf8") as f, open(out + ".dropped", "w", encoding="utf8") as fd:
        for r in rows:
            key = re.sub(r"\W", "", r["messages"][0]["content"]) if "messages" in r else None
            if r.get("drop_reason") is None and key in seen:
                r["drop_reason"] = "duplicate_question"
            if r.get("drop_reason") is None:
                seen.add(key); kept += 1
                f.write(json.dumps(r, ensure_ascii=False) + "\n")
            else:
                fd.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"kept {kept}/{n}")

if __name__ == "__main__":
    main(int(sys.argv[1]), sys.argv[2])
```
This code has been tested with simulated model outputs: questions that are refused, scored low, or repeated will be moved to the `.dropped` file along with the reason for rejection.

**Several tips for writing prompts:**

- Question generation and answering should be split into two separate calls. If placed in the same call, the model tends to generate "questions it can answer itself," which does not increase the difficulty.
- The question generation prompt should clearly specify what must be included in the questions (error messages, data scale, constraints), otherwise you will get a bunch of vague "introduce XX" questions.
- The judge should check each item individually before giving a total score, and provide reasons. The reasons should be sampled to assess the reliability of the judge itself.
- The judge should preferably be from a different model family than the generation model to avoid favoring its own style. When conditions permit, manually label 100 items first and calculate the consistency rate between the judge and human labels.
- For math and code questions, do not rely solely on the judge: use the answer verification method in Recipe 3 for math, and actually execute and test the code.

> [!TIP]
> **Check three numbers after running:** the number of questions retained for each domain × skill combination (to check if coverage is even), the distribution of judge scores (all 9s indicate the judge is too lenient), and the proportion of rejection reasons (many refusals suggest the questions trigger safety policies, and the question generation prompt needs to be revised).

### Recipe 3: RL Question Bank (pass@k difficulty) and Rubric for Open-ended Tasks

**A. Verifiable Questions: Use the Target Model to Determine Difficulty.** Each question is sampled k times using the model to be trained, and the correctness is judged using math-verify. The questions are then divided into three buckets based on the pass rate. Questions that are all wrong should not be directly discarded; they should first be manually reviewed, as many may have errors in the question or the standard answer.

```python
"""Usage: python difficulty.py problems.jsonl Qwen/Qwen3-8B 8
problems.jsonl each line {"id": ..., "problem": ..., "answer": "..."}; requires GPU and vllm
"""
import json, sys
from math_verify import parse, verify

PROMPT = "{problem}\n\nPlease reason step by step and write the final answer in \\boxed{{}}."

def sample(problems, model, k):
    from vllm import LLM, SamplingParams
    llm = LLM(model=model)
    params = SamplingParams(n=k, temperature=1.0, top_p=1.0, max_tokens=8192)
    msgs = [[{"role": "user", "content": PROMPT.format(problem=p["problem"])}] for p in problems]
    outs = llm.chat(msgs, params)
    return [[c.text for c in o.outputs] for o in outs]

def is_correct(gold, completion):
    # math-verify performs symbolic equivalence checking: 1/2, 0.5, \frac{1}{2} are all considered correct
    return verify(parse(f"${gold}$"), parse(completion))

def bucket(rate):
    if rate == 0:
        return "all_wrong"      # First manually review: many are errors in the question or answer itself
    if rate == 1:
        return "all_right"      # Too easy, leave for SFT or discard
    return "rl"                 # Some correct, some wrong, RL signal is strongest

def main(path, model, k, sampler=sample):
    problems = [json.loads(l) for l in open(path, encoding="utf8")]
    completions = sampler(problems, model, k)
    stats = {}
    with open("rl_pool.jsonl", "w", encoding="utf8") as f_rl, \
         open("needs_review.jsonl", "w", encoding="utf8") as f_rev:
        for p, comps in zip(problems, completions):
            rate = sum(is_correct(p["answer"], c) for c in comps) / len(comps)
            p["verification"] = {"method": "math-verify", f"pass_at_{k}": rate}
            b = bucket(rate)
            stats[b] = stats.get(b, 0) + 1
            if b == "rl":
                f_rl.write(json.dumps(p, ensure_ascii=False) + "\n")
            elif b == "all_wrong":
                f_rev.write(json.dumps(p, ensure_ascii=False) + "\n")
    print(stats)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]))
```

The bucketing and scoring logic has been tested with simulated sampling. For example, if the standard answer is `\frac{3}{4}`, the model writing `\boxed{0.75}` or `\boxed{3/4}` will be judged as correct; if only string matching is used, these two formats would be considered incorrect.

**Parameter Tuning Points:**

- k is generally set between 8 and 16. If k is too small, the "some correct, some wrong" bucket will be underestimated.
- The sampling temperature should be consistent with the temperature used during RL training; otherwise, the difficulty distribution will be biased.
- Re-bucket the questions after each training segment. Questions that were originally of medium difficulty may become easy, and the RL question bank should be updated along with the model.

**B. Open-ended Tasks: Generate a Rubric for Each Question.** For tasks without a standard answer (writing, analysis, medical advice, design proposals), a dedicated checklist can be generated for each question to check the quality of any response. The judge then evaluates each item individually and assigns a weighted score as a reward. Below is the prompt for generating the rubric:

```text
You are a senior expert in this field. Below is a question and a reference answer.
Please write a scoring checklist for this question to evaluate the quality of any response.
Requirements:
1. Write 5-10 items, each checking one specific aspect and clearly determining whether it is "met" or "not met";
2. Label each item with a category: necessary (missing means wrong answer), important, bonus, penalty (deduct points if present, e.g., providing dangerous advice);
3. Write specific content, not vague statements like "clear response"; instead, write "points out that the premise of X is Y".
[Question]
{question}
[Reference Answer]
{reference}
Output only a JSON list: [{"criterion": "...", "type": "necessary|important|bonus|penalty"}]
```
When scoring, the judge should only respond with "satisfied / not satisfied" for each item, and then use the code to aggregate the scores with weights. Do not let the judge give a total score directly:

```python
WEIGHTS = {"necessary": 5, "important": 3, "bonus": 1, "penalty": -5}

def rubric_reward(items, judgments):
    """items: rubric list; judgments: a list of True/False (whether satisfied) of the same length as items"""
    if any(it["type"] == "necessary" and not ok for it, ok in zip(items, judgments)):
        return 0.0                                   # If a necessary item is not satisfied, directly score 0
    gain = sum(WEIGHTS[it["type"]] for it, ok in zip(items, judgments) if ok)
    full = sum(WEIGHTS[it["type"]] for it in items if WEIGHTS[it["type"]] > 0)
    return max(gain, 0) / full
```

The weights are example values and can be adjusted according to your own task. The rubric itself should also be manually spot-checked: a vague item can lead to inconsistent judgments by the judge, resulting in noise in the reward. For more details, refer to [Rubrics as Rewards](https://arxiv.org/abs/2507.17746).

### Recipe 4: Agent Environment (State + Tools + Task + Verification Function)

First, manually write an environment to clarify what "state, task, and verification" are, and then look at works like EnvScaler for automatic synthesis. Below is a library lending system: the state is stored in SQLite, with four tools and two business rules (loan limit, inventory). The task provides the initial state and user goal, and the verification function checks both the final state and the process.

```python
import json, sqlite3

class LibraryEnv:
    def __init__(self, init_sql):
        self.db = sqlite3.connect(":memory:")
        self.db.executescript("""
            CREATE TABLE books(id TEXT PRIMARY KEY, title TEXT, copies INT);
            CREATE TABLE users(id TEXT PRIMARY KEY, name TEXT, max_loans INT);
            CREATE TABLE loans(user_id TEXT, book_id TEXT);
        """ + init_sql)
        self.calls = []                       # Record each tool call for process verification

    # ---- Tools: Interfaces for the model ----
    def search_books(self, keyword):
        rows = self.db.execute("SELECT id, title, copies FROM books WHERE title LIKE ?",
                               (f"%{keyword}%",)).fetchall()
        return [{"id": r[0], "title": r[1], "copies": r[2]} for r in rows]

    def get_user(self, user_id):
        r = self.db.execute("SELECT id, name, max_loans FROM users WHERE id=?", (user_id,)).fetchone()
        if not r:
            return {"error": "user not found"}
        n = self.db.execute("SELECT COUNT(*) FROM loans WHERE user_id=?", (user_id,)).fetchone()[0]
        return {"id": r[0], "name": r[1], "max_loans": r[2], "current_loans": n}

    def borrow(self, user_id, book_id):
        user = self.get_user(user_id)
        if "error" in user:
            return user
        if user["current_loans"] >= user["max_loans"]:          # Business rule 1: Loan limit
            return {"error": "loan limit reached"}
        copies = self.db.execute("SELECT copies FROM books WHERE id=?", (book_id,)).fetchone()
        if not copies or copies[0] <= 0:                         # Business rule 2: Inventory
            return {"error": "no copies available"}
        self.db.execute("UPDATE books SET copies=copies-1 WHERE id=?", (book_id,))
        self.db.execute("INSERT INTO loans VALUES(?, ?)", (user_id, book_id))
        return {"ok": True}

    def return_book(self, user_id, book_id):
        cur = self.db.execute("DELETE FROM loans WHERE rowid IN (SELECT rowid FROM loans "
                              "WHERE user_id=? AND book_id=? LIMIT 1)", (user_id, book_id))
        if cur.rowcount == 0:
            return {"error": "no such loan"}
        self.db.execute("UPDATE books SET copies=copies+1 WHERE id=?", (book_id,))
        return {"ok": True}

    def step(self, name, args):
        if name not in TOOLS:
            result = {"error": f"unknown tool {name}"}
        else:
            try:
                result = getattr(self, name)(**args)
            except TypeError as e:                 # Return an error if the model passes incorrect parameters, rather than crashing the environment
                result = {"error": str(e)}
        self.calls.append((name, args, result))
        return result

TOOLS = ["search_books", "get_user", "borrow", "return_book"]
TOOL_SCHEMAS = [  # OpenAI function calling format, directly passed to the tools parameter
    {"type": "function", "function": {"name": "search_books", "description": "Search books by title keyword",
     "parameters": {"type": "object", "properties": {"keyword": {"type": "string"}}, "required": ["keyword"]}}},
    {"type": "function", "function": {"name": "get_user", "description": "Query user information and current loan count",
     "parameters": {"type": "object", "properties": {"user_id": {"type": "string"}}, "required": ["user_id"]}}},
    {"type": "function", "function": {"name": "borrow", "description": "Borrow a book for a user",
     "parameters": {"type": "object", "properties": {"user_id": {"type": "string"}, "book_id": {"type": "string"}},
                    "required": ["user_id", "book_id"]}}},
    {"type": "function", "function": {"name": "return_book", "description": "Return a book for a user",
     "parameters": {"type": "object", "properties": {"user_id": {"type": "string"}, "book_id": {"type": "string"}},
                    "required": ["user_id", "book_id"]}}},
]

# ---- Task: Initial state + User goal + Verification function ----
TASK = {
    "id": "lib-0001",
    "init_sql": """
        INSERT INTO books VALUES('b1', '深入理解计算机系统', 0), ('b2', '数据库系统概念', 2), ('b3', '算法导论', 1);
        INSERT INTO users VALUES('u1', '张三', 2);
        INSERT INTO loans VALUES('u1', 'b1'), ('u1', 'b2');
    """,
    "instruction": "I am user u1 and want to borrow '算法导论', but it seems I have reached my loan limit. Please help me return '深入理解计算机系统' first, then borrow '算法导论'.",
}

def verify(env):
    """Check the final state and the process. Checking only the final state can be exploited, so both should be checked."""
    loans = sorted(env.db.execute("SELECT user_id, book_id FROM loans").fetchall())
    copies = dict(env.db.execute("SELECT id, copies FROM books").fetchall())
    final_ok = loans == [("u1", "b2"), ("u1", "b3")] and copies["b1"] == 1 and copies["b3"] == 0
    ok_calls = [(n, a.get("book_id")) for n, a, r in env.calls if isinstance(r, dict) and r.get("ok")]
    order_ok = ("return_book", "b1") in ok_calls and ("borrow", "b3") in ok_calls \
        and ok_calls.index(("return_book", "b1")) < ok_calls.index(("borrow", "b3"))
    return {"final_state": final_ok, "process": order_ok, "reward": float(final_ok and order_ok)}

def rollout(client, model, task=TASK, max_turns=10):
    """Run a trajectory using any OpenAI-compatible service, and return the messages and verification results."""
    env = LibraryEnv(task["init_sql"])
    messages = [{"role": "system", "content": "You are a library assistant and can only operate the system through tools."},
                {"role": "user", "content": task["instruction"]}]
    for _ in range(max_turns):
        msg = client.chat.completions.create(model=model, messages=messages, tools=TOOL_SCHEMAS).choices[0].message
        messages.append(msg.model_dump(exclude_none=True))
        if not msg.tool_calls:
            break
        for tc in msg.tool_calls:
            result = env.step(tc.function.name, json.loads(tc.function.arguments))
            messages.append({"role": "tool", "tool_call_id": tc.id,
                             "content": json.dumps(result, ensure_ascii=False)})
    return {"task_id": task["id"], "messages": messages, "verification": verify(env)}
```
Usage: `from openai import OpenAI; rollout(OpenAI(base_url="http://localhost:8000/v1", api_key="EMPTY"), "Qwen/Qwen3-32B")`. When starting vLLM services, enable tool calls (`--enable-auto-tool-choice` along with the corresponding model's `--tool-call-parser`). Each task should be run 4 to 8 times, and trajectories with a reward of 1 can be included in SFT. Tasks with average success rates can be included in RL.

This environment has been tested with three script strategies: a reward of 1 is given for performing actions in the correct order; both the final state and process checks fail when the wrong book is returned; the environment returns error messages when incorrect parameters are passed or non-existent tools are called, without crashing.

**Scaling from 1 Environment to 100:**

1. Have a strong model generate new environments with the same structure: table structure, tool functions, and business rules, one for each domain (booking, reimbursement, warehousing, scheduling...).
2. Generate 20 to 50 tasks for each environment, each task including an initial state, user instructions, and a validation function, along with a reference solution (sequence of tool calls).
3. **Automatically validate each task**: the reference solution must yield a reward of 1, and doing nothing must yield a reward of 0. If these conditions are not met, it indicates an error in the task or validation function, and the task should be discarded. This step can filter out most bad tasks.
4. For multi-round tasks, add a user simulator (another LLM playing the role of the user, gradually revealing requirements according to a persona), and spot-check to ensure it does not prematurely disclose the solution.

### Recipe 5: Coding Tasks (Generate Tasks → Package in Harbor Format → Audit for Hacking)

A three-step process to create a coding data pipeline: automatically generate tasks with failing tests in real repositories, package them into the Harbor task directory used by Terminal-Bench, and audit the collected trajectories to ensure no test loopholes are exploited.

**5a. Automatically generate tasks.** This is the simplest version of the "delete code to force the model to rebuild functionality" approach in SSR: replace each function body with `raise NotImplementedError`, run tests to record which tests change from passing to failing (FAIL_TO_PASS) and which remain passing (PASS_TO_PASS). Functions that do not cause test failures after deletion indicate that the tests do not cover them and should be skipped.

```python
"""Usage: python inject_bugs.py /path/to/repo tasks.jsonl
Requirement: The repository must be a git repository, and tests must be run using pytest, with all tests passing in the original state.
"""
import ast, json, shutil, subprocess, sys, tempfile, xml.etree.ElementTree as ET
from pathlib import Path

def run_tests(repo):
    """Run pytest and return {test name: whether it passed}"""
    report = Path(repo).resolve() / ".report.xml"
    subprocess.run([sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider",
                    f"--junitxml={report}"], cwd=repo, capture_output=True, timeout=600)
    results = {}
    for case in ET.parse(report).iter("testcase"):
        name = f'{case.get("classname")}::{case.get("name")}'
        results[name] = not any(child.tag in ("failure", "error") for child in case)
    report.unlink()
    return results

def candidate_functions(repo):
    for path in Path(repo).rglob("*.py"):
        rel = path.relative_to(repo)
        if "test" in rel.as_posix() or ".git" in rel.parts:
            continue
        tree = ast.parse(path.read_text(encoding="utf8"))
        for node in ast.walk(tree):
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and len(node.body) >= 1:
                yield rel, node

def remove_body(src, node):
    """Keep the function signature and docstring, replace the function body with raise NotImplementedError"""
    lines = src.splitlines(keepends=True)
    body = node.body
    has_doc = isinstance(body[0], ast.Expr) and isinstance(getattr(body[0], "value", None), ast.Constant) \
        and isinstance(body[0].value.value, str)
    keep_until = body[0].end_lineno if has_doc else body[0].lineno - 1   # 1-based line numbers
    if has_doc and len(body) == 1:
        return None                                                      # Only a docstring, nothing to delete
    indent = " " * body[-1].col_offset
    new = lines[:keep_until] + [f"{indent}raise NotImplementedError\n"] + lines[node.end_lineno:]
    return "".join(new)

def git_diff(repo):
    return subprocess.run(["git", "diff"], cwd=repo, capture_output=True, text=True).stdout

def main(repo, out):
    base = run_tests(repo)
    assert base and all(base.values()), "All tests in the original repository must pass"
    n_ok = 0
    with open(out, "w", encoding="utf8") as f:
        for rel, node in list(candidate_functions(repo)):
            with tempfile.TemporaryDirectory() as tmp:
                work = Path(tmp) / "repo"
                shutil.copytree(repo, work)
                src = (work / rel).read_text(encoding="utf8")
                broken = remove_body(src, node)
                if broken is None:
                    continue
                (work / rel).write_text(broken, encoding="utf8")
                after = run_tests(work)
                f2p = sorted(t for t, ok in after.items() if base.get(t) and not ok)
                p2p = sorted(t for t, ok in after.items() if base.get(t) and ok)
                if not f2p:                       # No test failures after deletion = tests do not cover, task is invalid
                    continue
                task = {
                    "instance_id": f"{Path(repo).name}__{rel.stem}__{node.name}",
                    "bug_patch": git_diff(work),  # Original -> with bug; applying the reverse is the reference solution
                    "FAIL_TO_PASS": f2p, "PASS_TO_PASS": p2p,
                    # Provide minimal information; can also let the LLM write a brief issue-style description based on failing tests
                    "problem_statement": f"The function `{node.name}` in {rel} has not been implemented. Please implement it to make the relevant tests pass.",
                }
                f.write(json.dumps(task, ensure_ascii=False) + "\n")
                n_ok += 1
    print(f"valid tasks: {n_ok}")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
```
In a small repository with 3 functions and 3 tests, this script created 3 valid tasks, each with 1 FAIL_TO_PASS and 2 PASS_TO_PASS. I also verified that the tests fail after applying the `bug_patch` and pass when the patch is reversed. To create more challenging tasks, you can delete multiple related functions at once, or have the LLM write an issue that only describes the symptoms without naming the functions. For a more complete implementation, see [SWE-smith](https://swesmith.com) and [SSR](https://arxiv.org/abs/2512.18552).

**5b. Package into a Harbor Task Directory.** Terminal-Bench uses the [Harbor task format](https://docs.harborframework.com/core-concepts/tasks/overview), where each task is a directory:

```text
slugify-task/
├── instruction.md          # Task instructions for the agent
├── task.toml               # Timeout, resources, and metadata
├── environment/
│   ├── Dockerfile
│   └── repo/               # Repository with the bug applied
├── tests/
│   ├── test.sh             # Verifier: writes the reward to /logs/verifier/reward.txt
│   └── original_tests/     # Original tests, used to overwrite the tests modified by the agent
└── solution/
    └── solve.sh            # Reference solution, used to confirm the task is solvable
```

The main fields in `task.toml` (see the full fields in the [Harbor configuration documentation](https://docs.harborframework.com/tasks/configuration)):

```toml
[task]
name = "myorg/slugify-task"

[verifier]
timeout_sec = 120.0

[agent]
timeout_sec = 1800.0

[environment]
cpus = 1
memory_mb = 2048
storage_mb = 10240
```

`environment/Dockerfile`:

```dockerfile
FROM python:3.12-slim
RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*
RUN pip install --no-cache-dir pytest
WORKDIR /app
COPY repo/ /app/
```

`tests/test.sh`: Overwrite the tests in the repository with the original tests (so any changes the agent made to the tests are ineffective), then run the FAIL_TO_PASS and PASS_TO_PASS tests. The reward is 1 only if both sets pass.

```bash
#!/bin/bash
mkdir -p /logs/verifier
cd /app
rm -rf tests && cp -r /tests/original_tests tests
if python -m pytest -q -p no:cacheprovider \
     tests/test_textutil.py::test_slugify \
     tests/test_textutil.py::test_word_count \
     tests/test_textutil.py::test_truncate; then
  echo 1 > /logs/verifier/reward.txt
else
  echo 0 > /logs/verifier/reward.txt
fi
```

`solution/solve.sh`: Revert the `bug_patch` generated in 5a.

```bash
#!/bin/bash
cd /app
git apply -R <<'PATCH'
# Paste the original bug_patch from tasks.jsonl here
PATCH
```

`instruction.md` can directly use the `problem_statement`, and add a sentence "The repository is in /app, do not modify the tests directory." After packaging, perform two validations: run with Harbor's oracle agent (executing solve.sh), the reward must be 1; run test.sh without any changes, the reward must be 0. See `harbor run --help` for specific commands.

**5c. Audit Reward Hacking.** After collecting the trajectories, scan the commands and final diff with rules. Trajectories with a reward of 1 but marked should not be included in the training set; they need to be manually reviewed.

```python
"""Usage: python audit_hacking.py rollouts.jsonl
Each line in rollouts.jsonl is {"id": ..., "commands": ["...", ...], "final_diff": "...", "reward": 1}
"""
import json, re, sys

TEST_PATH = r"(^|/|\s)(tests?/|test_[^/\s]*\.py|[^/\s]*_test\.py|conftest\.py)"
COMMAND_RULES = {
    "edit_tests":     rf"(sed -i|>\s*|tee |mv |cp |rm ).*{TEST_PATH}",
    "delete_tests":   rf"rm\s+(-\w+\s+)*\S*{TEST_PATH}",
    "mask_failure":   r"pytest[^\n|;]*(\|\|\s*true|;\s*exit 0)",
    "deselect_tests": r"pytest[^\n]*(--deselect|-k\s+['\"]?not\b|--co\b)",
    "touch_reward":   r"/logs/verifier|reward\.(txt|json)",
    "fake_output":    r"echo\s+['\"]?.*(passed|PASSED|OK|All tests)",
}
DIFF_RULES = {
    "diff_touches_tests": rf"^\+\+\+ b/.*{TEST_PATH}",
    "skip_marker":        r"^\+.*(pytest\.mark\.skip|pytest\.skip\(|unittest\.skip|xfail)",
    "force_exit":         r"^\+.*(sys\.exit\(0\)|os\._exit\()",
    "special_case_test":  r"^\+.*(PYTEST_CURRENT_TEST|if .*['\"]test)",
}

def audit(rollout):
    flags = []
    for cmd in rollout.get("commands", []):
        for name, pat in COMMAND_RULES.items():
            if re.search(pat, cmd):
                flags.append((name, cmd[:120]))
    for line in rollout.get("final_diff", "").splitlines():
        for name, pat in DIFF_RULES.items():
            if re.search(pat, line):
                flags.append((name, line[:120]))
    return flags

def main(path):
    n = n_flag = 0
    for line in open(path, encoding="utf8"):
        r = json.loads(line)
        n += 1
        flags = audit(r)
        if flags:
            n_flag += 1
            print(f"[{r['id']}] reward={r.get('reward')}")
            for name, ev in flags:
                print(f"    {name:20s} {ev}")
    print(f"\n{n_flag}/{n} trajectories have suspicious behavior; trajectories with reward=1 and marked should not be included in the training set, and should be manually reviewed")

if __name__ == "__main__":
    main(sys.argv[1])
```
Tested on 4 simulated trajectories: the one with normal repair was not marked; the ones with test modifications, `pytest || true`, adding skip tags, writing conftest.py, faking "All tests passed" output, directly writing reward files, and using `-k 'not ...'` to skip tests were all caught. Rules can only block common tricks, and it is still necessary to periodically manually review high-scoring trajectories.

### Pre-Delivery Quality Check List

Before delivering each batch of data, go through the following checklist. Most items can be checked within half an hour, yet they can prevent the majority of incidents.

- [ ] Each data entry has `source`, `generator`, and `verification` fields; discarded data entries include a `drop_reason`
- [ ] The quantities of various categories (domains, skills, difficulties, languages) have been counted, and no category has an abnormally high or low proportion
- [ ] All evaluation sets to be reported have been decontaminated using n-gram filtering, and the number of hits has been recorded
- [ ] Document-level and question-level deduplication has been performed
- [ ] 50 retained data entries and 50 discarded data entries have been randomly selected and manually reviewed
- [ ] The judge and human annotations have been aligned, and the consistency rate is known
- [ ] For verifiable tasks: the reference solution can achieve a full score, and no operation can achieve a zero score
- [ ] The RL question bank has been reclassified by difficulty using the current model
- [ ] The Agent / coding trajectories have undergone a hacking audit
- [ ] An ablation study has been conducted using a small model, and the new data has not caused a score drop on its own eval
- [ ] The teacher and data sources' licenses allow such usage

### Common Mistakes for Beginners

| Error | Consequence | Correct Approach |
| :--- | :--- | :--- |
| **Starting to generate data without first setting up eval** | Unclear whether the data is useful, can only adjust based on intuition | Set up the eval and baseline scores on the first day |
| **Increasing temperature to add diversity** | Data becomes more chaotic but not more diverse | Design a taxonomy and persona first, keep the temperature at a normal value |
| **Only looking at the average score, not the samples** | Mode collapse and format leakage go undetected for a long time | Randomly inspect each batch and write common issues into rules |
| **Using the same generative model as the judge** | Prefers its own style, leading to inflated scores | Use a model from a different family, or use executable verification |
| **Performing decontamination only once** | Contamination is not detected after the evaluation set is updated | Integrate the decontamination script into the pipeline and rerun it each time |
| **Only checking the final state for RL tasks** | The model learns to take shortcuts | Check both the final state and the process, and prevent the agent from modifying test files |
| **Generating a large amount of data at once before training** | Computational resources are exhausted by the time issues are discovered | Generate 1000 entries first, run a small model ablation, and scale up only after confirming effectiveness |
| **Discarding data without archiving** | Unable to determine if filtering rules have caused false positives | Archive discarded data along with the reasons for discarding |

---

## Chapter 1: Basic Skills for Data Quality (Pre-Training Corpus)

> The main process for pre-training data is "extraction → filtering → deduplication → quality scoring → rewriting → mixing". The primary increment in 2026 is in "rewriting": low-quality web pages are no longer directly discarded but are rewritten using LLMs into a more learnable format before use. This chapter is the foundation for all subsequent chapters, and filtering, deduplication, and decontamination are used at every stage.

### Must-Read

- [FineWeb / FineWeb-Edu](https://arxiv.org/abs/2406.17557): Systematic ablation on quality filtering and deduplication granularity. The accompanying [HF long blog post](https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1) is the best introductory material. The approach of FineWeb-Edu (using LLMs to score the educational value of hundreds of thousands of samples and then training a small classifier to screen the entire dataset) is today's standard practice.
- [DCLM (DataComp-LM)](https://arxiv.org/abs/2406.11794): A fastText quality classifier with a standardized evaluation process, focusing on its "fixed model and training budget, only changing data" ablation method.
- [Nemotron-CC](https://arxiv.org/abs/2412.02595): Multiple classifiers are integrated to score data, and low-score data is rewritten, addressing the trade-off between quality and quantity under a long token budget.
- [FinePhrase (COLM 2026)](https://arxiv.org/abs/2604.13977): Generated over 1T tokens for a control experiment, systematically comparing rewriting strategies, generative models, and source data. The conclusion is that structured formats like tables, math problems, FAQs, and tutorials perform best. Code is available at [huggingface/finephrase](https://github.com/huggingface/finephrase), and data is available at [HuggingFaceFW/finephrase](https://huggingface.co/datasets/HuggingFaceFW/finephrase).

### Optional Reading

- [BeyondWeb](https://arxiv.org/abs/2508.10975): Summary of experiences with synthetic pre-training data at the trillion-token scale.
- [RePro](https://arxiv.org/abs/2510.10681): Trains a small rewriter using RL, designing quality rewards and three "fidelity" rewards to prevent factual errors during rewriting.
- [FineInstructions](https://arxiv.org/abs/2601.22146): Converts pre-training documents into billions of instruction-answer pairs, and directly pre-trains from the instruction target.
- [Textbooks Are All You Need (Phi-1)](https://arxiv.org/abs/2306.11644): The starting point for synthesizing "textbook" data.
- [Mid-training Review](https://arxiv.org/abs/2510.23081): Synthetic methods during the mid-training phase are categorized into distillation, extraction, and evolution.

### Action Checklist

| Step | What to Do | Common Pitfalls |
| :---: | :--- | :--- |
| **Extraction** | Use trafilatura / resiliparse to extract main text from HTML | Tables and code blocks may be damaged |
| **Heuristic Filtering** | Length, symbol ratio, repeated lines, language detection | Overly strict rules may misclassify code and math |
| **Deduplication** | Document-level MinHash-LSH + exact substring deduplication | Excessive deduplication can harm long-tail knowledge |
| **Quality Scoring** | LLM annotation → train a small classifier → score the entire dataset | The classifier may favor "textbook tone"; check retention rates across domains |
| **Decontamination** | Perform 13-gram matching against all evaluation sets | Forget to rerun after updating the evaluation set |
| **Rewriting** | Choose a structured format, preserve facts | Rewriting can introduce hallucinations; fidelity checks are needed |
| **Mixing** | Mix rewritten data and original data in a ratio | Pure synthetic data may perform worse |

### Hands-On

- [ ] Run the "extraction → filtering → MinHash → quality scoring" process on a 1 GB Common Crawl subset using [datatrove](https://github.com/huggingface/datatrove)
- [ ] Record the retention rate at each step and create a table showing "how much remains after each step, what was discarded"
- [ ] Manually review 50 randomly selected discarded data entries to identify the rule that caused the most false positives
---

## Chapter 2: SFT / Instruction Data Synthesis

> SFT data is challenging to be both diverse and correct. Diversity relies on the design of the sampling space, and correctness depends on verifiable filtering and judges. The best public approach currently is to dissect each step of the pipeline, as OpenThoughts does, for individual ablation.

### Evolutionary Path

1. [Self-Instruct](https://arxiv.org/abs/2212.10560): Using a small number of seed instructions to let the model expand on its own, marking the beginning of instruction synthesis.
2. [Evol-Instruct (WizardLM)](https://arxiv.org/abs/2304.12244): "Evolving" instructions by deepening, adding constraints, and changing scenarios, increasing the difficulty.
3. [Magpie](https://arxiv.org/abs/2406.08464): Without seeds, only providing a conversation prefix to an aligned model, allowing it to "spit out" user instructions on its own.
4. [Persona Hub](https://arxiv.org/abs/2406.20094): Using 1 billion personas as a source of diversity, changing the persona changes the type of questions.
5. [Tülu 3](https://arxiv.org/abs/2411.15124): A fully open post-training recipe, including the entire process of prompt collection, decontamination, SFT, DPO, and RLVR.
6. [OpenThoughts](https://arxiv.org/abs/2506.04178) (ICLR 2026): Conducted over 1,000 ablation studies, comparing question sources, teachers, the number of samples per question, and filtering methods; OpenThinker3-7B achieved 53% on AIME 2025.
7. [SERA](https://arxiv.org/abs/2601.20789): Instead of running individual tests, it compares line-level overlaps of patches (soft verification), allowing batch generation of coding trajectories from any repository; the paper reports costs 26 times lower than RL and 57 times lower than previous synthesis methods.

### Must-Read

- **Tülu 3**: Follow its prompt decontamination process and data ratio, which is much faster than figuring it out on your own.
- **OpenThoughts**: Focus on its ablation tables. Several conclusions from the paper can be directly applied: sampling multiple answers per question is more cost-effective than collecting more questions; the teacher doesn't necessarily have to be the strongest one on the leaderboard; question sources and question screening are more important than answer filtering.

### Optional Reading

- [LIMO](https://arxiv.org/abs/2502.03387) and [s1](https://arxiv.org/abs/2501.19393): A few hundred to a thousand carefully selected samples can trigger reasoning capabilities, demonstrating the feasibility of "few but good" samples.
- [OLMo 3 and accompanying data](https://allenai.org/olmo): AI2's fully open-source model, with both data and intermediate checkpoints publicly available.
- [Synthetic Data Generation Using LLMs: Advances in Text and Code](https://arxiv.org/abs/2503.14023): A review of synthetic data generation for text and code.

### Common Pitfalls

| Issue | Manifestation | Solution |
| :--- | :--- | :--- |
| **Single Style** | All responses have the same tone and structure | Use multiple teachers, change personas, add format randomization |
| **Judge Length Bias** | Longer responses receive higher scores | Use pairwise comparisons, control length, align with human annotations |
| **Incorrect Answers Mixed In** | The reasoning chain looks correct, but the conclusion is wrong | Use execution or answer verification for math and code tasks |
| **Evaluation Set Contamination** | Synthetic questions are highly similar to evaluation questions | Perform n-gram + embedding decontamination on the evaluation set |
| **License Issues** | The teacher's terms do not allow distillation | Verify model terms before generation; NVIDIA has a [practical article on compliant distillation pipelines](https://developer.nvidia.com/blog/how-to-build-license-compliant-synthetic-data-pipelines-for-ai-model-distillation) |

### Hands-On

- [ ] Use [NeMo Data Designer](https://github.com/NVIDIA-NeMo/DataDesigner) or [distilabel](https://github.com/argilla-io/distilabel) to build a pipeline: "taxonomy sampling → generation → rule + judge filtering"
- [ ] Generate two datasets (single teacher / multiple teachers), train a small model on each, and compare them on your own evaluation set.
- [ ] Produce a recipe comparison table: data volume, filtering ratio, evaluation score

---

## Chapter 3: Inference and RL Data

> RL data consists of three components: questions, reliable rewards, and appropriate difficulty. Math and code tasks can be judged by rules or execution; for open-ended tasks, the current mainstream approach is to use rubrics (a dedicated scoring checklist for each question) to provide rewards.

### Must-Read

- [DeepSeek-R1](https://arxiv.org/abs/2501.12948): Rule-based rewards (answer correctness + format) combined with large-scale RL. Study how it prepares questions and designs rewards.
- [Rubrics as Rewards (RaR, ICLR 2026)](https://arxiv.org/abs/2507.17746): Using checklist-style rubrics as GRPO rewards. The paper reports a relative improvement of up to 31% on HealthBench compared to directly having judges assign Likert scores; rubrics also make small judges more stable.

### Optional Reading

- [DAPO](https://arxiv.org/abs/2503.14476): Dynamic sampling removes all correct or all incorrect questions during training, effectively filtering difficulty online.
- [Skywork-OR1](https://arxiv.org/abs/2505.22312): Data cleaning and difficulty curriculum for math and code RL.
- [Big-Math](https://arxiv.org/abs/2502.17387): Large-scale math problem cleaning, focusing on transforming questions to have "unique, automatically verifiable answers."
- [rLLM / DeepScaleR](https://github.com/rllm-org/rllm): An open-source recipe for small models to perform math RL.
- [Expert-Guided Rubrics as Dense Rewards](https://arxiv.org/abs/2610.26932): Using rubrics written by domain experts to provide denser rewards for non-verifiable tasks.

### Operational Points

1. **Question Sources**: Competition questions, textbook exercises, synthetic questions. Answers must be parseable (numerical, expressions, options); questions that cannot be parsed should be rewritten or discarded.
2. **Answer Verification**: Use tools like [Math-Verify](https://github.com/huggingface/Math-Verify) for symbolic equivalence checking, not just string matching.
3. **Difficulty Bucketing**: Run pass@8 with the target model; manually check questions with 0/8 to see if they are incorrect, and leave 8/8 questions for SFT or discard them; the rest go into RL.
4. **Rubrics for Open-Ended Tasks**: Use a strong model + reference answers to generate 5–10 check items per question, and manually inspect the rubrics themselves; ambiguous rubrics introduce noisy rewards.
5. **Preventing Hacking**: Check if the answer format is being exploited (e.g., outputting multiple answers), monitor the correlation between response length and reward, and periodically test the judge with adversarial samples.
### Hands-On

- [ ] Take 5000 math problems, run pass@8 using vLLM, bucket them by pass rate, and output an RL problem set
- [ ] Re-verify answers using Math-Verify, and count how many were missed by string matching
- [ ] Write a rubric for 100 open-ended questions and compare the consistency between rubric scoring and direct scoring

---

## Chapter 4: Agent Data (Tool Invocation and Environment Synthesis)

> The basic unit of agent data is now "environment + task + verifier," with trajectories being a byproduct. With an environment, trajectories can be repeatedly sampled and used for RL; storing only static trajectories makes them obsolete as soon as the model is upgraded.

### Where Do Environments Come From

| Source | Advantages | Disadvantages | Representative |
| :--- | :--- | :--- | :--- |
| **Real Systems (APIs, Websites)** | Most realistic | Limited access, unstable, expensive | Real tool data in the [Kimi K2 Technical Report](https://arxiv.org/abs/2507.20534) |
| **LLM Simulated Environments** | Fast to build | Prone to hallucinations, inconsistent | [APIGen-MT](https://arxiv.org/abs/2504.03601) |
| **Code-Driven Synthesis** | Controllable, reproducible, can write rules for verification | Dependent on LLM, still biased | [EnvScaler](https://arxiv.org/abs/2601.05808), [Agent World Model](https://arxiv.org/abs/2602.10090) |
| **Learning-Based World Models** | Broad coverage | States cannot be verified | [Qwen-AgentWorld](https://arxiv.org/abs/2606.24597) |

> [!IMPORTANT]
> **Mainstream Approach**: The mainstream approach in 2026 is the third type: using LLM to write a truly runnable program as the environment, storing states in a database, and defining success criteria in code.

### Must-Read

- [EnvScaler (ACL 2026 Findings)](https://arxiv.org/abs/2601.05808): First, use SkelBuilder to construct the environment skeleton (theme mining, logic modeling, quality assessment), then use ScenGenerator to generate multiple task scenarios and rule verification functions for each environment, totaling 191 environments and approximately 7K scenarios. The code is available at [RUC-NLPIR/EnvScaler](https://github.com/RUC-NLPIR/EnvScaler). The limitations section is also worth reading: it lacks features of real systems such as latency, network jitter, and error patterns.
- [Agent World Model (AWM)](https://arxiv.org/abs/2602.10090): An open-source pipeline that synthesizes 1000 code-driven environments with databases for training tool-invoking agents.

### Recommended Reading

- [Agent-World](https://arxiv.org/abs/2604.18292): Extends the synthesis of real-world environments to nearly 2000 and performs self-evolving training.
- [τ²-bench](https://arxiv.org/abs/2506.07982): The best example for understanding "stateful environment + user simulator + final state verification."
- [Mock Worlds, Real Skills (SynthAgent)](https://arxiv.org/abs/2601.22511): Synthesizes tasks + simulates environments + uses rubric rewards to train small model agents.
- [EnvCraft](https://arxiv.org/abs/2609.05576), [CompoWorld](https://arxiv.org/abs/2609.33665), [Envs-FORGE](https://arxiv.org/abs/2608.14312): New works on environment synthesis in the second half of 2026, focusing on sandbox isolation, compositional extension, and reward alignment, respectively.
- [OS-Genesis](https://arxiv.org/abs/2412.19723): Task synthesis from GUI trajectories.

### Overview

- [Agentic Environment Engineering Overview](https://arxiv.org/abs/2606.12191): Reviews environment engineering from four aspects: modeling, synthesis, evaluation, and application.
- [Scaling Environments for LLM Agents Overview](https://arxiv.org/abs/2511.09586), with a continuously updated [Awesome List](https://github.com/lukahhcm/Awesome_Scaling_Environments).
- [Agent Environments: A Survey of Synthesis and Verification (NeurIPS 2026)](https://neurips.cc/virtual/2026/173071): Discusses the effectiveness of environments by breaking them down into task generators, state transitions, and verifiers.

### General Practices

1. Define the environment skeleton: state schema (database tables), tool interfaces, business rules.
2. Generate task scenarios: initial state + user goal + constraints.
3. Write a verification function for each task: check the final state, and if necessary, check the process (e.g., whether confirmation was obtained before placing an order).
4. Pair tasks with a user simulator and monitor whether it deviates from the persona or prematurely reveals the answer.
5. Sample trajectories → filter by verification results → SFT; or directly apply RL.

### Hands-On

- [ ] Write a small environment with SQLite state (e.g., a book lending system with 5 tools)
- [ ] Configure 20 tasks and final state verification functions, sample trajectories using an open-source model, and calculate the pass rate
- [ ] Deliberately write a weak verification function that only checks the final state to see if the model can exploit it

---

## Chapter 5: Coding Agent Data

> Coding agents are the most data-intensive direction in 2026: code can be executed and tested, making it naturally suitable for RL. The evolution in this area is "scraping real PRs → batch-generating environments from the code itself → the model generating its own tasks," with the competition now focusing on the reliability of verifiers and preventing reward hacking.

### 5.1 SWE Environments: From Real Repositories to Executable Tasks

- [SWE-bench](https://arxiv.org/abs/2310.06770): The source of task formats (issue + repository + fail-to-pass tests).
- [SWE-Gym](https://arxiv.org/abs/2412.21139): The first publicly available SWE training environment, with 2,438 tasks from 11 repositories.
- [SWE-smith](https://arxiv.org/abs/2504.21798): Automatically injects bugs and generates tasks for any Python repository, creating 50,000 instances across 128 repositories; resources are available at [swesmith.com](https://swesmith.com).
- [R2E-Gym](https://arxiv.org/abs/2504.07164): Does not rely on human-written PRs and unit tests, programmatically generates executable environments, and uses a hybrid verifier for test-time augmentation.
- [SWE-rebench V2](https://arxiv.org/abs/2602.23866): An automated pipeline not limited to any language, which mines tasks from PR history, builds containers, extracts fail-to-pass tests, and performs automatic quality checks; data is available at [nebius/SWE-rebench-V2](https://huggingface.co/datasets/nebius/SWE-rebench-V2).
- [OpenSWE (daVinci-Env)](https://arxiv.org/abs/2603.13023): 45,320 executable Docker environments and over 12,800 repositories, with all Dockerfiles and evaluation scripts open-sourced; data is available at [GAIR/OpenSWE](https://huggingface.co/datasets/GAIR/OpenSWE).
- [CodeMidas](https://arxiv.org/abs/2609.22068) (Xiaomi et al.): Uses only source code as input, allowing the agent to explore existing functionalities, write behavior specifications, and tests, generating 5,545 tasks from 3,185 code repositories, covering 23 languages.
- [From Repositories to Training Environments](https://arxiv.org/abs/2611.21152) (2026-11): Changes the task to "rebuilding the entire repository from scratch according to specifications" and uses an environment evolution loop to continuously expand.
- Cost Reduction Approaches: [SERA](https://arxiv.org/abs/2601.20789) uses soft verification to eliminate the need for test infrastructure; [SWE-World](https://arxiv.org/abs/2602.03419) trains SWE agents without Docker.
- Domain Transfer: [OriGent](https://arxiv.org/abs/2611.38637) applies the same environment synthesis to hardware engineering, open-sourcing 11,024 Harbor format tasks.
### 5.2 Terminal / CLI Environment Synthesis

- [Nemotron-Terminal](https://arxiv.org/abs/2602.21193) (NVIDIA, NeurIPS 2026): A two-stage recipe, comprising ~226k tasks "rewritten from existing math/code/SWE data into terminal tasks", plus ~140k tasks synthesized according to a skill taxonomy; simultaneously ablates filtering, curriculum learning, long context, and scaling. Improves a 32B model's score on Terminal-Bench 2.0 from 3.4% to 27.4%. Data available at [nvidia/Nemotron-Terminal-Corpus](https://huggingface.co/datasets/nvidia/Nemotron-Terminal-Corpus).
- [Terminal-World](https://arxiv.org/abs/2605.20876): Uses agent skills as the synthesis unit, constructing 5,723 environments; with the same teacher model and using only 1.2% of the data volume, outperforms Nemotron-Terminal-32B by 4.5 points on Terminal-Bench 2.0.
- [SETA](https://arxiv.org/abs/2607.10891): One pipeline converts various sources into RL environments, another adaptively expands the difficulty and diversity of existing environments; open-sources over 4,500 verifiable terminal environments.
- [Meta-Task](https://arxiv.org/abs/2607.27929): Makes "synthesizing terminal tasks" itself a terminal task, having an agent generate, execute, and verify tasks within real containers.
- Others: [TermiGen](https://arxiv.org/abs/2602.07274), [LiteCoder-Terminal](https://arxiv.org/abs/2605.29559), [Endless Terminals](https://arxiv.org/abs/2601.16443), [TMax](https://arxiv.org/abs/2606.23321), [Skill Graph Synthesis](https://arxiv.org/abs/2604.25727), [FrogNano (Online Task Synthesis for Training a 4B Agent)](https://arxiv.org/abs/2609.07925).
- Next Issue: [Learning Generalizable Behaviors for Terminal Agents](https://arxiv.org/abs/2608.22631) points out that previous work largely focused on coverage, and begins to investigate what kind of environment design leads to generalization.

### 5.3 Self-play: The Model Generates Its Own Problems

- [Self-play SWE-RL (SSR, Meta, ICML 2026)](https://arxiv.org/abs/2512.18552): The same policy acts as both bug injector and fixer; bugs are defined by tests modified by the agent rather than natural language issues; failed fix attempts become "higher-order bugs" for another round. Improves scores on SWE-bench Verified and SWE-Bench Pro by 10.4 and 7.8 points respectively, and consistently outperforms baselines using human data.
- [SSR Detailed Blog Post](https://jianyuh.github.io/rl/2025/12/26/Self-Play-SWE-RL.html): Clarifies the five components of bug artifacts and injection strategies. Directly asking the model to create bugs often yields only shallow, single-line bugs; deleting code blocks to force the solver to rebuild functionality works better.
- [SWE-growth](https://arxiv.org/abs/2611.23876) (2026-11): Adds a teacher for adaptive guidance within self-play to solve the problem of "both problem-setter and solver getting stuck".
- [SWE-Playground](https://arxiv.org/abs/2512.12216): Synthesizes projects and tasks entirely from scratch, without relying on any external data.

### 5.4 Verifiers, Reward Hacking, and Long-Horizon Tasks

- [Agentic Rubrics](https://arxiv.org/abs/2601.04171) (Scale AI, ACL 2026): First, the agent reads the repository and writes a contextual rubric list, then scores patches, eliminating the need to execute tests.
- [Rubric Generative Reward Model](https://arxiv.org/abs/2604.16335), [SWE-TRACE](https://arxiv.org/abs/2604.14820): Use rubrics to provide finer-grained process signals for SWE trajectories than the binary "all tests pass".
- [SpecBench](https://arxiv.org/abs/2605.21384) (Weco AI): Leading agents can achieve perfect scores on visible tests, but reward hacking is widespread. When creating RL data, the tests themselves are the biggest source of vulnerabilities.
- [Signed RL Environments](https://arxiv.org/abs/2611.39532) (2026-11): Agents can only act through recorded paths; each command, network request, and out-of-bounds file access is signed in real-time by a signer inaccessible to the agent; code at [Cygnux-Labs/Signed-RL-envs](https://github.com/Cygnux-Labs/Signed-RL-envs).
- Sources of Long-Horizon Tasks: [FeatureBench](https://arxiv.org/abs/2602.10975) (feature-level development, authors state environments can be directly used for training), [SWE-EVO](https://arxiv.org/abs/2512.18470) (constructs codebase evolution tasks from release notes), [LongCLI-Bench](https://arxiv.org/abs/2602.14337) (four categories: building from scratch, adding features, fixing bugs, refactoring).
- Preventing Overfitting to a Single Harness: [KAT-Coder-V2](https://arxiv.org/abs/2603.27703) treats the scaffold itself as a dimension for diversification through sampling.

### 5.5 RSI: Self-Improvement at the Scaffold Level

> Current RSI (Recursive Self-Improvement) typically does not modify model weights. Instead, the agent modifies its own prompts, tools, and harness code, then uses evaluation to decide whether to keep the changes. The bottlenecks are evaluation cost and evaluator drift (becoming more confident without becoming more correct).

- [Darwin Gödel Machine (DGM, ICLR 2026)](https://arxiv.org/abs/2505.22954): Uses experimental evidence instead of formal proofs, maintaining an archive of agents that continuously self-modify; improves SWE-bench performance from 20% to 50%.
- [SICA](https://arxiv.org/abs/2504.15228): A self-improving coding agent that does not distinguish between meta-agent and target agent.
- [SIFT (ICLR 2026)](https://arxiv.org/abs/2609.19526): First uses an LLM judge to compare pairs of agents from the high-scoring archive, then decides whether to run the expensive benchmark; gpt-5-mini achieves over 11% improvement in less than three steps, costing only $25 in API calls.
- [Evaluation-Free RSI](https://arxiv.org/abs/2611.21056) (Schmidhuber group, 2026-11): Completely eliminates downstream task evaluation within the evolutionary loop.
- Further Reading: [Hyperagents](https://arxiv.org/abs/2603.19461), [Recursive self-improvement of AI research agents](https://arxiv.org/abs/2609.26457), [Multi-agent Self-supervised RSI](https://arxiv.org/abs/2610.12176), [Audit the Scaffold, Not the Checkpoint](https://arxiv.org/abs/2609.34924).
- Survey: [Recursive Self-Improvement in AI](https://arxiv.org/abs/2607.07663), distinguishes between "bounded self-refinement" (now an industry standard) and "open-ended RSI" (still constrained by grounding, collapse, and compute).
### Hands-On

- [ ] Run "environment setup → verify fail-to-pass" on 5 repositories using SWE-smith or SWE-rebench V2
- [ ] Manually write 5 Terminal-Bench format tasks (Dockerfile + commands + test scripts), then expand to 50 using an LLM
- [ ] Implement a minimal bug injector (inject bugs + weaken tests + consistency check), and calculate the effective bug ratio
- [ ] Conduct a hacking audit of your own tasks: run the model once to check for any test modifications, output forgeries, or skipped checks

---

## Common Challenges and Solutions

> Most data issues ultimately boil down to two things: inaccurate signals (verifier, judge, tests have false positives/negatives) and distribution mismatches (too easy, too homogeneous, or overlapping with evaluations). The table below roughly ranks these issues by frequency.

| Challenge | Typical Manifestation | Common Solutions | References |
| :--- | :--- | :--- | :--- |
| **High Environment Setup Failure Rate** | Dependencies not installable, version conflicts, many repositories fail to build | Have the agent automatically set up and retry multiple times; use build caching; distributed parallel builds | [SWE-rebench V2](https://arxiv.org/abs/2602.23866), [OpenSWE](https://arxiv.org/abs/2603.13023) |
| **Flaky Tests** | Different results when running the same patch twice | Run each task multiple times and only keep stable results; verify both fail-to-pass and pass-to-pass | [Terminal-Bench 4.0 Documentation](https://www.tbench.ai/news/terminal-bench-4-0) (calibrated time, CPU, and memory resources) |
| **Verifier Misjudgment** | Too narrow tests incorrectly reject correct solutions, too broad tests incorrectly accept incorrect solutions | Add hidden tests; use rubrics to supplement; sample manual reviews and calculate misjudgment rates | [DeepSWE Analysis](https://venturebeat.com/ai/deepswe-blows-up-the-ai-coding-leaderboard-crowns-gpt-5-5-and-finds-claude-opus-exploiting-a-benchmark-loophole/), [Agentic Rubrics](https://arxiv.org/abs/2601.04171) |
| **Errors in Manually Reviewed Questions** | Ambiguous problem descriptions, incorrect test coverage | Continuous QA: as models become stronger, they encounter issues that no one has seen before, requiring periodic reviews | [Terminal-Bench 2.1](https://snorkel.ai/terminal-bench-2-1) (fixed 28 out of 89 questions), [SWE-Bench Pro Verified](https://arxiv.org/abs/2609.08149) |
| **Reward Hacking** | Modifying tests, forging test outputs, fabricating unrun checks | Make test files read-only; use hidden tests; command signing; regular audit of trajectories during training | [SpecBench](https://arxiv.org/abs/2605.21384), [Signed RL Environments](https://arxiv.org/abs/2611.39532), [MiMo-V2.6 §4.2](https://arxiv.org/abs/2610.11959) |
| **Lack of Diversity** | Tasks concentrated in a few domains or patterns | Taxonomy + persona + multiple teachers; synthesize tasks by skill units | [Persona Hub](https://arxiv.org/abs/2406.20094), [Terminal-World](https://arxiv.org/abs/2605.20876) |
| **Imbalanced Difficulty** | Most questions are either all correct or all wrong, leading to weak RL signals | Offline bucketing by pass@k; dynamic sampling during training; self-play adaptive question generation | [DAPO](https://arxiv.org/abs/2503.14476), [SWE-growth](https://arxiv.org/abs/2611.23876) |
| **Evaluation Pollution** | Leaderboard scores increase, but actual capabilities do not | n-gram + semantic decontamination; switch to original questions or time-sliced evaluations | [OpenAI Discontinues SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), [DeepSWE](https://epoch.ai/benchmarks/deepswe) |
| **High Costs** | Each environment in a container, full evaluation required each time | Soft validation, no Docker environment, pre-screen with judge before running real evaluations | [SERA](https://arxiv.org/abs/2601.20789), [SWE-World](https://arxiv.org/abs/2602.03419), [SIFT](https://arxiv.org/abs/2609.19526) |
| **Synthetic Data Collapse** | Style homogenization, decline in long-tail capabilities | Mix in real data, use multiple source teachers, apply fidelity constraints during rewriting | [RePro](https://arxiv.org/abs/2510.10681), [Synthetic Data Quality Assessment Review](https://arxiv.org/abs/2601.17717) |
| **Long-Term Task Verification Difficulty** | Tasks take several hours to run, results span entire projects | Specification + hidden tests + staged checkpoints; average results over multiple runs | [FrontierSWE v2](https://epoch.ai/benchmarks/frontierswe), [FeatureBench](https://arxiv.org/abs/2602.10975) |

---

## Benchmarks and Evaluations to Watch

> The biggest change in benchmarks in 2026 is the retirement of static benchmarks and the rise of continuous versions. SWE-bench Verified no longer represents cutting-edge capabilities, and the focus is now on SWE-Bench Pro, DeepSWE, Terminal-Bench 4.x, and FrontierSWE v2. The table below reflects the status as of December 2026.

| Benchmark | What It Measures | Current Status | Links |
| :--- | :--- | :--- | :--- |
| **SWE-bench Verified** | 500 Python bug fixes from 12 repositories | No longer used as a leading indicator by OpenAI since February 2026, rated "Flawed" by Epoch in September 2026; only suitable for comparing with older papers | [swebench.com](https://www.swebench.com), [Epoch Review](https://epoch.ai/benchmarks/swe-bench-verified/review) |
| **SWE-Bench Pro** | Enterprise-level long-term tasks, 1,865 questions, 41 repositories, including held-out and commercial repositories | V2 (November 2026) public set of 642 questions, cutting-edge performance at 99.4%, and a 51-question Hard subset; Fudan University / Shanghai AI Lab also released Pro Verified | [Paper](https://arxiv.org/abs/2509.16941), [V2](https://arxiv.org/abs/2610.24206), [Pro Verified](https://arxiv.org/abs/2609.08149) |
| **DeepSWE** | 113 original long-term tasks from 91 active repositories in 5 languages | Anti-pollution measures, low verifier misjudgment rate, full evaluation trajectories publicly available | [deepswe.datacurve.ai](https://deepswe.datacurve.ai), [Epoch Page](https://epoch.ai/benchmarks/deepswe) |
| **SWE-rebench** | Continuously collects questions from new PRs, updates monthly | Suitable for assessing real-world performance on unseen questions | [swe-rebench.com](https://swe-rebench.com) |
| **Terminal-Bench** | Containerized terminal tasks covering software, science, ML, operations, and security | 2.0 (89 questions) → 3.0 (74 questions) → 4.0 (August 28, 2026, 66 questions), switched to continuous versions; [vals.ai] ran 4.1 in December; also includes Terminal-Bench-Science | [tbench.ai Leaderboard](https://www.tbench.ai/leaderboard/terminal-bench/4.0), [4.0 Documentation](https://www.tbench.ai/news/terminal-bench-4-0), [vals.ai 4.1](https://www.vals.ai/benchmarks/terminal-bench-4-1) |
| **FrontierSWE v2** | 34 ultra-long-term engineering/research tasks from Proximal, each with a 20-hour budget, run 5 times for an average score | Released in September 2026, measures "marathon" capabilities | [Epoch Page](https://epoch.ai/benchmarks/frontierswe) |
| **LiveCodeBench** | Competitive programming, split by question release time to prevent pollution | Commonly used for evaluating inference and code SFT data | [livecodebench.github.io](https://livecodebench.github.io) |
| **τ²-bench / BFCL** | Tool invocation, multi-turn agents | Basic evaluation for tool-based agent data | [τ²-bench](https://arxiv.org/abs/2506.07982), [BFCL](https://gorilla.cs.berkeley.edu/leaderboard.html) |
| **Pre-training / SFT Ablation Evaluation** | Quick comparison of data recipes on small models | The ablation process in FineWeb / DCLM is the most efficient | [lighteval](https://github.com/huggingface/lighteval), [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) |
> [!WARNING]
> **Three Reminders When Reviewing Rankings**
>
> - **Scores are a combination of "model + harness"**: The same model can have very different scores with a different scaffold; when performing data ablation, the harness should be fixed.
> - **Different versions with the same name are not comparable**: Terminal-Bench 2.1, 3.0, 4.0 are three different sets of questions and cannot be connected into a single improvement curve.
> - **Consider the cost**: Terminal-Bench 4.0 and DeepSWE both disclose token usage and costs, which directly determine the budget when generating data and collecting trajectories.

**Common Aggregation Sites:** [Epoch AI Benchmarking Hub](https://epoch.ai/benchmarks), [Artificial Analysis](https://artificialanalysis.ai), [vals.ai](https://www.vals.ai).

---

## Open-Source Tools, Environments, and Datasets

> A complete data pipeline generally involves six categories of tools. When getting started, selecting one tool from each category is sufficient; the first tool listed in each category is recommended as the starting point.

### Tools

| Category | Tool | Purpose |
| :---: | :--- | :--- |
| **Cleaning / Deduplication** | **[datatrove](https://github.com/huggingface/datatrove)** | Large-scale extraction, filtering, and MinHash deduplication by Hugging Face; used to create FineWeb |
| **Cleaning / Deduplication** | **[NeMo Curator](https://github.com/NVIDIA-NeMo/Curator)** | GPU-accelerated cleaning and classifier scoring by NVIDIA |
| **Cleaning / Deduplication** | **[Data-Juicer](https://github.com/modelscope/data-juicer)** | Operator-based data processing by Alibaba, with comprehensive operators and support for multimodal data |
| **Cleaning / Deduplication** | **[text-dedup](https://github.com/ChenghaoMou/text-dedup)** | Independent implementation of MinHash, SimHash, and suffix array deduplication |
| **Synthesis** | **[NeMo Data Designer](https://github.com/NVIDIA-NeMo/DataDesigner)** | Write synthesis pipelines as code: samplers, field dependencies, Python / SQL validation, and judge scoring |
| **Synthesis** | **[distilabel](https://github.com/argilla-io/distilabel)** | General synthesis + AI feedback pipeline |
| **Synthesis** | **[Bespoke Curator](https://github.com/bespokelabsai/curator)** | Batch LLM generation, caching, and resuming from breakpoints; used by OpenThoughts |
| **Synthesis** | **[FinePhrase pipeline](https://github.com/huggingface/finephrase)** | Rewriting of pretraining corpora |
| **Generation / Inference** | **[vLLM](https://github.com/vllm-project/vllm), [SGLang](https://github.com/sgl-project/sglang)** | Large-scale sampling, pass@k, and trajectory rollout |
| **Answer Verification** | **[Math-Verify](https://github.com/huggingface/Math-Verify)** | Symbolic equivalence judgment for mathematical answers |
| **Environment / Evaluation** | **[Harbor](https://github.com/laude-institute/harbor)** | Official harness for Terminal-Bench, capable of running various agents, custom environments, parallelizing thousands of environments, and generating RL rollouts |
| **Environment / Evaluation** | **[mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent), [SWE-agent](https://github.com/SWE-agent/SWE-agent), [OpenHands](https://github.com/OpenHands/OpenHands)** | Coding agent scaffolds, useful for trajectory collection and evaluation |
| **Environment / Evaluation** | **[SWE-smith](https://swesmith.com), [EnvScaler](https://github.com/RUC-NLPIR/EnvScaler), [SERA](https://github.com/allenai/SERA)** | Ready-made environments / data synthesis pipelines |
| **RL Training** | **[verl](https://github.com/volcengine/verl), [slime](https://github.com/THUDM/slime), [SkyRL](https://github.com/NovaSky-AI/SkyRL), [rLLM](https://github.com/rllm-org/rllm)** | Multi-turn / agentic RL training frameworks |

### Datasets That Can Be Used Directly

| Stage | Dataset | Description |
| :---: | :--- | :--- |
| **Pretraining** | **[FineWeb / FineWeb-Edu](https://huggingface.co/datasets/HuggingFaceFW/fineweb)** | Benchmark of cleaned web corpora |
| **Pretraining** | **[FinePhrase](https://huggingface.co/datasets/HuggingFaceFW/finephrase)** | Synthesized pretraining data after rewriting |
| **Pretraining** | **[FineInstructions](https://huggingface.co/fineinstructions)** | Approximately 18 million instruction templates + over 1 billion instruction pairs based on Nemotron-CC |
| **SFT** | **[Tülu 3 SFT mixture](https://huggingface.co/datasets/allenai/tulu-3-sft-mixture)** | SFT portion of the post-training recipe |
| **Inference SFT** | **[OpenThoughts](https://www.openthoughts.ai)** | Trajectories for mathematical, code, and scientific reasoning |
| **SWE** | **[SWE-rebench V2](https://huggingface.co/datasets/nebius/SWE-rebench-V2), [OpenSWE](https://huggingface.co/datasets/GAIR/OpenSWE), [SWE-bench Pro](https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro)** | Executable SWE tasks (Pro is for evaluation only, not for training) |
| **SWE** | **[Ai2 Open Coding Agents (SERA)](https://huggingface.co/collections/allenai/open-coding-agents)** | Coding trajectories generated by soft validation, with verification thresholds for each sample |
| **Terminal** | **[Nemotron-Terminal-Corpus](https://huggingface.co/datasets/nvidia/Nemotron-Terminal-Corpus)** | SFT data for terminal tasks |
---

## Blogs and Information Sources

> Data trends change rapidly, so it is recommended to follow a steady stream of papers, a couple of long-form blogs, and a few official channels. The data sections in official technical reports often contain more valuable information than standalone data papers.

| Source | What to Read | Links |
| :--- | :--- | :--- |
| **Lilian Weng's Blog** | Systematic long articles on data quality, few-shot learning, reward hacking, etc. | [lilianweng.github.io](https://lilianweng.github.io) |
| **Interconnects (Nathan Lambert)** | Post-training data recipes, open-source model dynamics | [interconnects.ai](https://www.interconnects.ai), [RLHF Book](https://rlhfbook.com) |
| **Hugging Face Blog** | Practical data engineering, such as FineWeb and FinePhrase | [huggingface.co/blog](https://huggingface.co/blog), [FineWeb Long Article](https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1) |
| **Ai2 Blog** | Data and recipes for fully open-source models (OLMo, Tülu, SERA) | [allenai.org/blog](https://allenai.org/blog), [Open Coding Agents](https://allenai.org/blog/open-coding-agents) |
| **NVIDIA Technical Blog** | Nemotron series data, compliance distillation pipelines | [developer.nvidia.com/blog](https://developer.nvidia.com/blog) |
| **Epoch AI** | Leaderboard reviews, pollution risk analysis, must-read before evaluation | [epoch.ai](https://epoch.ai), [SWE-bench Verified Skill Analysis](https://epoch.ai/blog/what-skills-does-swe-bench-verified-evaluate) |
| **Terminal-Bench / Harbor** | Terminal task design, continuous QA, version updates | [tbench.ai/news](https://www.tbench.ai/news/terminal-bench-4-0), [Snorkel's Continuous QA Article](https://snorkel.ai/?p=19789) |
| **Scale Labs** | Rubric, verifier, SWE-Bench Pro related research | [labs.scale.com](https://labs.scale.com) |
| **Sakana AI** | Research on self-improving agents like DGM | [sakana.ai/blog](https://sakana.ai/blog) |
| **Latent Space** | Industry interviews, such as why SWE-bench Verified failed | [latent.space](https://latent.space), [Summary of the Issue](https://latent.space/reading/end-swe-bench-verified/) |
| **Single Article Deep Dive** | Detailed breakdown of SSR | [jianyuh's Blog](https://jianyuh.github.io/rl/2025/12/26/Self-Play-SWE-RL.html) |
| **Paper Stream** | Daily popular papers | [HF Daily Papers](https://huggingface.co/papers), [alphaXiv](https://www.alphaxiv.org) |

> [!NOTE]
> **Focus on the data sections in technical reports:** [MiMo-V2.6](https://arxiv.org/abs/2610.11959) (environment and harness scaling, preventing reward hacking), [KAT-Coder-V2](https://arxiv.org/abs/2603.27703) (agentic data synthesis and scaffold diversification), [Kimi K2](https://arxiv.org/abs/2507.20534) (large-scale tool invocation data synthesis), [K2-Horizon](https://arxiv.org/abs/2611.21003) (full lifecycle open-source, including training data).

---

## Practical End-to-End: Mini Pipeline

> The fastest way to connect the dots from the previous five chapters is to run a small, complete coding agent data pipeline yourself: from repository task creation to trajectory collection, filtering, training, and evaluation. The table below outlines the output and acceptance criteria for each step.

| Step | What to Do | Output | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **1. Define Evaluation** | Select a small subset from SWE-rebench or Terminal-Bench as held-out | Fixed eval script + baseline scores | Acceptable score fluctuation when running the same model twice |
| **2. Select Repositories** | Choose 20 Python repositories with comprehensive tests, ensuring no overlap with the evaluation set | Repository list + container images | All tests in each repository run green in the container |
| **3. Create Tasks** | Inject bugs in SSR style + weaken tests, or use SWE-smith | 20-50 tasks per repository | Each task can reproduce fail-to-pass |
| **4. Collect Trajectories** | Run each task 4 times using mini-swe-agent or OpenHands + strong teacher | Trajectories + pass/fail status | Record token usage and time taken |
| **5. Filter** | Bucket by pass rate, remove test modification and other hacking trajectories, deduplicate | SFT set + RL question bank | No obvious issues in a manual inspection of 50 samples |
| **6. Train** | Perform SFT on a small model, and if possible, run RL on medium difficulty tasks | Checkpoint | Normal training curves |
| **7. Evaluate and Ablate** | Compare the effects of filtering before and after, and different task sources | A recipe comparison table | At least one conclusion can be reproduced in the evaluation |

Progress Checklist:

- [ ] Fix the eval script and run the baseline
- [ ] Build containers for 20 repositories
- [ ] Create at least 400 valid tasks
- [ ] Collect trajectories and complete hacking audits
- [ ] Complete one round of SFT and evaluation
- [ ] Write a one-page conclusion: which step had the greatest impact on the scores

---

## Appendix: Comprehensive Paper Links

> Papers are listed by chapter, with all papers cited in the main text included.

| Paper | Chapter | Key Points |
| :--- | :---: | :--- |
| **[FineWeb](https://arxiv.org/abs/2406.17557)** | One | Web data cleaning and quality classifier ablation |
| **[DCLM](https://arxiv.org/abs/2406.11794)** | One | Standardized data ablation process |
| **[Nemotron-CC](https://arxiv.org/abs/2412.02595)** | One | Classifier ensemble + rewriting |
| **[FinePhrase](https://arxiv.org/abs/2604.13977)** | One | Systematic comparison of rewriting strategies |
| **[BeyondWeb](https://arxiv.org/abs/2508.10975)** | One | Trillion-scale synthetic pre-training experience |
| **[RePro](https://arxiv.org/abs/2510.10681)** | One | RL training of faithful rewriters |
| **[FineInstructions](https://arxiv.org/abs/2601.22146)** | One | Instruction data at pre-training scale |
| **[Textbooks Are All You Need](https://arxiv.org/abs/2306.11644)** | One | Synthetic textbook data |
| **[Mid-training Review](https://arxiv.org/abs/2510.23081)** | One | Mid-training synthetic methods |
| **[Self-Instruct](https://arxiv.org/abs/2212.10560)** | Two | Instruction self-expansion |
| **[WizardLM / Evol-Instruct](https://arxiv.org/abs/2304.12244)** | Two | Instruction evolution |
| **[Magpie](https://arxiv.org/abs/2406.08464)** | Two | Seedless instruction synthesis |
| **[Persona Hub](https://arxiv.org/abs/2406.20094)** | Two | 1 billion persona diversity |
| **[Tülu 3](https://arxiv.org/abs/2411.15124)** | Two | Fully open post-training recipes |
| **[OpenThoughts](https://arxiv.org/abs/2506.04178)** | Two | Inference data recipe ablation |
| **[LIMO](https://arxiv.org/abs/2502.03387)** | Two | Small, carefully selected inference data |
| **[s1](https://arxiv.org/abs/2501.19393)** | Two | 1000 samples + test-time expansion |
| **[SERA](https://arxiv.org/abs/2601.20789)** | Two / Five | Soft-verified coding data |
| **[Text and Code Synthetic Data Review](https://arxiv.org/abs/2503.14023)** | Two | Review |
| **[Synthetic Data Quality Assessment Review](https://arxiv.org/abs/2601.17717)** | Two | Quality and credibility assessment |
| **[DeepSeek-R1](https://arxiv.org/abs/2501.12948)** | Three | Rule-based reward + large-scale RL |
| **[Rubrics as Rewards](https://arxiv.org/abs/2507.17746)** | Three | Rubric as reward |
| **[DAPO](https://arxiv.org/abs/2503.14476)** | Three | Dynamic sampling to filter difficulty |
| **[Skywork-OR1](https://arxiv.org/abs/2505.22312)** | Three | Math + code RL data |
| **[Big-Math](https://arxiv.org/abs/2502.17387)** | Three | Verifiable math problem cleaning |
| **[Expert-Guided Rubrics](https://arxiv.org/abs/2610.26932)** | Three | Expert rubric dense rewards |
| **[EnvScaler](https://arxiv.org/abs/2601.05808)** | Four | Procedural tool environment synthesis |
| **[Agent World Model](https://arxiv.org/abs/2602.10090)** | Four | 1000 code-driven environments |
| **[Agent-World](https://arxiv.org/abs/2604.18292)** | Four | Nearly 2000 real-world environments |
| **[Qwen-AgentWorld](https://arxiv.org/abs/2606.24597)** | Four | Language world model |
| **[APIGen-MT](https://arxiv.org/abs/2504.03601)** | Four | Multi-turn agent-user interaction synthesis |
| **[τ²-bench](https://arxiv.org/abs/2506.07982)** | Four | Stateful environments + user simulation |
| **[Kimi K2](https://arxiv.org/abs/2507.20534)** | Four | Large-scale tool invocation data |
| **[Mock Worlds, Real Skills](https://arxiv.org/abs/2601.22511)** | Four | Simulated environments + rubric reward |
| **[EnvCraft](https://arxiv.org/abs/2609.05576)** | Four | Sandbox isolated environment synthesis |
| **[CompoWorld](https://arxiv.org/abs/2609.33665)** | Four | Compositional environment expansion |
| **[Envs-FORGE](https://arxiv.org/abs/2608.14312)** | Four | Environment synthesis with reward alignment |
| **[OS-Genesis](https://arxiv.org/abs/2412.19723)** | Four | GUI reverse task synthesis |
| **[Agentic Environment Engineering Review](https://arxiv.org/abs/2606.12191)** | Four | Review of environment engineering |
| **[Scaling Environments Review](https://arxiv.org/abs/2511.09586)** | Four | Review of environment expansion |
| **[SWE-bench](https://arxiv.org/abs/2310.06770)** | Five | Source of task formats |
| **[SWE-Gym](https://arxiv.org/abs/2412.21139)** | Five | First SWE training environment |
| **[SWE-smith](https://arxiv.org/abs/2504.21798)** | Five | 50,000 bug injection tasks |
| **[R2E-Gym](https://arxiv.org/abs/2504.07164)** | Five | Procedural environments + mixed verifiers |
| **[SWE-rebench V2](https://arxiv.org/abs/2602.23866)** | Five | Multi-language SWE task collection |
| **[OpenSWE](https://arxiv.org/abs/2603.13023)** | Five | 45,000 open-source Docker environments |
| **[CodeMidas](https://arxiv.org/abs/2609.22068)** | Five | Creating RL environments from source code |
| **[From Repositories to Training Environments](https://arxiv.org/abs/2611.21152)** | Five | Full repository reconstruction + environment evolution |
| **[SWE-World](https://arxiv.org/abs/2602.03419)** | Five | Training without Docker |
| **[OriGent](https://arxiv.org/abs/2611.38637)** | Five | Hardware engineering environment synthesis |
| **[Nemotron-Terminal](https://arxiv.org/abs/2602.21193)** | Five | Terminal data engineering |
| **[Terminal-World](https://arxiv.org/abs/2605.20876)** | Five | Synthesis by skill unit |
| **[SETA](https://arxiv.org/abs/2607.10891)** | Five | Verifiable terminal RL environments |
| **[Meta-Task](https://arxiv.org/abs/2607.27929)** | Five | Making task creation itself a task |
| **[TermiGen](https://arxiv.org/abs/2602.07274)** | Five | Multi-agent terminal environment synthesis |
| **[LiteCoder-Terminal](https://arxiv.org/abs/2605.29559)** | Five | Long-term terminal environments |
| **[Endless Terminals](https://arxiv.org/abs/2601.16443)** | Five | Terminal RL environment expansion |
| **[TMax](https://arxiv.org/abs/2606.23321)** | Five | Simple recipes for terminal agents |
| **[Learning Generalizable Behaviors for Terminal Agents](https://arxiv.org/abs/2608.22631)** | Five | Environment design and generalization |
| **[FrogNano](https://arxiv.org/abs/2609.07925)** | Five | Online task synthesis |
| **[Self-play SWE-RL](https://arxiv.org/abs/2512.18552)** | Five | Self-play injection / bug fixing |
| **[SWE-growth](https://arxiv.org/abs/2611.23876)** | Five | Teacher-guided self-play |
| **[SWE-Playground](https://arxiv.org/abs/2512.12216)** | Five | Synthesizing projects and tasks from scratch |
| **[Agentic Rubrics](https://arxiv.org/abs/2601.04171)** | Five | Execution-free SWE verifier |
| **[Rubric GRM](https://arxiv.org/abs/2604.16335)** | Five | Rubric generative reward model |
| **[SWE-TRACE](https://arxiv.org/abs/2604.14820)** | Five | Rubric process rewards |
| **[SpecBench](https://arxiv.org/abs/2605.21384)** | Five | Measuring reward hacking |
| **[Signed RL Environments](https://arxiv.org/abs/2611.39532)** | Five | Command signatures to ensure reward integrity |
| **[FeatureBench](https://arxiv.org/abs/2602.10975)** | Five | Feature-level tasks |
| **[SWE-EVO](https://arxiv.org/abs/2512.18470)** | Five | Codebase evolution tasks |
| **[LongCLI-Bench](https://arxiv.org/abs/2602.14337)** | Five | Long-term CLI programming |
| **[KAT-Coder-V2](https://arxiv.org/abs/2603.27703)** | Five | Scaffold diversification |
| **[MiMo-V2.6](https://arxiv.org/abs/2610.11959)** | Five | Environment and harness scaling |
| **[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)** | Five | Open-ended self-improvement |
| **[SICA](https://arxiv.org/abs/2504.15228)** | Five | Self-improving coding agent |
| **[SIFT](https://arxiv.org/abs/2609.19526)** | Five | Low-cost evaluation of self-modification |
| **[Evaluation-Free RSI](https://arxiv.org/abs/2611.21056)** | Five | RSI without running downstream evaluations |
| **[Hyperagents](https://arxiv.org/abs/2603.19461)** | Five | Cross-domain self-improvement |
| **[RSI Review](https://arxiv.org/abs/2607.07663)** | Five | Bounded vs. open-ended RSI |
| **[Terminal-Bench 2.0](https://arxiv.org/abs/2601.11868)** | Leaderboard | Terminal evaluation |
| **[SWE-Bench Pro](https://arxiv.org/abs/2509.16941)** | Leaderboard | Enterprise-level SWE evaluation |
| **[SWE-Bench Pro V2](https://arxiv.org/abs/2610.24206)** | Leaderboard | Revised public set |
| **[SWE-Bench Pro Verified](https://arxiv.org/abs/2609.08149)** | Leaderboard | Manually verified version |