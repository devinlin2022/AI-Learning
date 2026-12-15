---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Memory
  - Agent
---
# Comprehensive Guide to Agent Memory (Supplementary Module Edition)
> **Purpose of this guide**: Specialized review materials for AI Agent job seekers and interview preparation, to supplement the AgentGuide question bank and project presentation materials.
> Content is based on public resources, project retrospectives, and engineering methodologies, and it is recommended to tailor and rewrite according to your own real project experiences.

---
## Objective: Thoroughly understand the Memory line from academic classification to engineering implementation, and be able to present a complete narrative during interviews

> Usage recommendation: This document corresponds to the second section of the "Interview Preparation Guide_Supplementary Modules.md" on Agent Memory. Like the previous documents, it is structured as **Project Mainline → High-Frequency Questions → Deep Dive Follow-ups → Must-Know Points → Risk Reminders**.
>
> Special note: KTClaw_问题1-8 already covers your four-layer memory architecture and three recall paths, while TinyClaw covers procedural memory and MORPHEUS. This document aims to fill in the gaps, focusing on the following aspects that were not fully expanded in the previous two documents:
> 1. **Academic Classification System**: Episodic / Semantic / Procedural Memory + CoALA Cognitive Architecture
> 2. **Production-Level Memory Pipeline**: OpenClaw Dreaming three stages + OpenClaw long-term memory full chain (writing → promotion → recall) + RDSClaw plugin + LoCoMo10 evaluation
> 3. **Comprehensive Paper Overview**: MemGPT / Mem0 / Zep / HippoRAG / MemoryLLM / WISE / Titans / MemOS / EverMemOS / MemAgent / Memory-R / Mem-alpha / OmniMem
> 4. **Cutting-Edge Directions**: OmniMem MAU atomization + AutoML automatic search for optimal memory configuration
> 5. **Memory Conflict and Update Mechanisms**: Preference updates, conflict resolution, timeliness
> 6. **Technical Selection for Memory Systems**: How to combine vector / full-text / graph / KV
> 7. **Narrative Integration**: Integrate four layers of memory + MORPHEUS + procedural memory + Dreaming + CoALA + OmniMem into a coherent mainline
>
> Comprehensive absorption of all 5 documents: `Agent Memory Core Paper Summary`, `Agent Memory Overview`, `Agent Multimodal Memory (OmniMem)`, `OpenClaw_Memory_Dreaming_Mechanism Summary`, `OpenClaw Long-Term Memory_Excellent Pipeline and Esoteric Effects`

---

# 1. Overview: How Interviewers Will Approach This Line

Memory is not an isolated exam point; interviewers will use it as a "cross-section" to dissect your projects:
- You implemented four layers of memory in KTClaw → Follow-up question: "What do these four layers correspond to in the academic classification system?"
- You implemented MORPHEUS selective forgetting → Follow-up question: "What are the similarities and differences between this and the Light/REM/Deep stages of OpenClaw Dreaming?"
- You implemented procedural memory in TinyClaw → Follow-up question: "What is the boundary between procedural memory and declarative memory?"
- You mentioned that Xiaohongshu needs long-term memory → Follow-up question: "If facing hundreds of millions of users, how would you design storage, cold start, and privacy?"

The purpose of this document is to ensure that **you can provide deep, structured, and project-corroborated answers to any Memory-related question.**

---

# 2. Core Knowledge Framework: Content You Must Be Able to Recite Before the Interview

## 1. Academic Classification System: Episodic / Semantic / Procedural Memory

This is the most classic tripartite classification of memory in cognitive psychology. Using it to explain your own design during interviews will make you appear very systematic.

### Episodic Memory (Episodic Memory)
- **What is stored**: Specific events — "The user asked about XX on March 5th," "The Node version was incorrect during the last deployment to Vercel"
- **Characteristics**: Timestamped, contextual, highly specific
- **Retrieval Method**: Time range query, keyword search, on-demand loading
- **Correspondence in Your Projects**:
  - KTClaw: Conversation history search, FTS5 index
  - OpenClaw: `memory/YYYY-MM-DD.md` daily memory files
  - AgenticRAGTracer: Hop-aware trajectory (each trajectory is a specific problem-solving process)

### Semantic Memory (Semantic Memory)
- **What is stored**: Abstract facts and knowledge — "This user likes spicy food," "TypeScript is a strongly typed language"
- **Characteristics**: Decontextualized from specific time and situation, retains stable knowledge
- **Retrieval Method**: Vector semantic search, structured KV query
- **Correspondence in Your Projects**:
  - KTClaw: The "Fact Layer" in the four-layer memory — long-term stable facts and preferences
  - OpenClaw: `MEMORY.md` — long-term verified facts after Dreaming
  - MORPHEUS: Prevents stale memories, which is essentially the current validity issue of semantic memory

### Procedural Memory (Procedural Memory)
- **What is stored**: Operational procedures — "Standard steps to check inventory," "Correct procedure to deploy to Vercel"
- **Characteristics**: Not "what to know," but "how to do"
- **Retrieval Method**: Task matching + pre-condition validation
- **Correspondence in Your Projects**:
  - TinyClaw: Three-level procedural memory of SOP / Skill / executable scripts
  - Hermes: Skill Library — `SKILL.md` extracted from successful operation sequences
  - Voyager: Skill Library — reusable code skills in Minecraft

### One-Sentence Integration (Must-Know for Interviews)
> "In KTClaw, the four layers of memory I implemented are more oriented towards Semantic in the index and fact layers, more towards Procedural in the process layer, and more towards Episodic in the cross-session history records. MORPHEUS addresses the current validity issue of Semantic Memory, while TinyClaw's RAG-to-Skill solves the problem of converting Episodic trajectories into Procedural Skills."

---

## 2. MemGPT: Inspiration from Virtual Memory

### Core Idea in 30 Seconds
MemGPT introduces the concept of virtual memory from operating systems into LLMs: treating the model's limited context window as "main memory (RAM)" and external storage as "disk." The model autonomously decides when to page information from disk into the context and when to page information from the context back to disk. This mechanism allows the model to maintain effective memory far exceeding the context window size even with a fixed context window.

