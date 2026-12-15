---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Agent
---
# Data Pipeline Comprehensive Preparation Guide (Supplementary Module Edition)
> **Purpose of this guide**: Specialized review materials for job seekers and interview preparation for AI Agents, used to supplement the AgentGuide interview question bank and project presentation materials.
> Content is based on public resources, project retrospectives, and engineering methodologies, and is recommended to be adapted and modified according to your own real project experiences.

---
## Objective: Thoroughly understand the entire process from data synthesis methodology to quality assurance and the Agentic post-training closed loop

> Usage recommendation: This document corresponds to the fourth section on data synthesis in the "Interview Preparation Guide_Supplementary Module.md". The GoAfar guide already covers the details of generating and filtering GPT-4o teacher trajectories. This document fills in the gaps and focuses on:
> 1. **Comprehensive Methodology**: Self-Instruct / Evol-Instruct / Rejection Sampling / Constitutional AI / Distilabel
> 2. **Quality Assurance System**: Format validation, semantic validation, constraint validation, diversity checks, decontamination
> 3. **AgenticRAGTracer Six-Step Pipeline**: Complete data construction method from atomic QA to multi-hop QA
> 4. **DataFlow Framework**: Over 200 operators, 6 domain-specific pipelines, DataFlow-Agent
> 5. **Complete Chain from Small Data to Large-Scale Post-Training**
> 6. **Data Synthesis Migration for Xiaohongshu Scenarios**

---

# 1. Overview: How Interviewers Will Evaluate You on Data Synthesis

Data synthesis is the most critical infrastructure topic for post-training in 2025-2026. The "agentic post-training" mentioned in job descriptions heavily relies on high-quality synthetic data. Interviewers will evaluate you at three levels:

1. **Methodology Level**: What data synthesis paradigms do you know? What scenarios are Self-Instruct and Evol-Instruct suitable for? What is the role of Rejection Sampling in DPO/GRPO processes?
2. **Quality Assurance Level**: What criteria do you use to determine if a piece of synthetic data is usable? What do format validation, semantic validation, and constraint validation manage?
3. **What You Have Done**: The GPT-4o teacher trajectory generation in GoAfar and the LLM knowledge extraction in AgentGuide are both examples of data synthesis. Can you clearly explain your own quality control process?

---

# 2. Core Knowledge Framework

## 1. Six Major Methodologies for Data Synthesis

### 1.1 Self-Instruct

**In a Nutshell**: Starting from a small set of seed examples, use an LLM to automatically generate new instruction-response pairs.

**Core Process**:
1. Prepare 175 seed tasks (covering various task types)
2. Randomly select 8 tasks from the task pool as few-shot examples each time
3. LLM generates new instruction + response
4. Use ROUGE-L for deduplication + heuristic rules for filtering
5. Add qualified pairs to the task pool and continue iterating

**Suitable Scenarios**: Cold start phase where a large amount of diverse instruction data is needed

**Relevance to You**: The "LLM automatic extraction of high-frequency knowledge points" in the AgentGuide project is a simplified version of the Self-Instruct approach—starting from existing interview experience data, the LLM extracts and generates structured knowledge points.

### 1.2 Evol-Instruct (WizardLM)

**In a Nutshell**: Instead of generating new instructions from seeds, evolve the complexity of existing instructions.

**Two Evolution Directions**:
- **In-Depth Evolving**: Deepen—add constraints, steps, reasoning depth, and input complexity
- **In-Breadth Evolving**: Broaden—generate new instructions on different topics

**Core Value**: Addresses a key issue with Self-Instruct—simply generating from seeds can collapse into a simple task distribution. Evol-Instruct uses human-designed evolution templates to increase the difficulty of instructions.

**Suitable Scenarios**: Scenarios requiring high-quality complex instruction data, especially for reasoning and mathematics.

### 1.3 Rejection Sampling

**In a Nutshell**: Sample multiple responses from the SFT model and select the best one using a reward model or verifier.

**Core Process**:
1. Sample K responses for each prompt using the current policy model (K is typically 4-16)
2. Score the responses using a reward model / verifier / LLM judge
3. Retain only the highest-scoring response (or positive-negative sample pairs)
4. Use high-quality positive samples for SFT, and positive-negative pairs for DPO

