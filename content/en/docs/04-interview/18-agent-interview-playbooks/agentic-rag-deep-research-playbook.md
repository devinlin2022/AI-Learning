---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - RAG
  - Agent
---
# Agentic RAG / Deep Research Comprehensive Preparation Guide (Supplementary Module Edition)
> **Purpose of this guide**: Specialized review materials for AI Agent job hunting and interview preparation, to supplement the question bank and project presentation materials of AgentGuide.
> Content is based on public materials, project retrospectives, and engineering methodology, and is recommended to be combined with your own real project experiences for selection and modification.

---
## Objective: Thoroughly understand the concepts and implementation of RAG evolution, Agentic RAG, and Deep Research

> Usage recommendation: This document corresponds to Section 8 of Agentic RAG / Deep Research in the file `面试备战手册_补充模块.md`. Comprehensive absorption:
> 1. Tongyi DeepResearch technical report: End-to-end training framework for Agentic, 30.5B parameters
> 2. AgenticRAGTracer learning notes: Hop-aware benchmark, six-step data construction pipeline
> 3. Harness 101 multi-round Loop chapter: Deep Research as a natural extension of multi-round ReAct
> 4. Section 8 of the supplementary module: Four-generation evolution path of RAG

---

# 1. Overview: How Interviewers Will Approach Agentic RAG

Agentic RAG is a core requirement (Agentic Search) in JDs and also a relatively weak explicit experience item on your resume. Interviewers will approach this from three angles:

1. **Conceptual Level**: What is the essential difference between Agentic RAG and traditional RAG? Be able to articulate the four-generation evolution: Naive → Advanced → Modular → Agentic
2. **Mechanical Level**: How does self-reflection in Self-RAG get triggered? How does error correction in CRAG work? How is the end-to-end training framework implemented in Tongyi DeepResearch?
3. **Application Level**: How would you design Agentic Search for Xiaohongshu? What are the fundamental differences compared to general search engines like Perplexity?

---

# 2. Core Knowledge Framework

## 1. Four-Generation Evolution of RAG

You must be able to explain this evolution path in one breath during the interview.

```
Naive RAG (2023) → Advanced RAG (2024) → Modular RAG (2025) → Agentic RAG (2025-2026)
```

### First Generation: Naive RAG
- **Process**: query → embed → retrieve top-k → stuff into context → generate
- **Characteristics**: Single-round, no inference, no judgment. Treat retrieval as a one-step process.
- **Typical Issues**:
  - Poor retrieval quality leads to poor generation
  - Simple questions that don't require retrieval are still searched (wasting resources)
  - No secondary retrieval when initial results are insufficient

### Second Generation: Advanced RAG
- **Additions**: Query rewriting (improving recall), reranking (improving precision), hybrid search (combining retrieval methods)
- **Essence**: Still a linear pipeline, but each step is improved.
- **Limitations**: Components are static—rewrite, retrieve, then rerank, without adjusting strategies based on intermediate results.

### Third Generation: Modular RAG
- **Additions**: Each component can be independently replaced (retriever / reranker / generator / query planner). You can switch embedding models, vector databases, or rerankers.
- **Essence**: Engineering modularity, but the logical flow is still predefined.

### Fourth Generation: Agentic RAG
- **Core Changes**: The Agent autonomously decides **whether to retrieve, what to retrieve, when to stop, whether to perform a secondary retrieval, and whether the retrieval results are sufficient**.
- **Three Key Terms**: **Autonomous Planning** (plan the search), **Autonomous Reflection** (reflect on results), **Autonomous Correction** (correct bad retrievals).
- **Fundamental Difference from Previous Generations**: The previous generations are pipelines, while this generation is **the Agent driving the retrieval process**.

### One-Sentence Explanation (Must Memorize for Interviews)
> "Naive RAG is 'search once and answer', Advanced RAG is 'search more accurately and then answer', Agentic RAG is 'whether to search, how many times to search, what to search, and whether the search is sufficient—all decided by the Agent itself'."

---

## 2. Differences Between Naive RAG, Traditional Search, and Agentic Search

Interviewers might ask, "What is the difference between Agentic Search and traditional search?" You need to clearly distinguish between the three.