### Relationship with Your Four-Layer Memory
The two layering logics are different but complementary:
- MemGPT layers by "access frequency": frequently used data in main memory, infrequently used data on disk
- Your four-layer memory layers by "information type": index / fact / process / archive

During interviews, you can say:
> "The layering logic of MemGPT is based on 'main memory and disk,' while my four-layer memory is more focused on the 'information lifecycle.' These two approaches are not contradictory — in engineering, the hot data in the fact and process layers can be loaded on-demand using a page-in/page-out mechanism similar to MemGPT, while the index layer is better suited for persistent context."
### Key Points
- OS-inspired virtual memory for LLMs
- main context = RAM, external storage = disk
- LLM decides when to page-in / page-out
- Difference from your four-layer memory: layered by access frequency vs. layered by information type

---

## 3. OpenClaw Dreaming: Production-grade Memory Consolidation Pipeline

This is the most complete reference implementation of a memory pipeline in the open-source community. Referencing it in an interview will make you appear to have an engineering-level understanding of "Memory is not just about storage."

### Core Mechanism 2-Minute Version
The OpenClaw Dreaming system addresses a classic problem: Agents generate a large amount of interaction every day. If all of it is written into long-term memory, the memory will be overwhelmed by noise; if nothing is written, truly important information will be lost. Its solution is a three-stage background memory consolidation process, simulating the memory organization during human sleep:

**Light Sleep (Light Sleep—Ingestion and Deduplication)**
- Collect candidate segments from daily memory files, session transcriptions, and short-term recall storage
- Perform mechanical deduplication using Jaccard similarity (threshold 0.9)
- Temporarily store in short-term recall storage, recording the `lightHits` signal
- **Do not write to long-term memory**

**REM Sleep (Rapid Eye Movement—Pattern Recognition)**
- Conduct thematic analysis on all temporarily stored candidates to identify recurring patterns
- Select high-confidence "candidate truths"
- Record the `remHits` signal to weight for Deep Sleep
- **Do not write to long-term memory**

**Deep Sleep (Deep Sleep—Scoring and Promotion)**
- Six-dimensional weighted scoring: Relevance 0.30 + Frequency 0.24 + Query Diversity 0.15 + Recency 0.15 + Consolidation 0.10 + Conceptual 0.06
- Three thresholds: minimum overall score ≥ 0.8 + minimum recall count ≥ 3 + minimum unique queries ≥ 3
- **The only stage that writes to long-term memory**

### Key Insight: Why Three Thresholds?
A single hit (e.g., "likes spicy food" mentioned once in a conversation) is not enough to prove that this information deserves to be written to long-term memory. Information must prove itself to be "cross-time, cross-query context, and repeatedly verified" to qualify for entry into MEMORY.md. This fundamentally combats "one-time accidental memory" and "one-time popularity."

### Relationship with MORPHEUS
Interview connection script:
> “OpenClaw Dreaming addresses the problem of ‘filtering out what is worth remembering long-term from short-term signals’—this is a consolidation issue. MORPHEUS addresses the problem of ‘whether the information already remembered is still valid now’—this is a revision issue. Together, they form a complete memory lifecycle: short-term to long-term relies on consolidation, and the validity management within long-term memory relies on revision.”

### Key Points
- Three stages: Light → REM → Deep
- Six-dimensional weighted score: Relevance 0.30, Frequency 0.24, Diversity 0.15, Recency 0.15, Consolidation 0.10, Conceptual 0.06
- Three thresholds: score ≥ 0.8, recallCount ≥ 3, uniqueQueries ≥ 3
- Light/REM do not write to MEMORY.md, only Deep writes to it
- All outputs are pure Markdown, human-readable and auditable
- Memory written to MEMORY.md will not re-enter the promotion pipeline (to prevent self-looping)

---

## 4. Quick Comparison of Mem0 / Zep / HippoRAG

The interviewer may ask, "What other Memory solutions do you know?" You need to be able to articulate the core differences of each.

| Solution | Core Idea | Suitable Scenario | One-liner |
|----------|-----------|------------------|-----------|
| **Mem0** | Graph-enhanced memory: NER extracts entities + relationship modeling + knowledge graph + vector retrieval | Personalized recommendations, user profiling | “Transform user facts into an entity-relation graph to achieve automatic deduplication and updates” |
| **Zep** | Temporal knowledge graph: timestamp each memory, support time-range queries and time decay | Scenarios requiring historical traceability | “Not only know what the user likes, but also when they started liking it” |
| **HippoRAG** | Neurobiologically inspired: use Personalized PageRank to simulate the hippocampus indexing mechanism for multi-hop retrieval | Multi-hop reasoning, complex relationship understanding | “Not linear recall of top-k, but associative propagation like the hippocampus” |
| **MemGPT** | OS virtual memory: LLM autonomously decides page-in/page-out | Long conversations, cross-session memory | “Treat the context window as RAM and external storage as disk” |
| **MemOS** | OS-like architecture: unified memory API, cross-platform sharing | Connecting memory silos across multi-platform Agents | “Provide a unified memory bus for all Agents” |

### How to Use in Interviews
You don't need to deeply expand on each, but you should be able to state: **What core problem it solves + What essential differences it has from your design**. For example:
> “Mem0 is more like an automated user profiling system, helping me understand ‘who the user is’; my four-layer memory is more focused on context management needed during Agent runtime, helping me decide ‘what the model should see now’.”

---

## 5. Conflict Resolution and Update Mechanisms for Memory

This is a question interviewers will use to test your depth of understanding that "memory is not just about storage."

### Scenario One: Preference Update
The user first said, "I like spicy food," and later said, "My stomach has been bad lately, I don't eat spicy food anymore."

**Incorrect Handling**: Overwrite the old fact with the new fact → lose the historical information that "the user used to like spicy food."
**Correct Handling**:
- Current valid preference: Do not eat spicy food (high priority, resident in context)
- Historical preference: Like spicy food (retained, downweighted, not actively pushed but can be queried for audit)
- If the user says, "My stomach is better, I can eat spicy food again" → the old preference is restored from the historical layer to the current layer

