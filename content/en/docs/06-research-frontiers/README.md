---
type: Research Topic
status: Published
level: General
topic:
  - Research
  - Agent
  - Foundation Models
---
# AI Research Directions Worth Heavy Investment in 2026: Insights from Frontier Lab Job Descriptions and Strategies

> [!IMPORTANT]
> This topic was synchronized from the author's knowledge base on 2026-08-25, focusing on the judgment of 2026 AI research directions based on signals from frontier Lab recruitment and public strategies. Trend judgments are time-sensitive. When involving papers, benchmarks, and institutional dynamics, please continue to verify original sources using the clues provided in the text.

- **Deep Dive**: [2026 AI Research Directions Worth Heavy Investment: Full Sub-Direction Expansion](./01-ai-research-directions-expanded.md)
- **Synced Version**: Main page revision 56, knowledge base last edited 2026-08-24

> **Track Papers & Evidence**: [Follow RSI](https://adongwanai.github.io/follow-rsi/) focuses on Harness self-evolution, providing paper evidence cards and reading paths. New findings are published after manual review. Start with [《Why AI Still Can't Self-Evolve》](https://adongwanai.github.io/follow-rsi/articles/why-ai-self-improvement.html), or Star the [GitHub repository](https://github.com/adongwanai/follow-rsi).

## Topic Navigation

| Main Theme | Core Problem | Suggested Entry Point |
|:---|:---|:---|
| Long-Horizon Tasks + Harness | State Externalization, Context Compression, Failure Recovery, Sub-Agents, Skills | [View Full Sub-Directions](./01-ai-research-directions-expanded.md#方向一长程任务--harness-工程) |
| Self-Evolution / Fully Self-Training | Experience Internalization, Memory Strategy, Self-Evaluation, Closed-Loop Reliability | [View Full Sub-Directions](./01-ai-research-directions-expanded.md#方向二自进化--fully-self-training) |
| Agentic RL + Verifier | Long-Horizon Credit Assignment, Scalable Reward, Reward Hacking | [View Full Sub-Directions](./01-ai-research-directions-expanded.md#方向三agentic-rl--可扩展奖励验证器) |

**Note Objective**: Starting from the 2025–2026 job descriptions (25 categories) of Qwen, Zhipu's Tang Jie's internal letter ("Touch High" plan), ByteDance Seed, Moonshot AI (Kimi), DeepSeek, OpenAI, Anthropic, and other first-tier Labs' recruitment and public statements, systematically sort out "what directions to work on now." Focus on answering three questions: What are companies truly betting on? Where are the high-ROI directions for individuals/small teams? How to invest specifically?

## **I. Background: Why Start with JDs and Strategy Letters?**

Large language models have entered a stage where "the upper bound of capabilities is being redefined." The marginal returns from simply chasing short-task benchmarks and incremental architectural innovations are rapidly diminishing. What truly determines the generational gap is the ability to enable models to **stably complete tasks lasting from hours to days** in real, complex environments, to **accumulate experience and iterate on themselves**, and the **scalable reward and safety mechanisms** that support all of this.

-   **Zhipu's "Touch High" Plan** (Tang Jie's internal letter "The Giant Wave Has Arrived" on July 11, 2026): Clearly continues the "counter-intuitive" route, stating no pursuit of short-term commercial monetization in the next two years, aiming directly for the next high ground of AGI, "failure if not reaching the summit." Four core engines:
    1.  Long-Horizon Tasks – From "instant Q&A" to "grand engineering," new-generation memory architectures, learning, doing, and remembering simultaneously, autonomously decomposing goals like "designing novel anti-cancer drug molecules" into thousands of subtasks.
    2.  Fully Autonomous Agent Systems – Large-scale collaboration of specialized agents, evolving from "intelligent assistants" to a "digital employee society."
    3.  Fully Self-Training – After human high-quality data peaks, using compute as evolutionary fuel, AI vs. AI (Self-Play), synthetic data factories, reconstructing its own code within safety sandboxes.
    4.  Extreme Safety & Governance – Particularly emphasized, planning to invest tens of billions of resources to tackle mechanistic interpretability, clarifying neuron logic, moving from black box to transparency.
    *   Follow-up (August): Tang Jie publicly reflected that trillion parameters were an early detour. GLM-5.3, without changing parameter count, used just one month of scaling up long-horizon task environments + reinforcement learning, improving the internal Code Bench by about 50%. Mid-training/pretraining might be next.
-   **Qwen Team**: 2026 campus recruitment opened 25 categories of positions, almost covering the entire full-stack of foundational LLMs (frontier algorithms for base models, pretraining, Infra, post-training, multimodal, Agent, AI safety, AI for Science/Engineering, etc.). Job descriptions repeatedly emphasize "defining what the next-generation model should look like" and "not just participating, but being the best." The highest density is in post-training, Agent, reward & evaluation, and self-evolution related directions.
-   **ByteDance Seed**: Completed foundational model organizational restructuring in August 2026. Established four first-level departments (reporting to Wu Yonghui):
    -   Pretrain Data (unifying multimodal/ultra-large model pretraining data);
    -   **Horizon RL** (integrating post-training/inference/visual understanding, focusing on reinforcement learning to enhance intelligence ceiling, with sub-teams for RL Scaling, Reasoning, Visual RL);
    -   Product Posttrain-Work (B-side/Agentic office scenarios, supporting Doubao, Dola task modes);
    -   Product Posttrain-Chat (C-side chat).
    *   The clear goal is to merge similar work, reduce overlap, paving the way for the rumored 5-trillion-parameter ultra-large model while strengthening Agentic capabilities.
-   **Moonshot AI (Kimi)**: Defined the 2026 paradigm as Harness engineering + horizontal scaling. K2.5/K2.6 introduced Agent Swarm (up to 300 sub-agents collaborating in parallel, 4000+ tool calls, PARL training). K3 (2.8T MoE, million-token context) emphasizes long-context encoding, autonomous research. Established over 51 million sandboxes during AgentEnv training. Public statement: Long context (working duration), token efficiency, and agent clusters combined = stronger Agent. Empirical evidence that Harness determines the upper limit has emerged (the same model with different Harness can yield significant score differences).
-   **DeepSeek**: Large-scale recruitment expansion (at least doubling all departments), with Agent Harness team, Agent Infra, Code Agent data, continual learning/self-evolution/new paradigm Frontier researchers at the core. Public formula: **Model + Harness = Agent**. Open-sourced DeepSeek Harness v0.1 in August 2026 (MIT license, everything is a plugin, including the Agent Loop itself), explicitly supporting Self-Evolving Agent Harness. Aligning with systems like Claude Code, recruitment repeatedly mentions "context management, long-term memory, Subagent, self-evolution."
-   **OpenAI & Anthropic**: High-frequency public discussion topics include Recursive Self-Improvement (RSI), automated AI researchers, Agent-written code exceeding 80% (Anthropic data from May 2026: Claude contributed over 80% of merged code, engineer daily code output ~8x). Multi-agent coordination risks and opportunities. Anthropic's "When AI Builds Itself" report shows task completion time horizon roughly doubling every 4 months; OpenAI launched the RSI Index, GPT-5.6 Sol can independently complete some post-training tasks. However, MIT Technology Review and others point out that current Agents still have significant shortcomings in truly open-ended innovative research (strong engineering, weak creativity).
These signals are highly consistent: **pushing the upper limits (challenging the upper bounds of intelligence) + laying the groundwork (open-source and engineering implementation)**. This perfectly aligns with the global frontier in 2026—numerous reviews on Long-Horizon Agents and Self-Evolving Agents (such as the 149-page survey "Towards Long-Horizon Agents," arXiv 2507.21046, and subsequent reliable self-evolution reviews), the rapid doubling of the METR time horizon (from seconds to 12+ hours, recently accelerating to about 4 months per doubling), and breakthroughs in long-term coding and Agent benchmarks by GLM-5.x / Qwen3.x / Kimi K3 / DeepSeek V4.

## **II. Comprehensive Overview of 25 Qwen Job Categories (Categorized by Direction, Verified to Match Official Campus Recruitment)**

**DIRECTION 01 Top Talent Program for Alibaba Stars**

1. Frontier technologies for foundational large models (architecture, learning mechanisms, multimodal multi-agents, data, inference optimization, evaluation, and safety)
2. Training algorithm-system synergy (stability across thousands of cards, Fine-Grained MoE, long-context attention, self-evolving training loop)

**DIRECTION 02 Model Foundation: Pre-training · Data · Infra**

1. Pre-training (MoE optimization, linear/sparse attention, KV Cache, training stability, optimizer, scaling laws, distillation)
2. Pre-training data (collection, quality assessment, filtering and ratio, synthesis, mid-train model-driven synthesis, data scaling)
3. Infra (training system optimization, high-performance inference, MFU improvement)

**DIRECTION 03 Post-Training and Reinforcement Learning**

1. Post-training (high-quality data synthesis, RL and preference alignment, adaptive pipeline, full pipeline training, data flywheel)
2. Merging algorithms (data strategy, conflict resolution, on-policy distillation, knowledge fusion)
3. Model self-evolution (RSI capability, automatic iteration of SFT/RL data, automatic mining of training data, automatic Infra tuning)
4. Reinforcement learning (PPO/DPO/GRPO/ORPO, rule following, multi-objective balancing, reasoning models)
5. Reinforcement learning model training (stability and efficiency of large-scale RL, agentic RL pipeline, training data and rewards for coding/long-horizon Agents)

**DIRECTION 04 Rewards, Alignment, and Evaluation**

1. Agentic Reward System (reward signals supporting large-scale agentic RL, verifiers, specialized capabilities)
2. RLHF algorithms (preference collection and modeling, reward model, bad case clustering, LLM judge/verifier)
3. Large model evaluation (weakness mining, LLM-as-a-judge, reward signal synthesis, evaluation framework)
4. Evaluation system algorithms (weakness diagnosis, evaluation datasets, boundary testing, evaluation engineering)

**DIRECTION 05 Multimodal · Full-Modal · Multilingual**

1. Multimodal foundational models and multimodal Agents (visual/video encoders, cross-modal fusion, token compression, world representation, perception-reasoning-planning-memory-tool-environment interaction)
2. Full-modal foundational models (audio/video understanding, multiple speakers, aesthetics, agentic and long-term tasks, proactive/live interaction)
3. Multilingual technology (pre-training, evaluation, post-training, multimodal alignment)

**DIRECTION 06 Agents and Coding**

1. Agent algorithm research (Cowork Agent, Computer Use Agent, Envs/Harness, Data Design, Agentic Rewarding)
2. Agentic Coding model training (code refactoring, long context, repository-level understanding, long-term generation, planning-memory-self-reflection)
3. AI Agent development (planning, reasoning, tool use, memory, RAG, RL/SFT/DPO, Agent framework and runtime, evaluation system)
4. Harness research engineer (co-evolution of models and Harness, capability boundaries of VL/Coding/Cowork, experimental platform, feedback loop)

**DIRECTION 07 AI Safety**

1. Safety-focused large models (cybersecurity, data security, content security vertical foundations)
2. AI safety (safety datasets, domain adaptation, multimodal perception detection, agent reasoning and planning, adversarial safety and evaluation)

**DIRECTION 08 AI for Science/Engineering**

1. AI for Science (foundational models and core algorithms for scientific scenarios, end-to-end intelligent modeling)
2. AI for Engineering (application in engineering scenarios, self-evolving/long-horizon/multi-agent enhancement, Agent systems and evaluation benchmarks)

## **III. High ROI Core Directions (Priority for Individuals/Small Teams)**

Considering the strategic focus of multiple labs, global research density (explosion of reviews on long-horizon and self-evolving agents), verifiability, and resource barriers, the three highest ROI directions currently are (further evidence supports this):

**1. Long-term task capability + Harness engineering (highest priority)**

Core issue: Models are strong in single steps, but they still drift, stop early, or fail to recover in real tasks (repository-level coding, multi-hour research, cross-tool workflows). The bottleneck has shifted from "model weights" to the "co-evolution of the model and external Harness."

Why high ROI: Fast feedback, quantifiable (PassRate, time horizon, process metrics), open-source friendly, and in high demand by companies. By 2026, empirical evidence shows that changing the Harness for the same backbone can bring a 10-18 percentage point improvement (verified by Jefferies and others); METR shows that the time horizon of frontier Agents has reached 12+ hours, with the doubling cycle shortened to about 4 months; DeepSeek has open-sourced Harness, Kimi Agent Swarm, ByteDance Horizon RL, and Qwen Harness positions all emphasize this direction.

Key sub-issues: Dense process rewards, continue-until-timeout strategy, experience memory and skill reuse, failure recovery mechanisms, self-evolution of the Harness itself (everything is a plugin).

**2. Self-evolution / Fully Self-Training (co-evolution of models and systems)**

Core issue: Human-generated high-quality data is reaching its peak, and speed is becoming a differentiator. Let models/Agents write code, synthesize data, tune Infra, and accumulate skills to form a closed loop.

Why high ROI: Directly serves "AI training AI," with a surge in papers and open-source projects (Self-Evolving Agents Survey series, Co-Evolution research). Systems already in place have significantly reduced token consumption and doubled success rates for the same tasks; Anthropic and OpenAI have implemented RSI internally (over 80% code contributions, partial automation of post-training); DeepSeek explicitly marks continuous learning/self-evolution as a frontier direction.

Key sub-issues: Automatic skill library extraction, memory solidification, self-modification of scaffolding (prompts/tool strategies), hybrid offline/online self-evolution, code self-refactoring within a secure sandbox, reliability ladder (decoupled evaluation and updates).

**3. Agentic RL + Scalable Reward/Verifier System**

Core issue: Stability and efficiency of large-scale agentic RL, credit assignment for long-term trajectories, and scalable, hack-resistant reward signals.

Why high ROI: Post-training is currently the most cost-effective lever. GRPO and its variants + executable verifiers have become de facto standards. ByteDance has established a new Horizon RL department, Kimi emphasizes end-to-end RL training of Agents (PARL), and multiple labs are continuously investing in data and rewards for Code Agents; Zhipu GLM-5.3 has achieved significant improvements using pure RL in long-term environments.

Key sub-issues: Stability and efficiency of large-scale agentic RL, credit assignment for long-term trajectories, scalable and hack-resistant reward signals.
Key Sub-issues: Process Reward Design, Hybrid Rewards (Rules + Model + Verifier), Asynchronous Training, Protection Against Reward Hacking, Decoupling Evaluation and Training Signals.

## **Four, ROI Assessment of Other Directions (Honest Comparison)**

| **Direction** | **Short-term ROI** | **Resource Threshold** | **Feedback Speed** | **Company Fit** | **Recommendation** |
|-|-|-|-|-|-|
| Long-term Harness + Dense Rewards | Very High | Low-Medium | Fast | Very High | **Primary Focus** |
| Self-evolving Coding Agent | Very High | Low-Medium | Fast | Very High | **Primary Focus** |
| Agentic RL + Verifiable Rewards | Very High | Medium | Medium-Fast | Very High | **Primary Focus** |
| Multimodal/Full-modal Agent | Medium-High | Medium | Medium | High | Pursue if you have a visual background, or as an enhancement module |
| Agent Safety and Explainability | Medium | Low-Medium | Medium | High | Strongly recommended to embed in primary directions (ZhiPu's billion investment) |
| Agent Trajectory Synthetic Data Flywheel | Medium | Medium | Medium | High | Serve primary directions |
| Pre-training Architecture/MoE/Long Context | Low | Very High | Slow | Medium | Only if you already have significant resources or system expertise (ZhiPu has reflected on the detour) |
| Infra (Training/Inference Systems) | Low | Very High | Slow | Medium | Mainly for internal team optimization |
| AI for Science/Engineering | Low (Short-term) | Medium-High | Slow | Medium | Consider if you have strong domain expertise, high long-term impact |
| Pure Multilingual/Pure Safety Base | Medium-Low | Medium | Medium | Medium | Opportunities in vertical scenarios, but weak general applicability |

**Conclusion**: Other directions are not without value, but for most individuals/early researchers, the short-term ROI is significantly lower than the top three. The smartest strategy is to focus on high ROI directions while integrating multimodal, safety, and data aspects as "enhancement plugins." Harness engineering is transitioning from an "optional" to a "must-have" component—evidence determining the upper limit of Agents is now sufficient.

## **Five, Specific Investment Paths for Three Directions (Practical Version, Updated Resources)**

```mermaid
flowchart TB
  subgraph T1["Direction 1: Long-term Harness Engineering"]
    direction LR
    A1["Reproduce Baseline"] --> A2["Improve One Component"] --> A3["Form a Closed Loop and Open Source"]
  end
  subgraph T2["Direction 2: Self-evolving Coding Agent"]
    direction LR
    B1["Fixed Tasks and Baseline"] --> B2["Trajectory Refinement and Failure Reflection"] --> B3["Measure Success Rate and Transfer"]
  end
  subgraph T3["Direction 3: Agentic RL"]
    direction LR
    C1["Sandbox and Verifier"] --> C2["GRPO and Hybrid Rewards"] --> C3["Training Iteration and Failure Analysis"]
  end
  T1 ~~~ T2
  T2 ~~~ T3
  classDef track1 fill:#F0F4FF,stroke:#82A7FC,color:#1F2329;
  classDef track2 fill:#F1F8F0,stroke:#8FCB86,color:#1F2329;
  classDef track3 fill:#FFF8E8,stroke:#E5B85C,color:#1F2329;
  class A1,A2,A3 track1;
  class B1,B2,B3 track2;
  class C1,C2,C3 track3;
```

**Direction 1: Long-term Harness Engineering + Dense Reward Evaluation**

1. Weeks 1-2: Reproduce Baseline. Install Harbor + Terminus-2 / OpenHands / DeepSeek Harness, run LHTB, RoadmapBench, AgencyBench, Terminal-Bench, or relevant subsets of METR. Fix open-source models and record final scores + process metrics (early stopping rate, number of iterations, recovery success rate, time horizon).
2. Weeks 3-6: Improve One Component. Add continue-until-timeout, dense process rewards (check intermediate artifacts at each step), lightweight memory (experience graph or skill library), and plugin-based extensions. Goal: Improve the model by 5-15 points and demonstrate transferability.
3. Weeks 7-12: Closed Loop + Open Source. Open-source the improved Harness and write a clear ablation technical report.

Key Resources: "Towards Long-Horizon Agents" review (July 2026, 149 pages), Harbor + LHTB, RoadmapBench, AgencyBench, DeepSeek Harness, METR time horizon page, Jefferies Agent practical comparison.

**Direction 2: Self-evolving Coding Agent (Skill/Memory/Scaffolding Evolution)**

1. Starting Point: Choose a simple coding agent (OpenHands / Qwen-Code / DeepSeek Harness, etc.), and repeatedly run the same type of tasks on a fixed repository set.
2. Add Evolution Loop: Trajectory → skill extraction (encapsulate successful paths into Skill Blocks); Failure → reflection + memory writing; Optionally allow the Agent to modify prompts or tool strategies (sandbox rollback). Advanced: Harness self-modification (plugin generation).
3. Metrics: Token consumption, success rate, and cross-task transfer after multiple rounds of the same task. Advanced: Connect to long-term environments for offline + online hybrid.

Key Resources: Self-Evolving Agents Survey (arXiv 2507.21046 and subsequent reliable self-evolution/L0–L4 taxonomy reviews), Self-Evolving Coding Agents research, GenericAgent, MemOS, skill tree projects, DeepSeek Harness plugin architecture.

**Direction 3: Agentic RL + Verifiable Rewards (GRPO Series + Hybrid Rewards)**

1. Environment: Docker sandbox + executable verifier (pytest, custom check scripts), prioritize coding or terminal tasks.
2. Algorithm: Start with GRPO, then try variants like DAPO.
3. Reward Design: Sparse (final pass/fail) + Dense/Hybrid (process checks + LLM-as-Judge + rule filtering to prevent hacking).
4. Training: Small models (7B–32B) + LoRA, start with dozens to hundreds of trajectories and then expand. Goal: Improve the resolve rate and analyze failure modes.

Key Resources: slime, VERL, TRL GRPOTrainer, AgentV-RL, HERO, NVIDIA/Hugging Face Agentic RL tutorials, ByteDance DAPO related open-source. Practical Suggestions: SFT cold start → GRPO → failure case mining → iterate.

**Overall Investment Recommendations**

- Time Allocation: 60% Direction 1 (fastest to produce visible results), 30% Direction 2 or 3 (choose based on existing experience), 10% read reviews and stay updated.
- Minimum Viable Experiment: Select a hard benchmark + open-source model + modifiable Harness, run the baseline in two weeks, and achieve quantifiable improvements in four weeks.
- Output-Oriented: Open-source repo, clear ablation technical report, process analysis. These directly address the most urgent capabilities currently needed in front-line labs (DeepSeek/Harness positions, Qwen Harness engineers, ByteDance Horizon RL, etc.).
- Pitfall Avoidance: Do not start with pre-training on millions of cards or pure architecture innovation; first, get the "model + Harness + reward loop" running smoothly, then push towards self-evolution/larger scale. Safety and explainability are recommended as "plugins" for primary directions rather than independent mainlines.
## **Six, Conclusion and Personal Choice Recommendations**

2026–2028 is the window period for "transitioning from capable of answering to reliably executing, from manual iteration to self-evolution." The four major engines of ZhiPu, the 25 job density categories of Qwen, the Horizon RL and Agentic split of ByteDance, the Kimi Harness + Swarm, the DeepSeek Model+Harness formula, and the empirical evidence from OpenAI/Anthropic RSI, have clearly mapped out the direction: **long-term autonomy + self-evolution loop + scalable rewards and safety** is the current highest-leverage path.

Personal investment principles:

- Prioritize problems with fast feedback, verifiability, and controllable resource thresholds.
- Treat safety, data, and multimodality as enhancements, not as initial diversions.
- Output-oriented: open-source + reproducible experiments + process analysis are more valuable in the long term than simply chasing scores.
- Focus on the METR time horizon and Harness empirical evidence—these are the most robust progress indicators currently available.