| Dimension | Traditional Search | RAG | Agentic Search |
|-----------|-------------------|-----|---------------|
| **Execution Mode** | query → ranking → results | query → retrieve → generate | query → understand intent → plan search strategy → multi-step search → information integration → inference validation → answer |
| **Rounds** | Single round | Single round retrieval + generation | Multi-round, with planning and correction |
| **Who Makes Decisions** | Search engine (TF-IDF/BM25/learning-to-rank) | Fixed retrieve-then-generate logic | **Agent autonomously makes all search decisions** |
| **Error Correction Ability** | None | None | Yes—retrieves with different keywords/strategies if the initial search is insufficient |
| **Typical Products** | Google, Baidu | Early ChatGPT + retrieval | Perplexity, Tongyi DeepResearch, Gemini Deep Research |

---

## 3. Five Core Design Patterns of Agentic RAG

| Pattern | Core Mechanism | One-Sentence Explanation | Relevance to You |
|---------|----------------|-------------------------|------------------|
| **Adaptive Retrieval** | The Agent decides whether retrieval is needed (directly answers simple questions) | "Don't force a search if it's not needed" | TinyClaw's Skill hit skips RAG |
| **Self-RAG** | The model self-assesses retrieval and answer quality, deciding whether to re-retrieve | "Evaluate the search results after retrieval" | Similar to your uncertainty gating approach |
| **Corrective RAG (CRAG)** | Automatically triggers corrective retrieval when retrieval results are of poor quality | "Re-retrieve if the search is incorrect" | Consistent with the error correction logic in GoAfar |
| **Multi-Step Retrieval** | Step-by-step retrieval, with subsequent steps based on previous results | "Search A to determine the next step B" | Multi-step tool invocation in GoAfar |
| **Graph RAG** | Retrieval based on knowledge graphs | "Search not just documents, but relationships" | Knowledge graphs in AgentGuide |

### Detailed Mechanism of Self-RAG (Must Memorize)
Self-RAG inserts special reflection tokens at each generation step:
- `[Retrieve]`: Retrieval is needed, ∴ trigger retrieval
- `[NoRetrieve]`: Retrieval is not needed, directly generate
- `[Relevant]`: Retrieval results are relevant
- `[Irrelevant]`: Retrieval results are irrelevant, ∴ need to re-retrieve
- `[Supported]` / `[PartiallySupported]` / `[Unsupported]`: Degree to which the generated content is supported by retrieval results
This is essentially about **real-time self-quality assessment during the generation process**.

### Detailed CRAG Mechanism (Must-Know)
1. Retrieval → Evaluate quality using retrieval evaluator
2. If quality is good (≥ confidence threshold) → Use directly
3. If quality is poor (< confidence threshold) → Trigger web search to supplement
4. If still insufficient → Use "knowledge refinement" to extract the most relevant content from mixed results

---

## 4. Tongyi DeepResearch: An End-to-End Agentic Deep Research Training Framework

This is one of the most systematic technical reports on Deep Research for the 2025-2026 period, useful for interviews to demonstrate your understanding of "how to train an Agent to perform deep research."

### 4.1 Core Positioning

Tongyi DeepResearch is not just "adding a search tool to a general LLM," but rather an **Agentic language model** specifically designed for **long-term, deep information retrieval and research tasks**.

### 4.2 Training Framework: Training in Agentic + Post-Training

| Stage | What to Do | Key Design |
|------|--------|---------|
| **Agentic Mid-Training** | Continue pre-training on a large amount of agent interaction data | Teach the model the basic behavior patterns of agents |
| **Agentic Post-Training** | SFT + RL (GRPO) | Teach the model to plan, search, and integrate in deep research scenarios |

### 4.3 Data Synthesis: Fully Automated, No Manual Annotation

This is the most noteworthy aspect of Tongyi DeepResearch—**its training data synthesis is fully automated**:
- Highly scalable data synthesis pipeline
- Covers data needs for all training stages
- Builds customized environments for each training stage (ensures stable and consistent interaction processes)

### 4.4 Model Architecture and Performance

- 30.5 billion total parameters, with only 3.3 billion activated per token (MoE architecture)
- Excellent performance on multiple Agentic deep research benchmarks such as BrowseComp, GAIA, FRAMES, WebWalkerQA, and xbench-DeepSearch
- Proves that an **Agentic model specifically designed for deep research** can outperform the combination of a "general large model + search tool"

### How to Use in Interviews
> "The core proof of Tongyi DeepResearch is that deep research capabilities cannot be obtained simply by adding a search tool to a general LLM. Instead, they require training in Agentic and post-training, allowing the model to learn 'when to search, what to search for, how much is enough, and how to integrate the information found.' This aligns with my experience at GoAfar—search is not a primitive capability but a behavior that needs to be trained."

---

## 5. Product Form of Deep Research

### Core Process
```
User asks a question → Agent understands intent + clarifies → Develops a research plan → Multiple rounds of search →
Cross-verification of information → Structured integration → Generates a research report
```