**Position in the GRPO Process**: GRPO itself is a form of online rejection sampling—sample G responses for each prompt, compare within the group, and select the best. Rejection Sampling is more offline and batch-oriented.

### 1.4 Constitutional AI

**In a Nutshell**: Use a set of rules (constitution) to guide the LLM to self-criticize and correct its output, without relying on human annotations.

**Core Process**:
1. **Supervised Phase**: Guide the LLM to self-criticize initial responses → correct → use the corrected version for SFT
2. **RL Phase**: Use constitution principles for AI feedback (not human preferences) to train a preference model

**Applicable Scenarios**: Scenarios requiring alignment but with high annotation costs. Anthropic's RLHF uses CAI to replace human preference annotations.

### 1.5 Distilabel

**In a Nutshell**: An open-source framework for automating the generation of SFT/DPO training data.

**Features**: Provides a standardized pipeline abstraction, allowing the combination of LLM generation, filtering, scoring, deduplication, and other steps. Reduces the engineering cost of building a data synthesis pipeline from scratch.

### 1.6 DataFlow

**In a Nutshell**: A unified data preparation framework proposed by Peking University, featuring nearly 200 reusable operators covering six domains: text, mathematics, code, Text-to-SQL, Agentic RAG, and knowledge extraction.

**Key Capabilities**:
- Modular and composable at the operator level
- Pipeline API similar to PyTorch style
- DataFlow-Agent: Automatically converts natural language specifications into executable pipelines
- Continuously improves downstream model performance in six domains

### Essential Comparison Table

| Method | Core Idea | Output Type | Best Suited For |
|--------|-----------|-------------|----------------|
| Self-Instruct | Seed → LLM generates new instruction | SFT data | Cold start, diversity |
| Evol-Instruct | Rewrite existing instructions to increase complexity | SFT data | Increasing task difficulty |
| Rejection Sampling | Sample multiple → select the best | SFT/DPO data | Quality filtering |
| Constitutional AI | Rule-guided self-criticism and correction | Alignment data | Low-cost alignment |
| Distilabel | Standardized pipeline | SFT/DPO data | Engineering efficiency |
| DataFlow | Over 200 operators in a unified framework | All types | Large-scale standardization |
---

## 2. Quality Control of Data Synthesis: Five Lines of Defense

This is the part interviewers care about the most—not "how much data you generated," but "how you ensure data quality."

### Line of Defense One: Format Validation
- Whether the JSON for tool calls is valid
- Whether parameter types match the schema
- Whether required fields are complete
- Whether the output format meets expectations (e.g., ShareGPT format)

### Line of Defense Two: Semantic Validation
- Whether the generated trajectories are logically consistent (e.g., not checking restaurant A at the beginning and then recommending restaurant B)
- Semantic alignment between instruction and response
- Coherence of intermediate reasoning steps

### Line of Defense Three: Constraint Validation
- For verifiable tasks, use a verifier for direct validation (this is a unique advantage of GoAfar—OR-Tools validate route feasibility)
- Mathematical problems use answer matching validation
- Code generation uses test case execution results for validation

### Line of Defense Four: Diversity Check
- Prevent data collapse: all generated samples should not follow the same path
- Metrics: embedding clustering coverage, n-gram diversity, task type distribution
- Practices: periodically check the distribution of generated samples, and adjust the prompt or seed if they are concentrated in a few categories