Interview script:
> “This is not a simple overwrite issue, but a timestamped state management issue. Preference is not a static attribute, but a sequence of states with temporal validity.”

### Scenario Two: Conflicting Information
Two sources provide different information about the same thing (e.g., two documents record different operating hours for the same restaurant).

**Incorrect Handling**: Randomly choose one or concatenate them.
**Correct Handling**:
- Record both versions + their sources + timestamps
- Weight based on source credibility and information freshness
- If unable to determine, mark as "uncertain" and handle conservatively at runtime

Interview script:
> “The issue with conflicting information is not about whether it can be stored, but whether the system can recognize ‘there is a conflict’ during retrieval.”

### Scenario Three: Stale Information
The objective reality has changed (e.g., the restaurant has closed, a product has been discontinued, an API has been deprecated).

**MORPHEUS's Solution**: Do not delete, but REPEL—remove from active retrieval but retain in the archival index.

Interview script:
> “The optimal handling of stale information is not deletion, but retrieval-state routing—ensure it is not recalled in current queries but remains queryable in historical audits.”

### Key Points
- preference is temporal, not static (preferences have temporal validity, not static attributes)
- conflict = multi-source + freshness + credibility weighting
- staleness ≠ falsehood (stale ≠ false, it is just invalid for current queries)
- retrieval-state routing over deletion (retrieval state routing is preferable to direct deletion)
---

## 6. Production-Level Memory System Technology Selection

Interviewers might directly ask: “If we need to support hundreds of millions of users, how should we choose the storage?”

### Layered Combination You Need to Know

| Component | Solution | What to Store | Why |
|-----------|----------|--------------|-----|
| **Vector Storage** | Milvus / Qdrant / FAISS | Semantic Memory for semantic retrieval | When a user says “I want to find a quiet place,” it can match to “a quiet café” |
| **Full-Text Search** | Elasticsearch / FTS5 | Keywords and exact matches for Episodic Memory | “What was the name of the store mentioned last Wednesday?” |
| **Graph Storage** | Neo4j / NebulaGraph | Entity relationships, causal chains, and event sequences | “A recommended C after using B” |
| **KV Cache** | Redis | Hot data for the current session | High-frequency accessed user profile fragments |
| **Object Storage** | Markdown files / S3 | Archiving, auditing, and raw logs | Low-cost long-term cold storage |

### A Sentence That Interviewers Will Think You Understand Engineering
> “Not all memories should go into the same storage. High-frequency hot data goes through KV or in-memory indexing, stable facts go into vector databases, and historical audits go into object storage. Layered storage is not just a show of technical prowess, but a means of cost control.”

### How to Integrate with Your Projects
- KTClaw: Local SQLite + FTS5 + Markdown files → Lightweight client-side solution
- Xiaohongshu Scenario: Need to upgrade from SQLite to a distributed solution, but the design principle of “layered storage, not monolithic” remains the same

---

## 7. Overview of Agent Memory Papers: Key Works from 2024-2026

If interviewers ask about important papers in the Agent Memory direction, you shouldn't just mention MemGPT. Here is a quick overview of the 12 most important works in recent years.

### Memory System Class

| Work | Core Idea | In One Sentence |
|------|----------|----------------|
| **MemGPT** (UC Berkeley, 2023) | OS virtual memory: context = RAM, external storage = disk | “Let the LLM decide when to read and write memories” |
| **MemoryLLM** (2024) | Memory as trainable model parameters, not external storage | “Memory is not stored in a vector database, but encoded into the model” |
| **WISE** (2024) | Structured memory: organizing conversation history into hierarchical narratives | “Not a linear history, but a tree-like narrative structure” |
| **Titans** (Google, 2025) | Neural memory module: adding a persistent memory pathway beyond attention | “Attention handles current context, neural memory handles long-term knowledge” |
| **MemOS** (2025) | OS-like architecture: unified memory API, cross-platform sharing | “Provide a unified memory bus for all Agents” |
| **EverMemOS** (2025) | Enhanced version of MemOS: adding time decay and version management | “Memory is not just storage, it needs lifecycle management” |

### Agent Memory Specialization

| Work | Core Idea | In One Sentence |
|------|----------|----------------|
| **MemAgent** (2025) | Agents autonomously decide when to write, retrieve, and forget | “Turn memory management into one of the Agent's tools” |
| **Memory-R** (2025) | Retrieval-augmented memory reasoning—memory is not just storage, it must support reasoning | “Upgrade from 'what to remember' to 'what to derive from memory'” |
| **Mem-alpha** (2025) | Lightweight long-term memory, using the forgetting curve to control memory lifecycle | “Not all memories should be permanently stored” |

### How to Use in Interviews

You don't need to elaborate on all of them. Choose 3 that are most relevant to your project and discuss them in depth:
- **MemGPT**: Compare it with the layered logic of your four-layer memory (already discussed above)
- **Titans**: If you are asked about “alternatives to long context” — Titans represents a direction: instead of compressing with a KV cache, add a dedicated memory module
- **WISE/MemoryLLM**: If you are asked about “does the memory system have to be external” — these two papers represent the direction of “internalizing memory into model weights”

**Key Interview Phrases**:
> “In the Agent Memory direction, MemGPT started it in 2023, and in 2024-2025, it has been deepened in two directions: one is 'how to store memories more intelligently' — WISE does hierarchical narratives, Titans does neural memory modules; the other is 'how to manage memories more automatically' — MemAgent turns memory into a tool for the Agent itself, and Memory-R makes memory support reasoning. My work in KTClaw and TinyClaw is more focused on engineering implementation — in real multi-channel, multi-task scenarios, how to define the boundaries between layered memory and procedural memory, and how to integrate retrieval.”

---

## 8. CoALA: Cognitive Architecture Theory for Agent Memory

This is the most important Agent Memory theoretical framework to understand in 2024. Referencing CoALA in interviews will make your design sound grounded in theory, not just engineering intuition.

### Core Framework

CoALA (Cognitive Architecture for Language Agents) abstracts the Agent's memory and decision-making process as:

```
Working Memory (Working Memory)
    ↕ Read/Write
Long-term Memory (Long-term Memory)
    ├── Semantic Memory (Semantic Memory) —— Facts and knowledge
    ├── Episodic Memory (Episodic Memory) —— Past experiences
    └── Procedural Memory (Procedural Memory) —— Skills and workflows

Decision Loop:
  Retrieval (Retrieve from long-term memory to working memory)
    → Reasoning (Reason in working memory)
      → Action (Execute action, results written back to working memory)
        → Learning (Write important content from working memory back to long-term memory)
```

### Relationship with Your Projects

| CoALA Component | Corresponding in Your Project |
|-----------------|------------------------------|
| Working Memory | Current conversation context window |
| Semantic Memory | KTClaw fact layer —— user preferences, POI attributes, verified facts |
| Episodic Memory | KTClaw conversation history + FTS5 index —— timestamped specific interactions |
| Procedural Memory | TinyClaw RAG-to-Skill + KTClaw process layer —— reusable task workflows |
| Retrieval Action | Three-way recall (semantic + behavioral + geographical) + hybrid retrieval |
| Learning Action | OpenClaw Dreaming's Light→REM→Deep + MORPHEUS selective forgetting |
| Reasoning Action | ReAct / Plan-Execute in the Agent Loop |
### Interview Script
> “CoALA has inspired me to understand that a Memory system is not just about storing information, but forming a closed loop with the Agent's decision-making cycle—Retrieval brings long-term memories into Working Memory, Reasoning performs inference within Working Memory, Action generates new Episodic records, and Learning writes stable patterns from these records back into long-term memory. My KTClaw + TinyClaw, when combined, basically cover all components of the CoALA framework.”

---

## 9. OmniMem: Multimodal Memory + AutoML Automatic Search for Optimal Memory Configuration

This is the latest work from UNC-Chapel Hill in 2026, representing the cutting edge of Agent Memory—**not manually designing memory systems, but allowing AutoML to automatically search for the best memory configuration.**

### Core Idea

The core insight of OmniMem is: **different tasks and users require different memory strategies.** Vector retrieval, full-text retrieval, graph retrieval, time decay strategies, and storage allocation—these should not be manually tuned by engineers but should be automatically optimized by the system.

### MAU Atomization (Memory Atomization Units)

OmniMem breaks down each memory into the smallest atomic unit `M = {s, e, p, τ, m, γ}`:
- `s`: semantic embedding vector
- `e`: entity label
- `p`: timestamp and location
- `τ`: memory type (semantic/episodic/procedural)
- `m`: modality metadata (text/image/video)
- `γ`: confidence score

Each MAU is the smallest unit of memory operation—writing, retrieval, updating, and eviction are all performed at the MAU level.

### Hybrid Retrieval + Graph Association

- Vector retrieval (FAISS L2 distance) + BM25 exact match, complementary to each other
- Construct a dynamic association graph `G = (V, E)` for the retrieved MAUs, identifying 7 types of relationships (equivalence, attribution, temporal, hierarchical, etc.) using an LLM
- Perform association propagation on the graph `rG(v) = d(v, Vq) × conf(v)` to expand the retrieval scope

### LoCoMo Evaluation Results

| Benchmark | Baseline F1 | OmniMem F1 | Improvement |
|-----------|------------|------------|-------------|
| LoCoMo (9 dialog sets) | 0.117 | 0.598 | **+411%** |
| Mem-Gallery (39 multimodal dialogs) | 0.254 | 0.797 | **+214%** |

After 50 rounds of AutoML search, the number of MAUs was reduced from an initial few thousand to about 5,000, achieving a compression rate of 99.98% while performance improved.

### Implications for Interviews

> “OmniMem has made me realize that the core of a Memory system is not about choosing what storage backend to use, but about the atomization and organization of memories. Breaking down memories into MAUs—each with a semantic vector, entity label, timestamp, type tag, and confidence score—and allowing retrieval to perform propagation on the association graph at the MAU level, significantly outperforms simple top-k vector retrieval. More importantly, the direction of using AutoML to automatically search for the best memory configuration—means that in the future, we may not need to manually design memory strategies, but rather let the system automatically adjust based on tasks and user behavior.”

---

## 10. OpenClaw Long-Term Memory Pipeline Deep Dive: From Writing to Recall

This is the most detailed production-level memory pipeline analysis in the doc materials, including a full-chain comparison of the native OpenClaw system + RDSClaw plugin + LoCoMo10 evaluation.

### Two Writing Paths in the Native System

**Path One: Agent-Initiated Writing (LLM Decision)**
- User explicit request: User says "remember my preference for TypeScript" → Agent calls the write tool
- Agent autonomous judgment: Agent decides to write certain information during the conversation if it deems it worth saving
- **Uncertainty**: Whether to write, what to write, and in what format are entirely decided by the LLM—may record in great detail or not at all

**Path Two: Memory Flush Automatic Writing (LLM Decision)**
- Trigger conditions: token threshold `softThresholdTokens` (default 4000) + file size threshold `forceFlushTranscriptBytes` (default 2MB)
- When triggered, the system sends a special extraction instruction to the LLM, requiring it to write information worth persisting from the current conversation into the daily memory file
- During Flush, the write tool is wrapped in append-only mode (`appendOnly`), writing only to the daily memory file

**Relationship between the two paths**: Agent-initiated writing is the regular writing method but is entirely dependent on the Agent's autonomous judgment; Memory Flush serves as a safety net before Compaction—ensuring important information is saved before aggressive pruning. **However, both are LLM decisions—there are no mandatory structured extraction rules.**

### Default Promotion vs Dreaming Promotion

| Dimension | Default Promotion (Agent Autonomous Organization) | Dreaming Promotion (Three-Stage Asynchronous) |
|-----------|-------------------------------------------------|----------------------------------------------|
| Trigger   | Agent autonomous decision + heartbeat maintenance | Cron scheduled (default 3 AM)                 |
| Method    | Direct read/write to MEMORY.md during conversation | Three-stage pipeline: Light→REM→Deep          |
| Advantage | Flexible, real-time                              | Systematic, evidence-based                    |
| Disadvantage | Uncertain, may miss information                 | Delayed, time-sensitive information may expire |
| Default Status | Enabled by default                            | Disabled by default (manual activation required) |