### Relationship with Agentic RAG
- Agentic RAG emphasizes **intelligent decision-making during the retrieval process**: adaptive, multi-strategy, and error-correcting
- Deep Research emphasizes **research depth**: multiple rounds, multiple sources, cross-verification, and long reports
- The relationship is inclusive: Deep Research is the ultimate application of Agentic RAG in the "deep research" scenario

### Perplexity vs. Xiaohongshu Agentic Search

| Dimension | Perplexity | Xiaohongshu Agentic Search |
|------|-----------|---------------------|
| **Information Source** | Web pages across the internet | Xiaohongshu UGC notes + comments + external fact API |
| **Content Characteristics** | Structured news/encyclopedias/documents | Highly subjective, multi-modal, lifestyle-dense |
| **Core Challenges** | Too much information, timeliness | Separation of subjectivity vs. objective facts, varying UGC quality |
| **Differentiated Advantages** | Broad coverage | Lifestyle details + community semantics + personalization |

---

## 6. Key Technical Points Related to Deep Research

### 6.1 Search Strategy Planning (Search Planning)

The Agent cannot just search randomly. A key technology in Deep Research is **explicit planning of search strategies**:
- Break down complex user questions into multiple search sub-goals
- Determine the search keywords and expected information types for each sub-goal
- Distinguish between "must be precisely matched" and "can be loosely explored" dimensions

### 6.2 Information Cross-Verification (Cross-Verification)

Single-source information is unreliable. Deep Research needs to perform cross-verification across multiple independent sources:
- For factual information (prices, operating hours, locations), use multiple sources to corroborate
- For inconsistent information, reduce confidence or mark as "uncertain"
- For unverifiable information, clearly inform the user "the following information comes from a single source and has not been verified"

### 6.3 Long-Context Information Organization

A single Deep Research task may generate dozens of search rounds and tens of documents in context. Information organization is crucial:
- Do not stuff all retrieval results into the context—only retain key evidence, key contradictions, and key conclusions
- Summarize intermediate search results in a structured manner
- The final output should be a valuable integrated conclusion for the user, not a log of the search process

---

# Three, High-Frequency Interview Questions + Intense Answers

## Q1. What are the core differences between Naive RAG, Advanced RAG, and Agentic RAG?

### Main Answer Template
Naive RAG involves a single search and then generates an answer. It treats all retrievals as a single step, so if the retrieval quality is poor, the generation quality will also be poor. Advanced RAG adds query rewriting, reranking, and hybrid search to make retrieval more accurate, but it is still a fixed linear pipeline—what to do first and what to do next is predetermined. The core leap in Agentic RAG is **transferring control of retrieval from the pipeline to the Agent itself**: the Agent decides whether to search, what keywords to use, how much is enough, whether the information is sufficient, and whether to change direction and search again. The first three generations are about "telling the model how to search," while the fourth generation is about "letting the model learn to search on its own."

---

## Q2. What are Self-RAG and CRAG? What are the differences between them?

### Main Answer Template
The core of Self-RAG is the insertion of reflection tokens during the generation process—`[Retrieve]`/`[NoRetrieve]`/`[Relevant]`/`[Irrelevant]`/`[Supported]`—to allow the model to assess in real-time whether retrieval is needed, whether the retrieval results are relevant, and whether the generated content is supported by evidence.

The core of CRAG is the retrieval evaluator + error correction loop: after retrieval, a lightweight evaluator first assesses the retrieval quality, and if the quality is insufficient, it automatically triggers a web search to supplement or "knowledge refinement."

The main difference: Self-RAG is "reflecting and acting during the generation process," while CRAG is "uniformly evaluating and correcting after retrieval." Self-RAG is more fine-grained but has a higher inference cost, whereas CRAG is lighter but only assesses during the retrieval stage.
## Q3. What is the fundamental difference between the end-to-end training framework of Tongyi DeepResearch and "General LLM + Search API"?

### Main Answer Template
The approach of "General LLM + Search API" is: giving a model that cannot search, attaching an external search tool, and then trying to use it during inference. This approach has two fundamental issues: first, the model has not been trained to understand that "searching is a means to solve problems," so it may fail to search when it should or search unnecessarily; second, the tool usage behavior is entirely driven by the prompt, which is unstable.

The approach of Tongyi DeepResearch is **end-to-end Agentic training**: Agentic Mid-Training allows the model to learn basic search-inference loop behaviors from a large amount of agent interaction data, while Agentic Post-Training uses SFT + GRPO to train the model to plan, execute, and integrate information in the context of deep research. The core difference: **search behavior is not an external add-on, but is trained into the model's weights.**