### Line of Defense Five: Decontamination
- Ensure the test set does not leak into the training set
- n-gram overlap detection
- Compare and deduplicate answers with public benchmarks
- Time slicing (use data before the model's release date for training)

### Interview Script
> "Quality control is not a one-step process, but five lines of defense that run throughout the data synthesis pipeline. From the most basic format validation, to semantic and logical consistency checks, to constraint validation and diversity monitoring—each line of defense is transforming 'LLM random sampling' into 'reliable training data.'"

---

## 3. AgenticRAGTracer's Six-Step Data Construction Pipeline

This is the benchmark practice for data synthesis in the Agentic RAG domain in 2026. Cite it in interviews to demonstrate your deep understanding of how to create high-quality synthetic data.

### Complete Six-Step Pipeline

```
Step 1: Initial Data Filtering     ← Ensure diversity & avoid overlap with existing benchmarks
   ↓
Step 2: Atomic QA Generation       ← LLM generates atomic QA from a single document
   ↓
Step 3: Atomic QA Filtering        ← Heuristics + dual LLM validation
   ↓
Step 4: MultiHop QA Generation     ← "Chain answers to documents" to generate multi-hop QA
   ↓
Step 5: MultiHop QA Filtering      ← Semantic/logical review + necessity/solvability triple check
   ↓
Step 6: Final Filtering & Human    ← Wikipedia SPARQL disambiguation + independent review by three people
```

### Core Design Insights

**1. Rules for Generating Atomic QA (Step 2)**
- Atomicity (Atomicity): Each QA focuses on a single indivisible fact
- Verifiability (Verifiability): The answer must be a number/date/unique entity name
- Time Specificity (Time Specificity): Time-sensitive information must include the specific year
- Answer Uniqueness (Answer Uniqueness): The question must be specific enough to have a unique answer

**2. Three-Layer Filtering for Atomic QA (Step 3)**
- (a) Heuristics: discard answers that are too long (≥10 tokens), contain and/or/& or are purely numerical
- (b) LLM Necessity Validation: can the model answer without the document? If it can, discard (to avoid parameter knowledge shortcuts)
- (c) LLM Solvability Validation: can the model answer with the document? If it cannot, discard (the question is ambiguous or the document is insufficient)

→ **Only QA pairs that cannot be answered without the document but can be answered with the document are retained**

**3. Multi-hop Generation—Chaining Answers to Documents (Step 4)**
Core idea: use the answer from the previous step as a retrieval query → retrieve new documents → generate new atomic QA from the new documents → merge into multi-hop QA

**4. Dependency Irreducibility—The Strictest Validation (Step 5)**
Enumerate all subsets with one document missing, and check if the model can still answer correctly. **If any combination can answer correctly, it means the removed document is not necessary, and the question is discarded.**

### How to Use in Interviews
> "The data construction method of AgenticRAGTracer has greatly inspired me. Its core idea is that high-quality multi-hop reasoning data is not pieced together, but is constructed step-by-step from atomic facts through rigorous validation. Each step has dedicated filtering—cannot answer without the document, must be able to answer with the document, and must not be able to answer if any document is removed. This 'step-by-step validation' approach is similar to the adversarial distractor method I used in GoAfar—data is not determined at the generation stage, but at the validation stage."

---

## 4. The Complete Chain from Data Synthesis to Agentic Post-Training

### Standard Pipeline
```
Seed data → Teacher model generates trajectories → Quality filtering (five lines of defense) → SFT training →
Sampling generates responses → Reward Model / Verifier scoring → Construct preference pairs →
DPO / GRPO training → Evaluation → Collect failed cases for feedback → Next round of data synthesis
```

### Your Actual Pipeline in GoAfar
```
POI data (127,978) + user behavior (38,580) → GPT-4o teacher agent generates correction trajectories →
Format + semantic + OR-Tools constraint validation → SFT (1,774 items) → DPO (300 pairs) → GRPO (1,754 items)
```

Interview Script:
> "In GoAfar, I followed the path of 'verifiable rewards + teacher trajectories + GRPO.' Because OR-Tools perform constraint validation, the biggest advantage in data synthesis is the verifiability of each trajectory—not relying on human judgment of quality, but directly using the solver to validate whether the route meets the constraints. This closed loop is more reliable than pure LLM-as-judge because the verifier is deterministic."

---

# Three, High-Frequency Interview Questions + Intense Answers

## Q1. What is the difference between Self-Instruct and Evol-Instruct? Which is suitable for what scenarios?

### Main Answer Template
Self-Instruct is "growing new from seeds"—starting from a small number of seed examples, it allows the LLM to iteratively generate new instruction-response pairs. It is suitable for scenarios where a large amount of diverse data is needed at the beginning. However, its limitation is that it tends to collapse into a simple task distribution—because the LLM is inclined to generate questions it is good at answering.

Evol-Instruct is "making the existing more complex"—it performs deep and broad evolution on existing instructions. It does not generate new seeds but makes simple questions more complex (adding constraints, steps, and reasoning depth). It is suitable for scenarios where there is already foundational data but the complexity needs to be increased.

The two are not mutually exclusive—typically, Self-Instruct is used first to increase quantity, followed by Evol-Instruct to improve quality.

---

## Q2. Where does Rejection Sampling fit in the entire post-training process?

### Main Answer Template
Rejection Sampling is typically placed between SFT and DPO/GRPO. After the first round of SFT, use the current SFT model to sample K responses for the training prompt, score them using a reward model or verifier, and only retain the highest-scoring response for the next round of SFT—this is called Rejection Sampling Fine-tuning. At the same time, the highest-scoring and lowest-scoring responses can form preference pairs for DPO training.
In the GRPO process, GRPO itself is a form of online rejection sampling—sampling G responses for each prompt, and selecting the better ones through in-group comparison. The difference lies in: Rejection Sampling is done offline in batches, while GRPO is performed online during the training process.

---

## Q3. How do you ensure the quality of the correction trajectories generated by GPT-4o in GoAfar?

### Main Answer Template
Quality assurance is not a one-step process. I used a three-layer filtering approach:

1. **Format Layer**: Whether the trajectory's tool invocation JSON is valid, parameters are complete, and the trajectory length is within a reasonable range.
2. **Constraint Layer (the most critical layer)**: The OR-Tools VRPTW solver verifies the feasibility of the final route—this is deterministic, not a score given by an LLM judge. If the trajectory generated by the teacher model results in an infeasible final route, the trajectory is discarded.
3. **Semantic Layer**: LLM spot-checks the logical consistency of the trajectories—whether the preceding steps are coherent with the subsequent steps and whether the correction actions are reasonable.

The second layer is a unique advantage in the GoAfar scenario—because there are verifiable hard constraints, data quality assurance is more reliable than relying solely on an LLM judge.

---

## Q4. What does Dependency Irreducibility mean in AgenticRAGTracer? Why is it so important?

### Main Answer Template
Dependency Irreducibility is the strictest validation standard in multi-hop QA data construction: enumerate all subsets with one document missing, and check each subset to see if the model can still answer correctly. If any combination can answer correctly, it means the removed document is actually unnecessary, and the entire question is discarded.

The importance of this validation lies in: many so-called "multi-hop" QA tasks do not actually require true multi-hop retrieval—the model can answer correctly through parameter knowledge or inference shortcuts. If this strict validation is not performed on each data point, the training data will be contaminated with a large number of "pseudo multi-hop" samples, and the model will not learn true multi-hop retrieval capabilities.

---

## Q5. If you were to synthesize training data for a C-end Agent on Xiaohongshu, where would your seed data come from?

### Main Answer Template
The sources of seed data are fourfold:
1. **Real User Logs** (anonymized): User search queries, click behaviors, favorites, conversation histories—this provides the most authentic demand distribution.
2. **Platform Content**: Notes, comments, tags, locations—providing real multi-modal context.
3. **Expert-Annotated Gold Task Sets**: Task templates covering typical user scenarios, such as "planning a weekend date" or "recommending family-friendly restaurants."
4. **Adversarial Construction**: Constructing negative samples specifically targeting known failure modes (timeliness errors, hallucinatory recommendations, subjective biases).

The key is: real logs provide the distribution, expert annotations provide accuracy, and adversarial construction provides robustness—none of these can be missing.

---

## Q6. What is the fundamental difference between DataFlow and traditional script-by-script data processing methods?

### Main Answer Template
The traditional approach involves piecing together temporary scripts—one script for data cleaning, one for format conversion, one for filtering. Each project requires rewriting these scripts, making the process non-reproducible and difficult to optimize.

The core breakthrough of DataFlow is abstracting data preparation into composable units at the operator level—nearly 200 standardized operators that can be used to build data pipelines like building blocks. More importantly, its DataFlow-Agent allows you to describe the desired data processing workflow in natural language, and the Agent automatically selects operators, composes the pipeline, and iteratively validates it.

The design philosophy behind this is: the competitiveness of data engineering does not lie in "whether data can be generated," but in "whether the generated data can be systematically managed, reproduced, and optimized."

---

# Four, High-Frequency Follow-Up Questions

## A. Methodology
1. What is the core process of Self-Instruct? Why is diversity filtering needed?
2. How do you implement In-Depth and In-Breadth in Evol-Instruct?
3. What is the fundamental difference between Rejection Sampling and GRPO's online sampling?
4. What problems do the supervision phase and the RL phase of Constitutional AI solve, respectively?
5. What domains do the 200+ operators in DataFlow cover?

## B. Quality Assurance
6. What do the five lines of defense manage, respectively? Which one do you consider irreplaceable?
7. How do you detect and prevent mode collapse in synthetic data?
8. If the teacher model itself generates trajectories with errors, how do you handle them?
9. Besides n-gram overlap detection, what other methods can be used to decontaminate data?

## C. AgenticRAGTracer
10. Why does atomic QA require "the answer must be a number/date/unique entity name"?
11. What is the design motivation behind the "cannot answer without documents + can answer with documents" dual validation?
12. How is Dependency Irreducibility implemented? Is removing just one document enough?

## D. Connecting with Your Projects
13. In GoAfar's GPT-4o teacher trajectory generation, what is the filtering ratio? What conditions mainly block the trajectories?
14. The "LLM automatically extracting high-frequency knowledge points" in AgentGuide is a simplified version of which data synthesis methodology?
15. If you were to use data synthesis to improve Skills in TinyClaw, how would you design the data pipeline?

---

# Five, Narrative Thread: The Strongest Data Synthesis Mainline for Interviews

> "My understanding of data synthesis is not just about using GPT to generate data in a single project, but about having a comprehensive framework from methodology to quality assurance to closed-loop iteration. In GoAfar, I used GPT-4o as the teacher model to generate correction trajectories, and then used OR-Tools for constraint validation—this is the quality defense I rely on the most, because it is deterministic, not a score given by an LLM judge. In AgentGuide, I used a Self-Instruct-like approach to let the LLM extract knowledge points from interview experience data.

> Methodologically, I understand that Self-Instruct and Evol-Instruct address 'quantity' and 'quality' issues, respectively. Rejection Sampling and GRPO both perform 'sampling and filtering,' but one is offline and the other is online. The six-step pipeline of AgenticRAGTracer has given me the greatest insight into its validation philosophy—each step involves dual verification, and finally, there is the extremely strict standard of Dependency Irreducibility. This has made me deeply realize: the core of data synthesis is not generation, but validation. Whether a piece of data can be used is not determined at the generation stage, but at the validation stage."

---

# Six, Finally: To What Extent Should Data Synthesis Preparation Be Considered Truly Ready?

## You Must Be Able to Do at Least 6 Things
1. **Explain the core ideas and applicable scenarios of six data synthesis methods**
2. **Explain the five lines of quality defense and specify which ones were used in GoAfar**
3. **Explain the six-step pipeline of AgenticRAGTracer and the significance of Dependency Irreducibility**
4. **Draw the complete chain from seed data to post-training**
5. **Answer whether your synthetic data might cause the model to overfit to the teacher model's style**
6. **Clearly explain the data synthesis requirements for the Xiaohongshu scenario: where the seed data comes from and how quality is verified**

## If You Want to Impress the Interviewer, You Should Proactively Say These 3 Sentences
1. **"The core competitiveness of data synthesis does not lie in generation—anyone can generate a bunch of data using GPT—but in validation. Each line of quality defense is about transforming 'random sampling' into 'credible training data.'"**
2. **"GoAfar's unique advantage is using OR-Tools as a deterministic verifier—this makes my synthetic data quality assurance more reliable than purely LLM-as-judge solutions. However, this also means that the transferability of my methodology to scenarios without a hard verifier is something I need to discuss honestly in the interview."**
3. **"The Dependency Irreducibility in AgenticRAGTracer has made me realize: truly high-quality training data must undergo strict validation at the level of 'becoming unsolvable if any supporting evidence is removed.' Data is not just generated; it is validated to be usable."**