### RDSClaw Plugin: Addressing Uncertainty in the Native System

The `openclaw-memory-alibaba-local` plugin of RDSClaw precisely addresses the uncertainty in the native system:

| Dimension | OpenClaw Native | RDSClaw Plugin |
|-----------|----------------|---------------|
| **Extraction Timing** | Agent-initiated writing + Flush before Compaction (passive) | Triggered at the end of each dialog round (active, `agent_end` hook) |
| **Extraction Method** | LLM free writing (no structural constraints) | LLM structured extraction (UserImageExtraction + WorldImageExtraction) |
| **Evolution Method** | Cron three stages → six-dimensional statistical scoring | Real-time LLM CRUD integration (INSERT/UPDATE/SKIP/DELETE) |
| **Evolution Cycle** | Several days | Minutes (completed at the end of the current dialog round) |
| **Deduplication** | Jaccard literal similarity | Vector approximation + exact match + LLM semantic judgment |
| **Conflict Handling** | Natural elimination based on statistical scoring | LLM explicitly identifies conflicts and makes decisions |
| **Time Decay** | 14-day half-life (Dreaming) + 30-day half-life (optional on the retrieval side) | Personal facts Evergreen (no decay), world events pruned according to strategy |
| **Storage Backend** | Markdown + SQLite/QMD | LanceDB (vector ANN + FTS + scalar index) |
| **Recall Method** | Single-channel memory_search | Hybrid recall (complementary multi-channels) |
### Self-Evolving Memory Pipeline: Not Just Remembering "What the User Said," but Also "What the AI Learned"

The RDSClaw plugin extracts three types of self-evolving memory from Assistant messages:

| Category | Meaning | Example |
|------|------|------|
| **learnings** (Best Practices) | Reusable behavioral rules summarized by AI | “Restart the service before going live to make the new code effective” |
| **errors** (Error Experiences) | Mistakes made by AI and patterns to avoid | “Do not assume X; always check Y first” |
| **feature_requests** (Behavioral Requests) | User expectations and constraints on AI behavior | “Confirm before deletion; do not execute directly” |

**Extraction Method**: LLM extraction (default, structured output of `{category, text, importance}` arrays, up to 5 items per round) or regular expression extraction (lightweight, keyword patterns like `学习：`, `错误：`). After vector deduplication (similarity ≥ 0.92 is considered nearly duplicate), the extracted memories are stored in LanceDB and recalled and injected into the system context during the `before_prompt_build` stage of subsequent conversations.

### LoCoMo10 Evaluation Results (Most Critical Data)

LoCoMo is the mainstream benchmark for evaluating the long-term memory capabilities of AI Agents, covering four major categories: factual queries, time-related reasoning, logical reasoning, and descriptive questions.

| Category | Type | OpenClaw Native | RDSClaw Plugin | Difference |
|------|------|-------------|------------|------|
| Category1 | Factual Query | 34.04% | 62.54% | **+28.50%** |
| Category2 | Time-Related | 57.01% | 67.07% | +10.06% |
| Category3 | Logical Reasoning | 43.75% | 65.35% | **+21.60%** |
| Category4 | Descriptive | 68.37% | 78.18% | +9.81% |
| **Overall** | All Categories | **58.18%** | **72.08%** | **+13.90%** |

**Three Key Interpretations**:

1. **Factual Query Improvement is the Largest (+28.50%)**: This is the core advantage of the dual pipeline + real-time CRUD integration—personal facts from users are structured and extracted for Evergreen storage, preventing loss due to insufficient statistical signals.

2. **Significant Improvement in Logical Reasoning (+21.60%)**: Hybrid recall (vector + BM25) and LLM semantic deduplication make the recall of relevant memories more complete, providing a richer context for reasoning.

3. **13.90 Percentage Points Improvement Without Changing the Underlying LLM**: Pure memory pipeline engineering optimization achieved nearly a 14-point improvement—this indicates that the quality of the Memory system is significantly underestimated in its contribution to the overall capability of the Agent.

### How to Reference in an Interview Scenario

> “The native memory system design of OpenClaw is very excellent—three-stage Dreaming, six-dimensional scoring, and full-chain auditability. However, from the LoCoMo10 evaluation data, the pure statistical signal + Cron periodic approach only achieves 34% accuracy in factual queries, which require precise memory. RDSClaw, through real-time pipelines + LLM CRUD integration + Evergreen permanent memory, increased this number to 62%—an improvement of nearly 100%. This highlights a key point: the weakest link in a Memory system is not the complexity of the technical solution, but the certainty of writing and promotion—whether it can ensure that what should be remembered is recorded and what should be updated is updated.”

---

# Three, High-Frequency Interview Questions + Intense Answers

## Q1. How Do Your Four-Layer Memory Architecture Correspond to the Academic Classification System (Episodic / Semantic / Procedural)?

### Main Answer Template
If I map the four-layer memory I designed to the classic three-part classification in cognitive psychology:
- **Index Layer**: It serves as the retrieval entry point, not directly corresponding to a specific type of memory, but it facilitates the timeline retrieval of Episodic and the semantic retrieval of Semantic.
- **Fact Layer**: Corresponds to Semantic Memory—stores stable facts, preferences, and constraints stripped of specific time and context.
- **Process Layer**: Corresponds to Procedural Memory—stores procedural knowledge on how tasks of this type are typically performed.
- **Archive Layer**: Corresponds to downgraded or expired Episodic / Semantic memories—no longer part of the main retrieval pathway, but retains historical traceability.

### Interviewer May Follow Up 1
**Why Did You Divide It into Four Layers Instead of Directly Using the Academic Tripartite Classification?**

#### Recommended Answer
Because the academic classification is an abstraction at the cognitive level, while the engineering system needs to address specific issues such as storage, retrieval, and eviction. The index layer does not have a direct counterpart in the academic classification, but it is essential in engineering—you don't want to scan the entire memory store every time you retrieve information. So, you can understand it as: the academic tripartite classification helps me understand the "types of memory," while the four-layer design helps me implement the "how to store and use memory."