---

## Q4. What is the relationship between Agentic RAG and Deep Research?

### Main Answer Template
Agentic RAG is a broader umbrella concept—any RAG system that allows an Agent to autonomously decide on retrieval strategies can be called Agentic RAG. Deep Research is the ultimate application of Agentic RAG in the "deep research" scenario—it not only lets the Agent decide how to search but also requires multiple rounds, multiple sources, cross-verification, and long reports. In short: Deep Research is always Agentic RAG, but Agentic RAG is not necessarily Deep Research. For example, a simple "decide whether to retrieve and then answer a question" system is Agentic RAG, but not Deep Research.

---

## Q5. If you were to design Agentic Search for Xiaohongshu, where a user asks "What are some good Hunanese restaurants in Shanghai?"—please describe the core process.

### Main Answer Template
Traditional search would directly return a ranked list of notes about Hunanese restaurants. Agentic Search would:

1. **Intent Understanding and Decomposition**: Not just "search for Hunanese restaurants," but decompose it into—user is in Shanghai, wants Hunanese cuisine (authenticity is the key dimension), implicit need is "delicious" (requires real user reviews for validation), and may also care about spiciness, price, and wait times.

2. **Multi-step Search Planning**: First round to search for candidate restaurants, second round to search for real UGC reviews of each restaurant (not just ratings, but also specific descriptions), third round to search for operational status, wait times, and transportation information, fourth round to cross-verify the consistency of recommendations.

3. **Information Structuring**: Convert unstructured notes and comments into structured slots—restaurant name, average cost, spiciness level, wait time, whether recent reviews mention "authentic" and "delicious" frequency, and whether there are any recent negative reviews.

4. **Fact vs. Opinion Separation**: "Has spicy fish head" is a fact (can be cross-verified), "The best Hunanese restaurant in Shanghai" is an opinion (cannot be used as a fact). The Agent must explicitly distinguish between these two types of information.

5. **Personalized Ranking**: Combine with the user's historical preferences—if the user has saved notes with the "spicy" tag, the spiciness level will have a higher weight in the ranking.

6. **Final Presentation**: Not just a list of links, but provide "your recommendations + why they are recommended + the source of evidence for each recommendation + confidence level."

---

## Q6. Xiaohongshu's UGC content is highly subjective and of varying quality—what are the special challenges for designing Agentic Search?

### Main Answer Template
Three core challenges:

1. **High Mix of Facts and Opinions**: A note might say "This place is super delicious (opinion), has spicy fish head (fact), and costs 80 RMB per person (semi-fact, semi-subjective)." The Agent must handle these three types of information separately—facts can be cross-verified, opinions can only be used as references, and semi-facts need multi-source confirmation.

2. **No Unified Authoritative Source for Information Credibility**: Unlike news articles that have sources or encyclopedias that have editorial norms, the credibility of UGC is entirely dependent on content-level signals: content consistency, user historical behavior, whether multiple notes corroborate each other, and timeliness. The Agent needs to build its own credibility scoring system.

3. **Hotspot Bias**: Recommendations on Xiaohongshu often focus on a few popular shops, potentially ignoring truly delicious but less documented places. Agentic Search needs to consciously introduce an exploratory dimension—not just recommending the most popular, but also those with potential but less exposure.

---

## Q7. In the Deep Research scenario, how does the Agent determine when it has "searched enough"?

### Main Answer Template
Determining when "enough searching" has been done is one of the most core and challenging decisions in Agentic RAG. It cannot rely on a fixed number of searches or continue indefinitely. Several reasonable criteria include:

1. **Information Saturation**: The amount of new, effective information from recent search rounds is decreasing, and new documents are mostly repeating existing conclusions.
2. **Answer Confidence Threshold**: For verifiable facts (operational hours, price, location), the cross-verification standard has been met (at least 2 independent sources are consistent).
3. **Budget Exhaustion**: Hard limits—maximum number of search rounds, maximum token consumption, maximum time. This is a fallback, not the primary strategy.
4. **Agent's Active Judgment**: Train the Agent in the prompt to self-ask after each search step, "Is the current information sufficient to provide the user with a useful and accurate answer? What is still missing?"

---

# Four, High-Frequency Follow-Up Questions List

## A. RAG Evolution
1. What are the core changes in each of the four generations of RAG?
2. Why is the transition from Modular RAG to Agentic RAG considered a qualitative leap?
3. What is the fundamental difference between Agentic RAG and traditional search engines?

