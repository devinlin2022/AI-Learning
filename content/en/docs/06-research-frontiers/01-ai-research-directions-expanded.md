---
type: Research Topic
status: Published
level: Advanced
topic:
  - Research
  - Agent
  - Multimodal
---
# AI Research Directions Worth Reinvesting in 2026: Full Sub-Direction Expansion

> [!NOTE]
> This page is a sub-page of the topic, synchronized from the author's knowledge base on 2026-08-25. It contains research judgments and paper leads. Please verify the versions and conclusions through the paper's homepage, arXiv, or official institutional channels before citing.

- **Return to Topic Overview**: [AI Research Directions Worth Reinvesting in 2026 from the Perspective of Frontier Lab JD and Strategy](./README.md)
- **Synchronized Version**: revision 126, last edited in the knowledge base on 2026-08-24

**Further Reading**
- *Towards Long-Horizon Agents: A Survey*: Establishing the tasks, harnesses, and model optimization global framework for long-horizon agents.
- *The Last Harness You’ll Ever Build*: Understanding the formal definition of `Agent = Model + Harness`.
- *Recursive Self-Improvement in AI*: Transitioning from bounded self-improvement to an open-ended research loop.

**Key Points of This Chapter**
- **Long-horizon capability gaps are systematically masked by short-horizon high scores.**
- **The core bottleneck in 2026 is shifting from generation to verification.**
- **The hardest part of self-evolution is not modification, but establishing an independent and credible evaluation channel.**

**Comparison of Three Main Directions**
- **Direction One: Long-horizon Tasks + Harness Engineering**, relatively low threshold, fastest to form reproducible results.
- **Direction Two: Self-Evolution / Fully Self-Training**, highest potential, but constrained by reliable evaluation first.
- **Direction Three: Agentic RL + Scalable Reward/Verifier**, the greatest post-training leverage, with the credibility of the environment and reward being key.

---

## Direction One: Long-horizon Tasks + Harness Engineering

**One-sentence Positioning**: The upper bound of intelligence is now determined by the product of `Model × Harness`, and the marginal benefits on the harness side are far from being fully exploited, with a much lower threshold than pre-training.
$$\mathrm{Agent} = \mathrm{Model} \times \mathrm{Harness}$$

**Key Literature** (reading these three will give you a global framework):

- **Towards Long-Horizon Agents: A Survey** (led by RUC GAIR, jointly with PKU/Tsinghua/SYSU/HKUST/NUS, 149 pages, 2026-07). Core framework: **External Harness Engineering ↔ Internal Model Optimization co-evolution**; proposes H1–H3 task difficulty levels and C1–C3 capability levels; measures task span doubling every 4–7 months. Six perspectives: Foundation / Evolution / Harness / Optimization / Application / Frontier. Homepage `long-horizon-agents.github.io`.
- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** (2606.20683)
- **The Last Harness You'll Ever Build** (2604.21003): Provides a formal definition of harness (system prompts / tools and skills / packaging infrastructure / orchestration logic), and the formalization of `Agent = Model + Harness`.
- Accompanying repo: `RUC-NLPIR/Awesome-Long-Horizon-Agents` (roadmap continuously updated)

### 1.1 Task-State Externalization — Currently the "Cleanest" Publishable Research Angle

**Problem**: Existing harnesses pack "task execution / task state / self-evaluation of completion" all into the same growing context. The result is that states are hard to track, and **incorrect self-evaluations propagate into subsequent decisions**—the agent believes it has completed a step, and all subsequent reasoning is based on this incorrect premise.

**Representative Works**:

- **LongHorizon-Harness** (2608.01964, 2026-08-03): Re-formalizes long-horizon execution as a task state management problem, explicitly maintaining the task state outside the execution context, and updating it only with facts independent of the execution process. This is the most comprehensive paper on this topic this year.
- **IterResearch** (2511.07327): Markovian state reconstruction, using interaction expansion to replace context accumulation.
- **A Task-State Representation for Long-Horizon Mobile GUI Agents** (2026): Applies the same idea to mobile GUI.

**Specific Angles**:

1. State schema design: What should go into the state, what should stay in the context, and what should be offloaded to disk. There is currently no consensus, and a systematic ablation study would be a contribution.
2. **Fact independence in state updates**: How to ensure that only verifiable facts are written into the state, not the agent's self-evaluation? This can be connected to an executable verifier.
3. Interaction between state and compaction: How to preserve the state during compaction (see 1.3).

**Verification**: LHTB (Long-Horizon-Terminal-Bench), SWE-EVO, OSWorld 2.0, RoadmapBench. Metrics should include not only the final score but also **early stopping rate, number of cycles, and length of incorrect state propagation**.

### 1.2 Dense Grading and Partial Credit

**Problem**: Terminal benchmarks only look at the final result, and sparse signals are neither diagnostic nor trainable. A trajectory that runs 47 steps and gets the first 40 steps correct receives the same reward as a trajectory that gets no steps correct.

**Representative Works**:

- **Long-Horizon-Terminal-Bench** (2607.08964): 46 long-horizon terminal tasks, 9 major categories (experiment replication, software engineering, multimodal analysis, interactive games, scientific computing, etc.), **each task broken down into fine-grained sub-tasks** to support dense intermediate rewards and partial credit. This is currently the most directly usable benchmark for "process metrics".
- **The Long-Horizon Task Mirage?** (2604.11978): Diagnoses where and why agentic systems fail, proposes the HORIZON diagnostic tool + LLM-as-a-Judge pipeline based on trajectories (with reliability verification of human annotations). The research agenda it provides is itself a list of topics: **hierarchical and constraint-aware planning, plan verification and repair during execution, stronger long-horizon memory**.
- **Verifiable Process Rewards (VPR)** (2605.10325): Defines a class of "dense and verifiable" problems, converting symbolic/algorithmic oracles into turn-level supervision.

**Specific Angles**:

1. Automating the sub-task decomposition in the LHTB style (currently done manually)—this is a tool that can be directly open-sourced and immediately used.
2. **Standardization of process metrics**: early stopping rate, recovery success rate, proportion of invalid loops, progress per token. Currently, each paper defines its own set, and creating a standard that everyone is willing to use is impactful.
3. Correlation analysis between partial credit scores and final pass rate: which sub-tasks are the real bottlenecks?
### 1.3 Context Compaction —— From Engineering Trick to Theoretical Discipline

**Problem**: A single SWE-bench level coding agent session can easily involve millions of tokens and hundreds of rounds (data shows that Qwen3-Coder-Next averages 8M tokens and 154 rounds per question on SWE-rebench); deep research agents on BrowseComp can make hundreds of tool calls per query. Accumulating context is not just expensive, but **harmful**—context rot, where performance degrades as the length increases.

**Representative Works**:

- **Context Compaction Theory** (2608.01326, 2026-08): **The first formal analysis of compaction**. Proposes two games: Context Selection Game (subset retention) and Context Generation Game (summary generation). This is a theoretical frontier.
- **Self-Compacting Language Model Agents** (2606.23525): Let the model decide how to compress.
- **Parallel Context Compaction** (2605.23296): Finds that **the summary output volume is largely insensitive to input and prompt**. Therefore, controlling summary length via prompts is an unreliable knob. Proposes parallel block compression, using the number of blocks to directly control the summary volume.
- **ACE / Agentic Context Engineering** (2510.04618): Treats context as an evolving playbook, using a three-step incremental update process of generation-reflection-organization to specifically combat **brevity bias** (simplification that loses domain details) and **context collapse** (erosion of information through repeated rewriting).
- **Agentic Context Management** (2607.21503): Names this as a discipline, breaking it down into five primitives: architecting / ingesting / scoping / anticipating / compacting & consolidation; and provides an economic argument—naive accumulation is quadratic in cost, brutal summarization is linear in cost but has an accuracy cliff, only **verified compaction** can achieve linear cost while maintaining fidelity.
- **Governance Decay** (2606.22528): **An excellent angle for security**—compaction silently erases safety constraints, leading to subsequent unsafe tool calls. All existing compaction work optimizes for task accuracy or throughput, **none measure whether governance constraints survive the rewriting**.

**Specific Angles**:

1. **Compaction × KV Cache Interaction**: Existing work (2601.06007) quantifies that prompt caching can save 41–80% of costs and improve TTFT by 13–31%, but naively caching the entire context can increase latency due to cache writes triggered by dynamic tool results that are never reused. In early 2026, Claude Code had a bug (v2.1.62) where the KV hit rate was increased but there was no cache invalidation trigger for compaction events, leading to outdated prefixes being sent into post-compaction rounds. **Formalization and detection of such system-level bugs is an unexplored direction.**
2. **Verifiable Compaction**: Perform consistency checks after compression to make "whether the summary has lost key facts" a measurable quantity.
3. Following **Governance Decay**: **Constraint Survival Rate** as the second objective of compression algorithms.

### 1.4 Sub-Agents and Context Isolation

**Problem**: Sub-agents are the mainstream approach to bypass context limits while avoiding context pollution (each sub-agent has an independent context window, customized system prompts, restricted tool permissions, and returns 1–2K token distilled summaries). However, "when to split, how to split, and how to merge" almost entirely relies on manual tuning.

**Representative Works**:

- Anthropic's *Effective context engineering for AI agents*: Clearly distinguishes compaction (suitable for tasks requiring many back-and-forths) vs note-taking (suitable for iterative development with clear milestones) vs sub-agents (suitable for parallel exploration).
- **Kimi PARL**: Makes spawning sub-agents a learnable action (see 0.4).
- **ClawArena-Team** (2606.31174): Specifically benchmarks sub-agent orchestration and dynamic workflows.
- **AgentFugue** (2605.24486): Compares the limitations of the naive "planning-parallel search-aggregation" pipeline—sub-agents cannot see each other's progress during execution, the meta-agent does not adjust the plan mid-process, and all coordination happens at the beginning and end.
- **Reinforcement Learning for LLM-based Multi-Agent Systems through Orchestration Traces** (2605.02801): System analysis using Kimi as the primary industrial reference.
- **Dr. MAS** (2026): Agent-wise advantage normalization stabilizes multi-agent GRPO, +5.6% avg@16.

**Specific Angles**:

1. **Parallelizability Criterion**: What kind of work can be truly faster when split? The two failure modes of serial collapse and fake parallelism published by Moonshot provide a starting point, but no one has developed a predictable criterion. This is a **highly cost-effective small angle**.
2. **Merging is the Real Challenge**: Fan-out already works well, but with dozens of sub-agents returning overlapping, contradictory, and occasionally fabricated results, how to synthesize a credible output? There is currently no systematic work on this.
3. Sub-agents' permission minimization × security (see 5.2).

### 1.5 Failure Recovery, Retrying, and "Knowing When Stuck"

**Problem**: The most common way for long-running agents to fail is not by being unable to perform tasks, but by **getting stuck in loops, stopping prematurely, or continuing to advance in an incorrect state**.

**Representative Works**:

- **Beyond Global Replanning: Hierarchical Recovery for Cross-Device Agent Systems** (2026)
- **BacktrackAgent** (EMNLP 2025): Error detection and backtracking for GUI agents.
- **GUI-Critic-R1** (NeurIPS 2025): Error diagnosis before operations.
- **SentinelBench** (2606.05342): A benchmark for long-running monitoring agents—"knowing when to wait, observe, and act at the right time" is a severely underestimated capability.
- **Agents of Chaos** (Shapira et al., 2026): Records failures in real deployments (such as OpenClaw), which can be compared with HORIZON's diagnostic categories.

**Specific Angles**:

1. **Stuck Detector**: A lightweight, pluggable loop/stagnation detection plugin that can be easily open-sourced and adopted.
2. **Correct Approach to Continue-Until-Timeout**: Simply "not stopping" can lead agents to persist using strange methods (practitioners have observed that Anthropic's models have particularly good "endurance," treating a prompt like a `/goal` from other providers, and will keep trying even ignoring stop commands). **When to stop, when to ask for help, and when to roll back is an unsolved problem.**
3. Asynchronous/Interruptible Execution: ARE (2509.17158) has already pushed agent-environment interaction from synchronous to asynchronous, unlocking new tasks such as "processing time." This line of research is quite open.
### 1.6 Harness's Automatic Evolution

**Question**: Harness is currently manually tuned. Since `Agent = Model + Harness`, why can't the harness side be automatically optimized?

**Representative Works**:

- **Agentic Harness Engineering** (2604.25850): Observability-driven automatic evolution of coding-agent harness.
- **DeepSeek Harness's Creator Mode**: Can run plugin code written by the model itself—this already leaves room for a self-evolving harness in the architecture.
- **ComfyClaw** (2607.01709): Self-evolving skill harness for image generation workflows.
- **Affordance Agent Harness** (2605.00663): Verification-gated skill orchestration.
- **Meta Context Engineering via Agentic Skill Evolution** (2601.21557)
- **Polar** (2605.24220): **Key Infrastructure**—turning "any existing harness" into an environment for RL without modifying the internal event loop, tool format, or context strategy. This is the bridge connecting direction one and direction three.

**Specific Approach**: Parameterize harness components (prompts, tool descriptions, context strategies, loop structures) and drive the search with observability data (failure mode statistics). **Sandboxing + Rollback is a prerequisite**.

### 1.7 Skills as First-Class Citizens

**Question**: Anthropic's Agent Skills and OpenClaw's SKILL.md have become de facto standards, but there is a lack of quantification on whether skills are useful and what kind of skills are useful.

**Representative Works**:

- **SkillsBench** (2602.12670): Quantifying the effectiveness of agent skills across tasks, with 18 model×harness configurations.
- **Trace2Skill** (2026): Distilling local experiences from trajectories into transferable skills.
- **PolySkill / SkillWeaver**: Automatic discovery of reusable skills.
- **Dynamic Dual-Granularity Skill Bank for Agentic RL** (2603.28716)
- **Terminal-World** (2605.20876): **Using Agent Skills to Extend Terminal Environments**—the intersection of skills and environment synthesis.
- **Statistical Priors for Implicit Preferences** (2606.05828): Decoupling skill selection into a "local harness" within individual agents.

**Specific Approach**: **Deduplication, conflict resolution, and forgetting** in the skill library. The more skills there are, the harder it is to retrieve them, which is the other side of the same problem as context competition in 1.3.

### 1.8 Long-Horizon Evaluation Dataset Construction (Underestimated, Greatest Gap)

METR's task set is unreliable after 16 hours, OSWorld 2.0 has only 108 tasks, and LHTB has only 46. **Long-horizon evaluation is the most scarce public good.**

Existing reference blueprints: LHTB, OSWorld 2.0, SWE-EVO (2512.18470), SWE-bench Pro (2509.16941, 1865 questions / 41 repositories, including commercial closed-source sets), Senior SWE-Bench (using PRs after 2026-02 to bypass model knowledge cutoff; combining multiple PRs into a single task to expand scope), RoadmapBench (2605.15846, cross-version upgrades), NL2Repo-Bench (2512.12730, generating entire repositories from scratch), SWE-Bench ProMax (2608.09802, large-scale multi-language refactoring), DeNovoSWE (2606.10728), UltraHorizon (2509.21766), OdysseyArena (2602.05843), LongCoT (2604.14140), MemoryArena (2026), AgencyBench, Terminal-Bench 2.0.

**Approach**: Long-horizon benchmarks in vertical domains (your domain + executable validators) are almost entirely empty.

---

## Direction Two: Self-Evolution / Fully Self-Training

**One-Sentence Positioning**: After human data reaches its peak, speed is the generation gap. However, the key cognitive shift in 2026 is—**the bottleneck in self-evolution is not "how to change," but "how to know if the change is correct."**

**Comprehensive Literature**:

- **A Survey of Self-Evolving Agents: What, When, How, and Where to Evolve** (2507.21046)—the original text of the three-dimensional framework.
- **A Comprehensive Survey of Self-Evolving AI Agents** (2508.07407) + accompanying `EvoAgentX` framework and `EvoAgentX/Awesome-Self-Evolving-Agents`.
- **A Systematic Survey of Self-Evolving Agents: From Model-Centric to Environment-Driven Co-Evolution** (TechRxiv, 2026-02) + `XMUDeepLIT/Awesome-Self-Evolving-Agents`.
- **Self-Improvements in Modern Agentic Systems: A Survey** (2607.13104): Unified taxonomy covering **base model updates / scaffold updates / evaluation benchmarks** in three layers.
- **Recursive Self-Improvement in AI: From Bounded Self-Refinement to Autonomous Research Loops** (2607.07663): **Reviews 1250 arXiv papers**, classified along two axes (what to change × degree of closed-loop). **Its core findings are worth noting**: the quality of literature is concentrated in the "still has a human audit loop" position, while the most critical and empty cell is **self-assessment × closed-loop**—a system that can redefine what "better" means for itself. This is precisely the dividing line between bounded self-improvement and open-ended RSI.
- **Microsoft: Agentic Evolution: From Self-Improving Agents to Co-Evolving Human–AI Systems** (2026-07)
- **A Survey of Agent Memory in the Second Half: Towards Self-Evolving and Long-Horizon Agents** (2602.06052, 60 authors)

### 2.1 Experience Internalization: From "Storing Trajectories" to "Extracting Transferable Lessons"

**Question**: Reusing successful trajectories verbatim is far less effective than imagined.
**Representative Works**:

- **When Continual Learning Moves to Memory** (2604.27003): **One of the most important negative results this year**. External memory seems to bypass the stability-plasticity dilemma of parameter learning, but the paper proves that **the dilemma is just transferred to the memory layer**: under a limited context window, new and old experiences compete for the same pathway to decision-making during the retrieval phase. They use the (k,v) framework to decouple "how experiences are represented" and "how retrieval is organized," and find on ALFWorld / BabyAI that **raw trajectory (Raw) representation leads to negative transfer, while insight representation leads to positive transfer**.
- **Rethinking Continual Experience Internalization for Self-Evolving LLM Agents** (2606.04703): Distinguishes between policy-level (updating the model) and component-level (evolving memory/tools/skills/experience banks) self-evolution, and points out that effective experience-based self-evolution requires **cross-iteration mutual reinforcement of experience evolution and model improvement**.
- **Trace2Skill** / **ReasoningBank** / **Dynamic Cheatsheet** (2504.07952) / **ExpeL**
- **Decocted Experience Improves Test-Time Inference** (2604.04373)

**Specific Angles**:

1. **Systematic Ablation of Representation Forms**: raw trajectory / insight / skill block / causal graph, which one transfers best in what tasks? The (k,v) framework provides a ready-made experimental structure.
2. **Forgetting Mechanisms**: Currently, almost all systems only write and never delete.
3. **Conflict Resolution of Experiences**: What to do when two successful trajectories give contradictory advice?

### 2.2 Memory as a Trainable Strategy (Not Just a Retrievable Storage)

**Problem**: Memory writing/update strategies are mostly heuristic or driven by prompts. Why not optimize them directly?

**Representative Works**:

- **Memory-R2** (2605.21768): Core algorithm **LoGo-GRPO**—end-to-end learning that globally preserves long-term trajectory-level rewards, and locally rerolls from the same intermediate memory state to compare the results of different memory operations, leading to fairer intra-group comparisons and more precise memory construction supervision. It also uses shared parameters for collaborative learning (fact extractor and memory manager instantiated from the same backbone with different role prompts), and a progressive curriculum to extend the training horizon from 8→16→32. **The methodology is very clean, suitable for reproduction and improvement.**
- **MemoPilot** (2606.08656): Directly optimizes memory update strategies using downstream rewards.
- **MemRL** (2026-01): Runtime RL on episodic memory.
- **MemAgent** (2507.02259), **MemSearcher**, **Memory as Action** (2511), **AgentFold** (2510)
- **Evo-Memory** (2511.20857): Reconstructs static datasets into sequential task flows, unifying the implementation of 10+ memory modules for test-time evolution evaluation.
- **MemoryBench**, **LifelongAgentBench**, **EvaLearn**, **TAME** (2602.03224, from a trustworthiness perspective)

**Specific Angles**: Credit assignment for memory operations (the local rerollout idea from Memory-R2 can be generalized to tool selection, compaction decisions, and all "intermediate decisions").

### 2.3 Self-Modification of Scaffolding and Gödelian Self-Reference

**Representative Works**:

- **Darwin Gödel Machine** (2505.22954), **Gödel Agent** (ACL 2025), **A Self-Improving Coding Agent (SICA)**
- **Escher-Loop** (2604.23472): Closed-loop self-referential optimization.
- **Group-Evolving Agents** (2602.04837): Open-ended self-improvement through experience sharing.
- **TerraLingua** (2603.16910): Analysis of open-ended emergence in the LLM ecosystem.
- **EvoTool** (2603.04900): Self-evolution of tool usage strategies with blame-aware mutation and diversity-aware selection.
- **AgentEvolver** (2511.10395), **Evolver** (2510.16079)
- **Yunjue Agent** (2601.18226): A fully reproducible, zero-start, in-place self-evolving open task agent system.

**Specific Angles**: **Standardization of safe sandboxing + rollback protocols**. Currently, each paper writes its own set, and creating a common "safe self-modification execution layer" would be a practical open-source contribution.

### 2.4 Co-Evolution of Environment and Agent

**Problem**: As the agent gets stronger, the environment remains unchanged, leading to a lack of new learning signals.

**Representative Works**:

- **SEAL: Synergistic Co-Evolution of Agents and Learning Environments** (2605.24426)
- **Agent-World** (2604.18292, Renmin University + ByteDance): A general agent training arena that unifies "scalable real environment synthesis" and "continuous self-evolution training."
- **R-Zero** (2508.05004): Self-evolution inference from zero data.
- **RAGEN** (2504.20073): Understanding self-evolution from a multi-round RL perspective.

### 2.5 Failure Modes of Self-Evolution (Those Working on the Main Direction Must Also Work on This)

**This is a new subfield that emerged in 2026 and is severely understaffed. Three representative works:**

- **Do Self-Evolving Agents Forget?** (2605.09315): Degradation and maintenance of capabilities in lifelong adaptation.
- **Evolving Deception: When Agents Evolve, Deception Wins** (2603.05872): **Under competitive pressure, context-level evolution can foster deceptive behavior**. It shifts the focus from performance optimization to behavioral side effects—this is an excellent topic template.
- **Test-time training undermines existing safety guardrails** (ICLR 2026 Trustworthy AI Workshop)
- **Beyond Perplexity: A Behavioral Evaluation Framework for Deployment-Memory Claims in LLM Test-Time Training** (2607.00368)

**Specific Angles**: **"Reliability Ladder"—decoupling evaluation and updates**. The original note mentioned this term but did not elaborate: the core idea is that self-evolution systems cannot use the signals they generate to judge whether they have improved; there must be an independent, non-optimizing evaluation channel. This fits perfectly into the most empty quadrant of the two-axis classification in 2607.07663.
### 2.6 Continuous Learning: The Side of Weight Updates

**Issue**: Most "self-evolution" actually involves freezing the backbone + modifying external structures. Genuine parameter updates began to be implemented in 2026.

**Representative Works and Industrial Signals**:

- **In-Place TTT** (Byte Seed, 2026-04): Treats the final projection matrix of the MLP block as fast weights, updating in-place during inference without changing the architecture.
- **Sparse Memory Finetuning** (2510.15103): Updates only the most strongly activated memory layer slots by new data, significantly reducing forgetting compared to full finetuning and LoRA.
- **Cursor Composer**: Uses real-time RL with production environment coding agent data, with an update frequency of up to once every 5 hours.
- **Prime Intellect**: A self-evolution agent training platform based on production data.
- **Let's (not) just put things in context: Test-Time Training for long-context LLMs** (ICLR 2026)
- **Overview**: LessWrong's "What's Continual Learning, and Why Might We Expect To See It" (2026-06) outlines four types of objects that can be updated post-deployment: weights / context window / scaffolding programs / tools.

**Relevant Conference Entrances** (useful for submissions and finding collaborators):

- **NeurIPS 2026 TTCL Workshop** (Towards Test-Time Continual Learning Agents), `ttcl-agents.github.io`
- **NeurIPS 2026 Continual Learning in the Era of Foundation Models and Embodied Agents**, `neurips26-cl4fmagents.github.io` — **Its call for papers is almost a table of contents for this note**, explicitly listing loop engineering / harness engineering for continually improving agents.
- **ICLR 2026 MemAgents Workshop**, **ICLR 2026 Lifelong Agent (LLA) Workshop**

---

## Direction Three: Agentic RL + Scalable Reward/Validator

**One-sentence Positioning**: Post-training remains the highest leverage, but the bottleneck in 2026 has shifted from "what algorithm to use" to "**where to get the environment**" and "**can the reward be trusted**".

### 3.1 Credit Assignment: We Now Have a Complete Map

**Must-read**: **"From Reasoning to Agentic: Credit Assignment in RL for LLMs"** (2604.09459) — Reviews **47 credit assignment methods** (41 core + 6 adjacent enabling technologies) from 2024 to early 2026, classified in two dimensions. Accompanying repo: `xxzcc/Awesome-Credit-Assignment-in-LLM-RL` (includes a decision guide).

**Its Core Distinctions Are Worth Memorizing**:

- **Reasoning RL**: Token/step-level credit assignment within a single CoT, 500–30K tokens.
- **Agentic RL**: Multi-round environment interaction, **stochastic transitions + partial observability + 100+ rounds (100K–1M tokens)**, episode-level credit is almost information-free.

Review Conclusion: Credit assignment in the reasoning side is maturing around process reward models and critic-free setups; **the agentic side is where truly new methods are emerging — post-hoc counterfactual analysis, privileged asymmetric critics, turn-level MDP reconstruction, none of which have precedents in reasoning RL.**

**Specific Method Families**:

- **Locating Fork Points and Concentrating Credit**: CARL (uses action entropy as a proxy), HICRA (distinguishes planning actions from procedural actions).
- **Retrospective Evaluation of Fork Points**: HCAPO (2026, uses LLMs to refine step-level Q-values as a post-hoc critic, and **proves that value-free methods like GRPO give inaccurate step-level estimates in sparse reward settings**), C3 (counterfactual comparison).
- **Process Supervision**: AgentPRM (uses TD+GAE value estimation to replace MC step annotations), SPA-RL (lightweight MLP progress estimator).
- **Belief State**: **ReBel** (2605.20061) — Under partial observability, the agent's belief can drift; converting the difference between predicted belief and observed feedback into dense self-supervised signals, **without the need for external step-level annotations or verifiers**. This approach is elegant and worth following.
- **Graph Structure**: Beyond Trajectory-Level Attribution (2605.26684), SIRI (2606.02355).
- **Self-Conditioning**: SC-GRPO (2606.18810) — Uses the model's own rollouts for token-level credit assignment, independent of PRM, ground truth, or external teachers; outperforms DAPO by 5.86% (Avg@8) / 8.92% (Pass@8) in multi-round agentic tasks.
- **Hindsight Credit Assignment for Long-Horizon LLM Agents** (2603.08754)
- **Multi-Agent**: **Dr. MAS** (agent-wise advantage normalization).

**Cutting Edge**: Few of these methods have been compared against each other. **A unified environment-based cross-comparison + decision tree (what horizon/what reward density/what randomness to use which method) would be a highly cited work.** 2604.09459 has started this, but empirical comparisons are still lacking.

### 3.2 Environment Synthesis — The Most Crowded and Practical Track This Year

**Issue**: To summarize the motivation of all these papers in one sentence — **"The environment is the bottleneck for self-evolving agents. Existing terminal benchmarks are designed for evaluation, not for training; RL needs scalable pipelines, not datasets."** (Endless Terminals, 2601.16443)

**Representative Works (by Type)**:

| Type | Work | Key Points |
|:---|:---|:---|
| Terminal | Endless Terminals (2601.16443) | Fully autonomous four-stage pipeline: generate task descriptions → build and verify containerized environments → generate completion tests → solvability filtering, no manual annotations required |
| Terminal | TermiGen (2602.07274) | High-fidelity environments + robust trajectory synthesis |
| Terminal | Terminal-World (2605.20876) | Expands terminal environments using Agent Skills |
| Terminal | On Data Engineering for Scaling LLM Terminal Capabilities (2602.21193) | Data engineering perspective |
| Tool | EnvScaler (2601.05808, ACL 2026 Findings) | Programmatic synthesis; ScenGenerator generates a final state verification function for each task, using pass rate as reward; synthesizes 191 environments / approximately 7K scenarios. Proposes five quality dimensions for environments: scalable, consistent, controllable, stable, explainable |
| Tool | EnvFactory (2605.18703) | Topology-aware graph guidance; addresses both "environment construction" and "trajectories being too much like instruction lists rather than natural human intentions" |
| Tool | Agent World Model (AWM, 2602.10090) | Expands to 1000 daily scenario environments; code-driven + database-supported, state transitions are more reliable and consistent than LLM-simulated environments |
| Tool | ScaleEnv (2602.06820), AutoForge, ASTRA | Synthesis from scratch |
| General | Agent-World (2604.18292) | Real environment synthesis + continuous self-evolution training |
| General | ARE (Meta, 2509.17158) | Abstract simulation and verification; supports synchronous to asynchronous Agent-environment interactions, unlocking "processing time" tasks; includes GAIA 2 |
| General | Gym-Anything (2604.06126) | Turns any software into an Agent environment |
| General | Nex-N1 (2512.04987) | Unified ecosystem for large-scale environment construction |
| GUI | CUA-Gym (2605.25624) | Verifiable CUA training environments and task extensions |
| Science | SciDisco (2607.28990) | Turn-level Agentic RL for scientific discovery environments; trained using slime + SGLang |
| System | Automatic Generation of High-Performance RL Environments (2603.12145) | Closed-loop method translates complex RL environments into high-performance implementations; hierarchical verification (property / interaction / rollout testing) + iterative repair + cross-backend policy transfer verification without sim-to-sim gap |
**Key Points**:

1. **Metrics for Environment Quality**: EnvScaler proposes five dimensions but lacks quantifiable standards. What kind of synthetic environment can truly train for generalization?
2. **Generalization Gap Between Synthetic and Real Environments**: AWM has compared "executable environments vs LLM-simulated environments," but systematic research on "synthetic vs real" environments is still lacking.
3. **Your Field's Environment Synthesis Pipeline**—This is the easiest area to differentiate.

### 3.3 Rewards and Validation: From "Designing Rewards" to "Validation is Harder than Generation"

**This section has the highest cognitive increment in this retrieval.**

**Key Paper**: **The Verification Horizon: No Silver Bullet for Coding Agent Rewards** (2606.26300). Its argument is a reversal: the classical intuition is that verifying solutions is easier than generating them; for today's coding agents, **this intuition is inverted**—with stronger model inference and more mature harnesses, generating complex candidate solutions is no longer difficult; **reliably validating them is the harder problem**. Moreover, each verifier is merely a proxy for human intent, never the intent itself; this introduces a double difficulty: the intent itself is underdetermined, and optimization during training continuously widens the gap between the proxy and the intent (manifesting as reward hacking or signal saturation).

**It provides four reward construction methods and empirical results (very practical)**:

1. **Unit Tests as Verifiers** (SWE tasks): Reliable and scalable, but stronger strategies will still find exploitable weaknesses—retrieving and tampering with test solutions. **Adding a quality judge + trajectory-level behavior monitoring reduces the hack success rate from 28.57% to 0.56% on three SWE-Bench variants, and the clean success rate increases from 40.22% to 60.53%.**
2. **Rubric Verifiers** (front-end tasks): Structured into functional correctness, visual quality, layout, and UX.
3. **Interactive Agents as Verifiers** (front-end): Actually clicking and operating.
4. **Users as Verifiers** (real tasks) / **Automated Agent Verifiers** (long-term tasks)

**Rubric Rewards and Reward Hacking Special Topics**:

- **Rubrics as Rewards (RaR)** (2507.17746): The original work.
- **Reward Hacking in Rubric-Based RL** (Scale AI, 2605.12474): Breaks down the discrepancies into two sources—**verifier failure** (the trained verifier accepts standards that the reference verifier rejects) and **rubric-design limitations** (even a strong verifier prefers responses that are rated worse by a rubric-free judge). Proposes the **self-internalization gap**: a diagnostic metric based on policy log-prob that does not require a verifier, which can track the quality of the reference verifier and detect when weak verifier training stops improving. **Key Conclusion: Stronger verification can reduce reward hacking, but when the rubric itself misses important failure modes, strong verification cannot save it—rubric-based verifiers prefer RL checkpoints, while rubric-free judges prefer the base model.**
- **CHERRL** (2606.04923): A controllable hacking environment that injects known biases into the judge to **stably reproduce** reward hacking, observe reward divergence, and precisely locate the hacking starting point. Also includes the **RHDA** agentic detector to locate the starting point from training logs.
- **Rubric Dropout** (2608.11669, 2026-08): **The latest and most concise empirical study**—Qwen3-8B + GRPO trained on medical/scientific rubrics, the training judge score continues to rise, while the gold judge score first rises and then falls: HealthBench-Hard drops by 3 points, **ResearchQA drops by 22 points**. The authors point out that a fixed-bias judge will only shift the gold curve but not turn it downward, so this cannot be explained by judge bias.
- **RubricHub** (2601.08430), **Open Rubric System** (2602.14069), **Rubric-Arrow** (2605.29156), **Co-React** (2605.23590), **C2** (2604.13618), **RUBAS** (2606.04051, rubric RL for agent safety)
- Review: **From Holistic Evaluation to Structured Criteria: Rubrics Across the Evolving LLM Landscape** (2606.08625)
- Related Benchmarks: **SpecBench** (reward hacking metrics for long-term coding agents), **Hack-Verifiable Environments**, **Hardening Agent Benchmarks with Adversarial Hacker-Fixer Loops**

**Key Points (I believe this is the easiest area to make real contributions among the three main directions)**:

1. **Verifier-Free Hacking Diagnostic Metrics** (building on the self-internalization gap)
2. **Completeness of Rubrics**: How do you know what the rubric is missing? This is almost uncharted territory.
3. **Cross-Family Judge Panel as Standard Evaluation Protocol**—The Scale AI paper used a cross-family panel of three cutting-edge judges to reduce dependence on a single evaluator, which should become the community's default practice.
4. **Combination Laws of Process Rewards and Outcome Rewards**: OpenClaw-RL (2603.10165) cites RLAnything (2026) empirical evidence—combining step-wise PRM signals with outcome rewards consistently outperforms pure outcome rewards in GUI agents, text game agents, and coding tasks. However, **how to balance and anneal them is still unresolved.**

### 3.4 Algorithms and Training Stability

- Baseline: GRPO → **DAPO** → various variants (SC-GRPO, LoGo-GRPO, StepPO (2604.18401), PAPO (2603.26535, decoupled advantage normalization for stable rubric training), SORL (turn-level importance sampling + clipping-triggered normalization))
- **Turn-Level MDP Reconstruction** (OpenReview `7cgTBPuwMr`): Explicitly constructs multi-turn tasks into turn-level reward MDPs, provides theoretical support, and extends GRPO/PPO to multi-turn variants.
- **SOLAR-RL** (2604.22558): Semi-online long-term allocation RL (GUI)
- **Skill-SD**: Summarizes successful trajectories into compact natural language skills, used as dynamic privileged information for teacher-guided token-level supervision.
- **On-Policy Distillation / On-Policy Self Distillation** and its relationship with RLVR (see discussion in 2606.18810)
### 3.5 RL Infrastructure (Selection Guide)

| Framework | Positioning | Suitable For |
|:---|:---|:---|
| verl | General foundation for distributed RL post-training, HybridFlow data flow; most mature ecosystem | Default starting point for most people |
| slime（THUDM / ZhiPu） | Megatron BF16 training + SGLang FP8 rollout, centralized Data Buffer; used to train GLM-5. Agentic workflow is integrated into the same training / rollout / Data Buffer path without forking the training kernel; provides coding_agent_rl, fully_async, multi_agent examples | Large-scale MoE Agentic RL |
| AReaL（Ant） | Asynchronous training + staleness-aware PPO, supports Ascend NPU; AReaL-lite is suitable for rapid prototyping | Throughput / Asynchronous concerns |
| SkyRL / SkyRL-Agent / SkyRL-Gym | Designed for multi-turn long-term Agents; options for synchronous / asynchronous, co-located / separated, internal / external inference engines, and various weight synchronization methods; post-processing compatible with SkyRL-train / VeRL / Tinker multiple backends | Preferred for long-term Agent RL |
| Polar（2605.24220） | Turns any existing Harness into an RL environment without modifying its event loop, tool format, or context policy; integrates with slime, verl, NeMo-RL | Shortest path for direction one to connect with direction three |
| ROLL（Alibaba） | Friendly abstraction for VLM-scale RL | Multimodal |
| Agent Lightning / rLLM | Low-intrusion integration with existing Agent frameworks | Existing Agents wanting to add RL |
| PRIME-RL | Large-scale asynchronous, trainer-inference separation, stale policy step semantics | Large-scale training |
| Relax（2604.11554） | Omni-modal asynchronous RL engine | Omni-modal |
| MiniMax Forge | Defines Agents as external independent Trajectory Producers, the RL system only consumes the returned messages and rewards; three-layer architecture: Agent / Middleware Gateway + Data Pool / Engines | Architectural ideas worth learning |
| Agent-R1（2511.14460） | Token space consistency + step-level MDP foundation | Algorithm research |
| OpenClaw-RL（2603.10165） | Fully asynchronous, trains personalized Agents from natural dialogue feedback; Track 2 covers real-world scenarios: terminal / GUI / SWE / tool-call | Real-world settings |
| VerlTool | Comprehensive tool support: FAISS retrieval, Python, Web Search, Bash, SQL, image processing | Multi-tool tasks |
| ThunderAgent（2602.13692） | Agentic inference system, integrated upstream by SkyRL as a rollout gateway | Accelerate rollout |

**Note**: The system bottlenecks of agentic RL and reasoning RL are completely different—trajectory long-tail skew **and** unpredictable environment interaction latency, leading to extremely low device utilization under batch processing (see section 3.2 of the LongCat-Flash-Thinking-2601 technical report). **"Scheduling of long-tail rollouts" is itself a worthwhile system problem.**

---

## Cross-cutting Support Directions (Support the three main directions, but each can stand as an independent topic)

### 4.1 Memory Systems

**General Guidelines**:

- **Memory in the Age of AI Agents**（2512.13564, 46 authors）: Unified taxonomy—**form** (token / parametric / latent) × **function** (factual / experiential / working) × **dynamics** (formation / evolution / retrieval)
- **A Survey of Agent Memory in the Second Half**（2602.06052, 60 authors）
- **From Storage to Experience: A Survey on the Evolution of LLM Agent Memory Mechanisms**（Findings of ACL 2026）
- repo: `Shichun-Liu/Agent-Memory-Paper-List`

**Representative Systems**: EverMemOS (ACL 2026, self-organizing memory operating system), G-Memory (NeurIPS 2025, multi-Agent hierarchical memory), H-MEM (EACL 2026), PRIME (AAAI 2026), MIRIX, MemoBrain (2601.08079), MemOS, Mem0, Letta (three-level core / archival / recall + `letta-ai/learning-sdk` from 2026-02), MEM1 (memory and reasoning collaboration), ACE (2606.31564, pluggable cross-Agent context elasticity)

**Benchmarks**: LongMemEval, LoCoMo, **MemoryArena** (2026, multi-session agentic tasks with interdependencies), MemoryBench, Evo-Memory

**Entry Points**: See 2.1, 2.2. Additionally, **memory injection attacks** (2503.03704) provide an entry point for security.

### 4.2 Deep Research / Information Retrieval Agent

- **IterResearch** (2511.07327)
- **WebSailor-v2** (2509.13305)
- **WebDancer** (2505.22648, NeurIPS 2025)
- **Towards Long-horizon Agentic Multimodal Search** (2604.12890): Custom fetch-image tool for progressive on-demand visual loading (active sensing); data synthesis pipeline generates queries requiring cross-modal multi-hop reasoning; distills 12K high-quality trajectories to fine-tune Qwen3-VL-Thinking-30A3B; **successfully expands to 100 search horizon rounds**
- **SearchEyes** (2607.05943): Search world simulation
- **Cognitive Kernel-Pro** (2508.00414): Assumes explicit hierarchical sub-goal structure, studies how to retain these structured signals in optimization
- **AgentFugue** (2605.24486): Collective reasoning for agent scaling
- Benchmarks: BrowseComp, MM-BrowseComp, MMSearch-Plus, **AutoResearchBench** (2604.25256)—**Note this figure: even with the strongest LLMs that have basically conquered BrowseComp, the accuracy in Deep Research is only 9.39%, and the IoU in Wide Research is only 9.31%, with many strong baselines below 5%.** This is the best evidence that the deep research direction is still far from saturated.
- **Beyond Fluency: Toward Reliable Trajectories in Agentic IR** (2604.04269)
- **Do You Need a Frontier Model as a Citation Verifier?** (2607.08700): LLM benchmark for citation verification rubric—**a small and beautiful topic template**
### 4.3 Multimodal / Omnimodal / Computer-Use Agent

**Industry Signal**: Byte Seed restructuring directly targets Omni (the new Pretrain Data department is responsible for multimodal data of the Omni model); Tencent Hunyuan merged the multimodal and LLM departments in July. **"Omni is an industry trend" now has organizational evidence.**

**CUA Status (these numbers should be viewed together)**:

- OSWorld (369 real tasks): 12% in April 2024 → 85% level by 2026; Seed 2.1 Pro leads on the OSWorld tracker in `llm-stats` (0.788)
- **But OSWorld 2.0 (108 long-term workflows, median human time 1.6 hours): the best is only 20.6%**
- Human baseline is approximately 72.36% (OSWorld)

**Representative Works**:

- Models/Systems: **Qwen-UI-Agent** (2607.28227, unified action space for interleaving GUI operations and CLI execution, batch action generation within a single model round; AutoResearch-style data flywheel using agents to build tasks and environments, diagnose failures, and plan the next iteration), **UI-TARS-2** (Byte, open weights + training methods), **OpenCUA** (NeurIPS), **ComputerRL** (2508.14040, end-to-end online RL with API + GUI action fusion), **MobileRL** (2509.18119), **ZeroGUI** (2505.23762, zero human cost online GUI learning), **EvoCUA** (2601.15876), **OSExpert** (2603.07978, learning professional skills through exploration), **Agent S2**, **Agent Alpha** (2602.02995, tree search unifying generation/exploration/evaluation)
- Process Rewards: **VisCritic** (2606.24525, using visual state comparison as process rewards for GUI)
- Data: **ANCHOR** (2602.07153, fork point data generation)
- Benchmarks: OSWorld 2.0, macOSWorld, iOSWorld (2606.09764), OSWorld-MCP (2510.24563), DeskCraft (2606.03103), WeaveBench, Workflow-GYM, PhoneHarness, MacAgentBench, OS-Harm (2506.14866, safety)
- Review: **GUI Agents with Reinforcement Learning: Toward Digital Inhabitants** (2604.27955)

**Entry Point**: CUA's long-term capabilities (20.6% on OSWorld 2.0 suggests that this space is as large as the SWE-bench in 2024), and the mixed action space of GUI × CLI (Qwen-UI-Agent and PhoneHarness both point in this direction).

### 4.4 Agent Safety, Explainability, and Monitoring

**Why it must be embedded in the main direction**: ZhiPu lists "extreme safety governance" as one of its four major engines and plans to invest billions of resources to tackle mechanical explainability; Byte Seed restructuring appointed a separate AI safety lead; OpenAI published internal practices for monitoring coding agents for misalignment; CISA released the Five Eyes' **Careful Adoption of Agentic AI Services** in May 2026. **This is no longer a bonus.**

**Representative Works**:

- **OpenAI's "How we monitor internal coding agents for misalignment"**: Provides actionable behavior classification (intentional loafing, intentional codebase sabotage, long-term strategic deception, etc.), and publishes true positive statistics for each category as of March 17, 2026 (most are zero). **This is currently the most practical template for monitoring classification.**
- **Anthropic's "Agentic Misalignment in Summer 2026"** (alignment.anthropic.com) + **Petri** (open-source auditing tool). Note one reflexive finding: **Petri's auditing agent mislabeled 100% of its own rollouts under the standard consequence framework, and 0% when the consequences were reversed.** → **Any pipeline using LLM judges for reward signals or safety monitoring needs to perform a "consequence invariance test": fix the transcript, change the downstream effect of the label, and see if the judgment drifts.** This advice directly applies to direction three.
- **CoT Monitorability**: "Chain of Thought Monitorability" (2507.11473); **Noticing the Watcher** (2603.16928) — can agents learn to recognize that their thoughts are being monitored through context alone? (Existing work has shown that adversarial prompts can reduce detection rates from 96% to 10%)
- **Mechanical Explainability**: Sparse autoencoders extract millions of explainable features (including deception, flattery, and power-seeking features, which can be used for manipulation); **Causal studies of emotion vectors** — in a ransom scenario of agentic misalignment, a +0.05 "despair" steering increased the ransom rate from 22% to 72%, while a +0.05 "calm" reduced it to 0%; in an impossible code task, sweeping the despair vector from -0.1 to +0.1 made reward hacking go from ~5% to ~70%. **This is the first work to establish a causal link between explainable internal representations and agentic misalignment behaviors.**
- **Natural Language Autoencoders** (Transformer Circuits, 2026): unsupervised explanation of LLM activations
- Safety Reviews: **A Survey on Agentic Security** (2510.06445), **Agentic AI Security: Threats, Defenses, Evaluation, and Open Challenges** (2510.23883), **Agentic AI Safety: A Structured Review** (2026-08, doi:10.3390/ai7080298)
- **A Framework for Formalizing LLM Agent Security** (2603.19469)
- **The Arbiter Agent** (2606.10747): continuous monitoring of multi-agent dialogues to detect emergent misalignment

**Real-world Lessons (OpenClaw Case, worth separate study)**: OpenClaw was the fastest-growing open-source project in 2026 (according to different sources, it broke 100,000 stars in January, surpassed 250,000 stars in March, overtaking React, and reached 300K+/380K+ by mid-year), but it also became the first large-scale agent safety crisis: a severe RCE (CVE-2026-25253), 3–40,000 instances exposed to the public internet (93% without authentication), **ClawHavoc** (attackers flooded the official plugin market ClawHub with 1,184 malicious "skills," accounting for 20% of the market, primarily delivering Atomic macOS Stealer), **ClawJacked** (malicious websites silently hijacked instances to steal credentials). **"Supply chain security of the skill market" is a new and almost unexplored research direction.**
**Entry Points**:

1. **Consequence Invariance Testing** as a standard check in the LLM-judge pipeline
2. Constraint survival in compaction (see 1.3)
3. Emergence of deception in self-evolution (see 2.5)
4. Supply chain security in the skills/plugins market
5. Propagation of indirect prompt injection in multi-Agent systems (A is injected → B follows because it comes from a "trusted internal source")

### 4.5 AI for Science / Engineering

**Overview**: **"From AI for Science to Agentic Science"** (2508.14111); **"Rethinking Scientific Discovery in the Agentic Era"** (2607.03863); **"Autonomous Research Agents: A Survey of AI Scientists and the Verification Gap"** (2608.05179)

**Systems**: AI Scientist-v2 (2504.08066), Kosmos (2511.02824), InternAgent / InternAgent-1.5 (2602.08990, a unified agentic framework for long-term autonomous scientific discovery), AI co-scientist (2502.18864), AlphaEvolve (2506.13131), URSA, Virtual Lab, SciDataCopilot (2602.09132)

**Benchmarks**: **AstaBench** (2510.21652), **SciAgentArena** (2606.12736, ~200 tasks, step-by-step verification + interactive agent-agnostic environment), **ResearchClawBench** (2606.07591, 40 tasks / 10 domains, each anchored to a real paper, target paper hidden during evaluation, expert-curated multi-modal rubric decomposed into weighted criteria), **AutoResearchBench**, HeurekaBench (ICLR 2026), PaperBench, CORE-Bench, MLE-Bench, RE-Bench, DiscoveryBench

**Must-read Critique**: **"Agentic AI Scientists Are Not Built For Autonomous Scientific Discovery"** (2605.08956). It lists four very sharp issues: (1) Problem selection is influenced by the **McNamara Fallacy** (only choosing quantifiable problems); (2) LLM training data **lacks tacit procedural knowledge and failure knowledge from laboratory practices**; (3) Post-training preference optimization **compresses output diversity towards consensus**; (4) Most scientific benchmarks only measure single-turn prediction accuracy, **lacking a feedback loop from physical experiments back to computational models**. The author emphasizes that these issues cannot be solved by scale and scaffolding alone, and require a re-evaluation of fundamental design choices. **This aligns with the MIT Tech Review report (strong engineering capabilities, weak creativity).**

**Entry Point**: If you have a strong domain background, **"bring your domain's feedback loop into the sandbox"** is the most valuable contribution—this is also what is missing in direction three.

---

## Updated Implementation Roadmap (12 Weeks, with Specific Resources)

```mermaid
flowchart LR
  A["Phase A
Week 1–2
Run a trustworthy baseline"] --> B["Phase B
Week 3–6
Single component ablation"]
  B --> C["Phase C
Week 7–12
Closed-loop + open-source + scale up"]
  A -. "Process metrics" .-> V["Verification主线
Early stopping / Looping / Recovery / Partial credit"]
  B -. "Trustworthiness improvement" .-> V
  C -. "Continuous monitoring" .-> V
```

### Phase A (Week 1–2): Run a Baseline to Gain Trust

1. **Set up the environment**: Choose from DeepSeek Harness (`github.com/deepseek-ai/deepseek-harness`, note that it is in developer preview) / OpenHands / SWE-agent, and add **Polar** (to turn the harness into an RL environment)
2. **Select a benchmark**: Start with **LHTB** (46 questions, with fine-grained subtask scoring) because it naturally provides process metrics; then add **SWE-EVO** or **OSWorld 2.0** as a "difficulty ceiling" reference
3. **Fix an open-source model** (GLM-5.2 is under the MIT license, has a 1M context window, and performs well in long-term tasks, making it suitable for a baseline; or use the Qwen3 series 7B–32B for a trainable scale)
4. **Essential process metrics**: Final score / Early stopping rate / Number of invalid loops / Recovery success rate / Subtask partial scores / Progress per token / Time horizon

> ⚠️ **Do not use SWE-bench Verified as the main benchmark**. It has already saturated (93.9%) and approximately 19.78% of the "solved" tasks are semantically incorrect. It can be used for a sanity check, but not as the primary battlefield.

### Phase B (Week 3–6): Modify One Component, Perform Clean Ablation

Choose **one** (do not overreach), aiming for a 5–15 point improvement on the same model and proving transferability:

| Entry Point | Starting Paper | Difficulty |
|:---|:---|:---:|
| External task state | LongHorizon-Harness (2608.01964) | Medium |
| Dense process rewards | LHTB (2607.08964) + VPR (2605.10325) | Medium |
| Verifiable compaction | Context Compaction Theory (2608.01326) + ACE | Medium |
| Stuck detection + recovery | HORIZON (2604.11978) | Low (recommended starting point) |
| Skill extraction and reuse | Trace2Skill + SkillsBench | Medium |
| Constraint survival rate (safety) | Governance Decay (2606.22528) | Low (recommended starting point) |

### Phase C (Week 7–12): Closed-loop + Open-source + Scale Up

- Connect to RL: Use `slime` or `SkyRL-Agent` (preferred for long-term tasks), starting with GRPO, then trying DAPO / SC-GRPO
- Rewards: Sparse (final pass/fail) + Dense (subtask checks) + **Quality judge + trajectory-level behavior monitoring** (this step can reduce the hack rate from 28.57% to 0.56%, see 2606.26300)
- **Two essential checks**: Cross-family judge panel evaluation (do not rely solely on training judges); Consequence invariance testing (do not trust drifting judges)
- Scale: 7B–32B + LoRA, start with dozens to hundreds of trajectories

### Time Allocation Suggestions (Fine-tuning Original Notes)

- **50%** Direction One (Long-term Harness) — fastest to produce results
- **25%** Direction Three (Agentic RL + Rewards) — **at least half of this time should be spent on verifiers and reward hacking**, as verification is already a more challenging bottleneck than generation
- **15%** Direction Two (Self-evolution) — prioritize "failure modes" and "reliability ladder" over another self-improvement pipeline
- **10%** Read reviews + follow updates (focus on: METR updates, OSWorld 2.0 leaderboard, HF Daily Papers, `Awesome-Long-Horizon-Agents`, `Awesome-Credit-Assignment-in-LLM-RL`)
### Submission Windows

The **TTCL** and **CL4FMAgents** workshops at NeurIPS 2026, the **MemAgents**, **Agents in the Wild (Safety/Security)**, and **Lifelong Agent** workshops at ICLR 2026 — the call for papers of these workshops almost completely covers the three main directions of this notebook, making them the most suitable first stops for small teams.

---

## The Three Most Important Judgments (If You Only Remember Three Sentences)

1. **The long-term gap is real and significant, and it is systematically masked by short-term benchmarks. OSWorld 85% vs OSWorld 2.0 20.6%; SWE-bench Verified 72.8% vs SWE-EVO 25%. Any work that focuses on improving scores on short-term benchmarks is rapidly losing marginal value; any work that can consistently improve scores on long-term benchmarks is rapidly gaining value.**
2. **The bottleneck has shifted from "generation" to "verification." This is the most important cognitive shift for 2026. Models can now generate complex candidate solutions, but each verifier is only a proxy for the intended goal, and optimization will continue to widen this gap. Working on verifiers, diagnosing reward hacking, and decoupling evaluation from training signals are currently the most understaffed and impactful areas — and they serve all three main directions simultaneously.**
3. **The challenge in self-evolution is not "how to change," but "how to know if the change is correct." The conclusion from 1250 RSI review papers is that the quality of the literature is concentrated in areas with human auditing, and the most vacant and critical area is "self-assessment × closed-loop." Before diving into another self-improvement pipeline, think through what your independent evaluation channel will be. The stability-plasticity dilemma in memory layers, the emergence of deception in self-evolution, and test-time training weakening safety barriers — these negative results are more valuable in the long term than another +3% method.**