### Interviewer May Follow Up 2
**Where Is the Boundary Between Episodic and Semantic Memory? When Does a Piece of Information Transition from Episodic to Semantic?**

#### Recommended Answer
When a piece of information abstracts from “an event that occurred in a specific conversation” to “a fact that can be used independently of the original context,” it transitions from episodic to semantic. During this transition, timestamps, specific wording, and the context at the time are stripped away, leaving only stable knowledge. The OpenClaw Dreaming system essentially performs the consolidation of episodic to semantic memory.

---

## Q2. Are You Familiar with MemGPT? What Are the Similarities and Differences Between It and Your Layered Memory?

### Main Answer Template
The core idea of MemGPT is to introduce the virtual memory mechanism of operating systems into LLM memory management—the context window is RAM, external storage is disk, and the model autonomously decides on page-in / page-out. The biggest difference between MemGPT and my four-layer memory lies in the **layering logic**: MemGPT layers based on access frequency and热度 (heat), while my four layers are based on information type and lifecycle. These two approaches are not mutually exclusive—in fact, they can be combined in engineering: hot data in the fact layer and process layer can be loaded on-demand using MemGPT-style page-in/page-out, while the index layer remains in the context to reduce retrieval latency.

### Interviewer May Follow Up
**Who Decides the Page-In/Page-Out in MemGPT? Can It Go Wrong?**

#### Recommended Answer
The LLM decides autonomously—it triggers memory read/write through function calls. This does introduce uncertainty: the model might fail to remember what it should or fail to read what it needs. Therefore, MemGPT is better suited as an engineering inspiration rather than a direct implementation. I prefer to view it as a design philosophy—**“context is limited, the memory system must actively manage what should be in the context”**—rather than a complete production-level solution.

---

## Q3. How Does the OpenClaw Dreaming System Work? What Inspiration Did It Give You?

### Main Answer Template
The OpenClaw Dreaming system uses a three-stage model to solve the problem of filtering short-term memory into long-term memory. I highly appreciate its core designs:
1. **Three-Stage Separation (Light/REM/Deep)**: Light stage handles intake and deduplication, REM stage performs pattern recognition, and only the Deep stage writes to long-term memory. This prevents all short-term signals from polluting long-term memory.
2. **Six-Dimensional Scoring + Three Thresholds**: A memory must be validated across time, across query contexts, and multiple times to be promoted. This fundamentally combats “one-off accidental memories.”
3. **Full-Chain Auditability**: All outputs are in Markdown, allowing humans to directly read and modify.
However, I have two observations:
- The six-dimensional scoring is entirely based on statistical signals (frequency, diversity, timeliness, etc.), without semantic importance judgment. A highly important but only once-mentioned piece of information like "peanut allergy" may not be promoted in the statistical scoring.
- Jaccard deduplication can only detect literal repetition and cannot capture semantic equivalence such as "user likes apples" and "user loves eating apples."

This is why I believe the ideal solution should be a combination of **statistical signals + semantic judgment**.

### Interviewer's Possible Follow-up Question 1
**Dreaming runs once every night at midnight, how do you handle timeliness information?**

#### Recommended Answer
This is indeed an inherent limitation of cron-based consolidation. The solution is to differentiate between "cold and hot channels": high-timeliness information should go through a real-time channel (such as user explicit requests to remember, preferences clearly updated in the conversation), while low-frequency but important pattern discovery should go through Dreaming. Not all memories need to wait for the cron.

### Interviewer's Possible Follow-up Question 2
**What is the essential difference between Dreaming and MORPHEUS?**

#### Recommended Answer
Dreaming addresses consolidation—filtering out what is worth remembering long-term from short-term signals. MORPHEUS addresses revision—whether the information already remembered is still valid for the current query. These are two different stages in the memory lifecycle: Dreaming guards at the "entrance," while MORPHEUS manages the state after the "entrance."

---

## Q4. What are the characteristics of Mem0, Zep, and HippoRAG? In which scenarios would you choose which?

### Main Answer Template
- **Scenarios for choosing Mem0**: When you need to quickly build a personalized recommendation or user profile, graph-enhanced entity relationship modeling is naturally suitable for "who the user is, what they like, and which contents they are associated with."
- **Scenarios for choosing Zep**: When time sensitivity is important and you need to trace "when and how user preferences evolved," a temporal knowledge graph is suitable for event chains and causal tracing.
- **Scenarios for choosing HippoRAG**: When tasks involve multi-hop reasoning and complex relationship understanding, PPR indexing captures indirect associations better than simple top-k retrieval.

### Interviewer's Possible Follow-up Question
**Why didn't you use these in KTClaw/TinyClaw?**

#### Recommended Answer
KTClaw and TinyClaw are both edge-side or enterprise scenarios, where deployment complexity and resource constraints determine that heavy external services cannot be directly used. I chose a more lightweight local solution—SQLite + FTS5 + Markdown files + rule/LLM-assisted structured layering. However, the design ideas of Mem0/Zep/HippoRAG (graph enhancement, temporal modeling, multi-hop retrieval) have been very helpful in my understanding of memory systems.

---

## Q5. If you were to design the Memory System for a C-end Agent on Xiaohongshu, from writing, consolidation, retrieval, updating to elimination, how would you design it?

### Main Answer Template
I would design a five-layer pipeline:

**First Layer: Writing Layer**
- User explicitly requests to remember → Real-time write to high-priority semantic memory
- High-frequency repeated patterns in conversations → Go through an offline consolidation pipeline similar to Dreaming
- One-time emotional expressions → Stay in episodic short-term storage, do not enter long-term memory

**Second Layer: Consolidation Layer**
- Borrow the Light→REM→Deep idea from OpenClaw Dreaming
- But add LLM semantic importance judgment (not just relying on statistical signals) to ensure that high-importance, low-frequency information like "peanut allergy" is not overlooked
- Timeliness information and persistent preferences go through different channels

**Third Layer: Retrieval Layer**
- Not to push the entire user profile into the context every time
- But to perform semantic matching based on the current query, retrieving only the most relevant segments of memory
- Hybrid recall: vector semantics + BM25 exact match + metadata filtering (time, type, confidence)