## B. Self-RAG / CRAG
4. What are the specific reflection tokens in Self-RAG, and what behaviors do they trigger?
5. How does the retrieval evaluator in CRAG work?
6. What scenarios are Self-RAG and CRAG each better suited for?

## C. Deep Research
7. What is the relationship between Deep Research and Agentic RAG?
8. How does the Agentic Mid-Training + Post-Training framework of Tongyi DeepResearch work?
9. How does the Agent determine when it has "searched enough" in the Deep Research scenario?
10. How is multi-source information cross-verified in the Deep Research scenario?

## D. Xiaohongshu Scenario
11. What are the three biggest special challenges of Agentic Search in the Xiaohongshu UGC scenario?
12. How do you handle the high mix of facts and opinions in UGC?
13. What is the biggest differentiation of Xiaohongshu Agentic Search compared to Perplexity?
14. If a restaurant recommended by your Agentic Search turns out to be not delicious—how do you close the loop?

## E. Alignment with Your Project
15. What are the similarities and differences between GoAfar's three-way recall and Agentic RAG's multi-source retrieval?
16. What is the relationship between TinyClaw's RAG-to-Skill and Adaptive Retrieval (skip retrieval if a Skill is hit)?
17. What is the relationship between Omni-Aware RAG's omni-routing and Agentic RAG's adaptive retrieval?
18. What is the value of AgenticRAGTracer's hop-aware benchmark for evaluating Agentic RAG?
---

# Five, Narrative Linking: The Strongest Agentic RAG Mainline in Interviews

> "My understanding of Agentic RAG is based on the four generations of RAG evolution. Naive RAG is the simplest form where a single search leads to an answer, Advanced RAG improves retrieval quality but the process remains fixed, the core change in Agentic RAG is transferring the control of retrieval from the pipeline to the Agent itself—where the Agent decides whether to search, what to search for, and when to stop. This aligns with the RAG-to-Skill approach I took at TinyClaw—the essence is to transition the Agent from 'searching every time' to 'prioritizing the reuse of verified search and invocation processes.'

> Deep Research is the ultimate version of Agentic RAG in deep research scenarios. The end-to-end training framework of Tongyi DeepResearch has given me the most inspiration—it's not about adding a search tool to a general LLM, but rather training the model through Agentic mid-training and post-training to learn the search-inference loop. This aligns with my experience at GoAfar: search is not an external capability but a behavior that needs to be trained.

> If applied to the Xiaohongshu scenario, the biggest challenge for Agentic Search is not the technical aspect of 'how to search,' but the information quality aspect of 'how to determine if the retrieved information is credible.' UGC content is a mix of facts and opinions, and the Agent must explicitly perform fact-opinion separation and information cross-verification. This is precisely where mechanisms like uncertainty estimation and EAB in Omni-Aware RAG are most valuable."

---

# Six, Finally: What Level of Preparation is Needed for Agentic RAG?

## You Need to Do at Least 6 Things
1. **Be able to explain the four generations of RAG evolution, summarizing the core changes of each generation in one sentence.**
2. **Clearly explain the core mechanisms and differences between Self-RAG and CRAG.**
3. **Describe the Agentic Mid-Training + Post-Training framework of Tongyi DeepResearch.**
4. **Design a complete Agentic Search process for Xiaohongshu (6 steps).**
5. **Explain the three unique challenges and solutions for Agentic Search in UGC scenarios.**
6. **Integrate GoAfar, TinyClaw, and Omni-Aware RAG into the Agentic RAG framework for explanation.**

## If You Want to Impress the Interviewer, You Should Proactively Say These 4 Things
1. **"The fundamental difference between Agentic RAG and traditional RAG is not in retrieval quality, but in retrieval decision-making—the first three generations are about 'telling the model how to search,' while the fourth generation is about 'letting the model learn to decide how to search.' "**
2. **"The biggest inspiration from Deep Research is the training philosophy of Tongyi DeepResearch—search is not an external tool, but a behavior that needs to be trained end-to-end. This is entirely consistent with my experience in planning the GRPO training route at GoAfar."**
3. **"The core challenge for Xiaohongshu Agentic Search is not technical, but related to information quality—UGC content is a highly mixed blend of facts and opinions, and the Agent must perform fact-opinion separation. This is not a retrieval problem, but an information credibility modeling problem."**
4. **"Determining when 'enough has been searched' is the most underestimated challenge in Agentic RAG. It cannot rely on a fixed number of results; it must combine information saturation, answer confidence, and budget constraints—this is true Agent judgment."**

---