**Fourth Layer: Update Layer**
- Preference updates are not simple overwrites but involve timestamp-based state management: current valid version + historical versions + reason for change
- Contradictory information is not hard-coded to one side but recorded as multiple versions + source credibility + time, allowing for weighted retrieval

**Fifth Layer: Elimination Layer**
- Not direct deletion, but borrowing the retrieval-state routing from MORPHEUS: downweighting, archiving, and retaining audit trails
- Privacy-sensitive information should provide user-controllable explicit deletion

### Interviewer's Possible Follow-up Question
**If you have implemented a four-layer system in KTClaw, what would be the most critical changes for Xiaohongshu, which faces tens of millions of users?**

#### Recommended Answer
The most critical change is transitioning from a single-machine SQLite storage to a distributed solution, but the **tiered design concept remains unchanged**. Additionally, in a C-end scenario, privacy boundaries and cold start are two new hard constraints: which information must absolutely not be stored, and how to ensure a good user experience when new users have no history. These issues are less prominent in enterprise scenarios.

---

## Q6. How do you solve the cold start problem in memory systems? What do you do when a new user has no historical data?

### Main Answer Template
The cold start problem cannot be solved by the memory system itself but requires a strategy of "initial short-term understanding followed by gradual long-term profiling." Specifically, it can be divided into three layers:
1. **Session-level reasoning**: In the first few conversations with a new user, the Agent primarily relies on the current conversation to understand the intent, without rushing to write long-term memory.
2. **Lightweight preference detection**: Naturally establish initial preference hypotheses through follow-up questions or behavioral signals in the conversation, but do not hard-code them into the profile.
3. **Progressive writing**: Only when a preference or fact is verified multiple times (across sessions, across queries) does it get upgraded from a session-level hypothesis to long-term memory.

In the enterprise scenarios of KTCClaw and TinyClaw, the cold start problem is less severe because users typically work within a fixed task domain; however, the C-end scenario of Xiaohongshu is completely open, so during the cold start, it is better to be conservative—no writing is better than writing incorrectly.

---

## Q7. What is the essential difference between Titans' Neural Memory and external memory systems?

### Main Answer Template
Titans is an architecture proposed by Google in 2025—adding an independent neural memory module to the standard Transformer's attention mechanism. The essential difference is that MemGPT/vector databases are "external memory" systems—memories are stored outside the model, and the model retrieves them. Titans' neural memory is an "embedded memory" system—memories are directly encoded in the model weights and are read through forward propagation.

The advantages of external memory are nearly infinite capacity, explainability, and editability; the disadvantages are retrieval latency and unstable retrieval quality. The advantages of embedded memory are fast read speed and deep integration with inference; the disadvantages are capacity limitations based on model size and the inability to directly edit.

During the interview, you can explain it this way:
> "The direction represented by Titans is to enable the model to learn how to manage memory—deciding when to write based on a surprise-based mechanism and storing long-term knowledge through a persistent memory module. This is not a replacement for external vector databases but addresses different problems: Titans solves 'how the model internally remembers dependencies across paragraphs,' while vector databases solve 'how the model accesses external knowledge.' In my KTClaw architecture, both approaches are reflected—fact recall within the context goes through retrieval, and stable preferences across sessions are injected through MEMORY.md."

---

## Q8. What are the similarities and differences between the atomicization of OmniMem's MAU and your memory tiering?

### Main Answer Template
Both emphasize the need for structured memory, but the granularity is different. OmniMem's MAU is fine-grained atomicization—each memory is broken down into the smallest units (semantic vector + entity label + timestamp + type + confidence), and retrieval propagation is performed on the MAU-granularity association graph. My four-tier memory is coarse-grained tiering based on information type and lifecycle—index/facts/processes/archives.
They complement each other — the four layers answer "which category does this information belong to, when should it be loaded, and when should it be discarded," while MAU answers "how should this information be organized internally to ensure accurate retrieval."

> "OmniMem has inspired me: the layered approach addresses storage strategy issues, while the atomic approach addresses retrieval accuracy issues. If I were to design a C-end Memory for Xiaohongshu in the future, I would consider introducing MAU-style atomization within the four-layer framework—especially for semantic memory related to user profiles and preferences, which requires MAU-level fine-grained management to support cross-modal retrieval."

---

## Q9. How do you view the +13.90% improvement of RDSClaw on LoCoMo10? What is the most important source of improvement?

### Main Answer Template
The +13.90% figure itself is not astonishing, but the key is that it was achieved **without modifying the underlying LLM**, purely through memory pipeline optimization. This indicates that the engineering quality of the Memory system has been seriously underestimated in terms of its contribution to the overall capabilities of the Agent.

The most significant improvements come from three aspects:
1. **Write Determinism (Fact Query +28.50%)**: RDSClaw's real-time structured extraction replaces the Agent's free writing—automatically triggered at the end of each dialogue round, not dependent on the Agent's autonomous judgment. This is the largest source of improvement.
2. **Semantic Deduplication Replacing Jaccard Deduplication**: The native system's literal deduplication cannot handle the semantic equivalence of "the user likes apples" and "the user loves apples," leading to multiple versions of the same fact existing in the system and interfering with each other during retrieval.
3. **Evergreen Without Decay**: Core user facts (preferences, identity, allergy information) are not affected by time decay—the native system's 14-day half-life causes infrequent but important information to be incorrectly discarded.

You can say this during the interview:
> "This +13.90% made me realize: the weakest link in the Memory system is not the complexity of the technical solution, but the determinism of writing and promotion—whether it can ensure that 'what should be remembered is remembered, and what should be updated is updated.' This is a recurring issue I considered when designing the layered memory in KTClaw—each layer not only defines 'what to store' but also 'who writes it, how to verify it, and how often to update it.'"

---

## Q10. What are the similarities and differences between the self-evolving memory pipeline (extracting learnings/errors from Assistant messages) and Hermes' Skills loop?

### Main Answer Template
Both aim to make the Agent "remember" more—remember not only what the user said but also what it learned. However, the mechanisms are different:
- **Hermes Skills Loop**: Relies on backend review of the Agent's complete execution trace using an LLM to determine "whether it is worth solidifying as a Skill," creating procedural knowledge in Markdown format.
- **RDSClaw Self-Evolving Memory**: Structured extraction of learnings/errors/feature_requests from Assistant messages at the end of each dialogue round, stored in a vector database, and recalled and injected in subsequent sessions.

The differences are:
- Hermes is heavier—it requires reviewing the entire execution trace of the Agent, and the quality judgment depends on the LLM.
- RDSClaw is lighter—it is triggered at the end of each dialogue round and does not affect user interaction.
- Hermes produces Skills (procedural knowledge), while RDSClaw produces learnings (experience snippets)—the former is more structured but has a higher generation cost, the latter is lighter but less organized.

> "These two modes can actually be combined: lightweight real-time extraction in the RDSClaw style for initial screening, and offline in-depth review in the Hermes style for refinement. In TinyClaw, I took a middle ground—using IB filtering + Verifier verification to ensure quality, without relying on the Agent's subjective judgment."

---

# Four, High-Frequency Follow-Up Questions

## A. Academic Classification and Framework
1. What are Episodic / Semantic / Procedural Memory? What do they correspond to in your project?
2. What are the differences between the Consolidation (consolidation) and Revision (revision) of Memory?
3. What is the boundary between Declarative Memory and Procedural Memory in your system?
4. Why can't a single vector database solve all memory problems?
5. How does the decision loop in the CoALA framework correspond to your Agent loop?

## B. Industrial Solution Comparison
6. Who decides the page-in/page-out in MemGPT? What are the risks?
7. Why does OpenClaw Dreaming need three thresholds instead of one?
8. What are the respective advantages of Mem0's graph memory and your four-layer memory?
9. What are the differences between Zep's temporal knowledge graph and a regular knowledge graph?
10. What are the differences between HippoRAG's PPR index and traditional top-k retrieval?
11. What are the core trade-offs between Titans' Neural Memory and external memory?
12. What are the practical values of OmniMem's MAU atomization and AutoML search?

## C. Memory Engineering
13. Which of the following is most likely to cause problems: writing, consolidation, retrieval, updating, or discarding?
14. How do you handle conflicting information? What if different sources say different things at different times?
15. When user preferences are updated, should the old preferences be deleted or downgraded?
16. How often should memory consolidation be done? What are the issues with cron-style periodic consolidation?
17. Should you choose Milvus or Qdrant for your vector database? Why is SQLite + FTS5 more reasonable on the client side?
18. What is the essential advantage of RDSClaw's real-time pipeline compared to the native cron pipeline?

## D. Narrative Connection
19. How do you connect your four-layer memory + MORPHEUS + procedural memory + Dreaming into a coherent narrative?
20. If the interviewer asks you to summarize your understanding of Agent Memory in one sentence, what would you say?

---

# Five, How to Connect with Your Projects (The Strongest Narrative Line in Interviews)

> "The initial problem I encountered in KTClaw was context overflow in long conversations and forgetting across sessions. My solution was to create a four-layer hierarchical memory system—index, facts, processes, and archives. Essentially, this organizes memory according to the information lifecycle rather than dumping everything into the context. During this process, I realized that merely 'organizing information' was not enough—many memories, though stored, had expired and were still polluting current retrievals. This is the problem MORPHEUS aims to solve: not to remember more, but to learn when a memory should no longer appear in current retrievals. Meanwhile, in TinyClaw, I explored further—not just managing factual memory but also solidifying the execution traces of successful tasks into procedural memory, allowing the Agent to transition from 're-searching every time' to 'prioritizing the reuse of verified processes.' These three projects together have given me a more comprehensive perspective on Agent Memory: short-term to long-term requires consolidation, long-term internal requires revision, factual memory and procedural memory need hierarchical management, and all of this, in a C-end scenario, must also consider privacy, cold start, and distributed storage constraints."

---

# Six, Finally: To What Extent Should Memory Preparation Be Considered Truly Ready?

## You Must Do at Least 10 Things
1. **Be able to explain the definitions and corresponding positions in your project for Episodic / Semantic / Procedural Memory**
2. **Be able to clearly explain the three stages + six-dimensional scoring + three thresholds of OpenClaw Dreaming, and critically point out its limitations**
3. **Be able to explain the core differences and applicable scenarios of Mem0 / Zep / HippoRAG / MemGPT**
4. **Be able to explain the core ideas of at least 3 key papers from recent years: MemoryLLM, WISE, Titans, OmniMem**
5. **Be able to explain the decision loop in the CoALA framework and its correspondence to your Agent loop**
6. **Be able to explain the practical value of OmniMem's MAU atomization and AutoML search**
7. **Be able to explain the principles for handling memory conflicts and updates: not overwriting, but managing states with timestamps**
8. **Be able to draw a hierarchical storage solution: hot KV + warm vector database + cold archive**
9. **Be able to explain the differences and root causes between RDSClaw and native OpenClaw on LoCoMo10 (+13.90%, fact query +28.50%)**
10. **Be able to connect the four-layer memory + MORPHEUS + procedural memory + Dreaming + CoALA into a complete narrative line**
## 5 Statements to Impress Your Interviewer
1. **"I understand that Agent Memory is not just about storage, but a combination of consolidation + revision + retrieval-state routing—knowing what to store, what to forget, what to devalue, and what to retrieve."**
2. **"Fact Memory answers 'what,' while Procedural Memory answers 'how.' The two cannot be merged into the same storage and retrieval logic."**
3. **"The three-stage, six-dimensional scoring of OpenClaw Dreaming is an excellent pipeline design, but I believe the limitation of purely statistical signals is that they cannot capture semantic importance. The data from LoCoMo10 also verifies this—fact query accuracy doubled after incorporating LLM semantic judgment and real-time structured extraction."**
4. **"Titans and OmniMem represent two different future directions: Titans aim to encode memory into the model internally, while OmniMem aims to manage memory using AutoML. However, I believe the most practical path in the short term is: structured hierarchy + deterministic writing + hybrid recall."**
5. **"MAU atomization + CoALA decision loop + real-time CRUD integration—this combination, in my view, represents the optimal architecture for production-level Agent Memory in 2026."**