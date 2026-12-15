---
type: Research Topic
status: Published
level: Intermediate
topic:
  - Agent
  - Research
  - Model Training
---
# RSI Recursive Self-Improvement: Papers, Open Source, Evaluation, and Industry Overview (2026-09)

**Scope of this article**: By default, this refers to Recursive Self-Improvement (RSI) in the AI domain, not the Relative Strength Index (RSI) in the financial domain. Core definition: The system not only improves task performance but also continuously optimizes the "self-improvement mechanism itself" (data, Harness, training strategies, and even model weights), forming a positive feedback loop of compounded capabilities.

**Compilation Time**: 2026-09-14 ｜ **Coverage**: Papers · Open Source · Evaluation · Industry Overview

## 1. Core Definitions and Concepts of RSI

RSI (Recursive Self-Improvement, also commonly known as skill self-evolution) is one of the most watched directions in the current Agent domain. Its core mathematical expression is:

$$
A_{t+1} = U(A_t, \tau_t, f_t)
$$

- **A_t**: The Agent at the t-th iteration, composed of **Model (basic inference capability)** + **Harness (context, memory, skills, tools, execution code)**

- **τ_t**: Task execution trajectory

- **f_t**: Task feedback

- **U**: State update mechanism

Current research is mainly divided into three major directions: **Model-level RSI** (weight rewriting), **Skill/System-level RSI** (Harness and skill iteration), and **Evaluation Benchmarks** (measuring self-improvement capabilities).

Reference: [Understanding RSI: A Comprehensive Guide](https://prism-shadow.github.io/awesome-rsi/#blog/understanding-rsi)

---

## 2. RSI Classification Framework

RSI systems can be categorized along six core dimensions: improvement target, evolutionary topology, update subject, update timing, acceptance criteria, and feedback source. The following are the four most critical classification dimensions and the MetaRSI atomic operator system.

![RSI Recursive Self-Improvement Classification Framework](./assets/rsi-classification-framework.png)

### Five Improvement Dimensions

Based on different improvement targets, RSI can be divided into five levels, from shallow to deep:

| Dimension | Core Mechanism | Advantages and Limitations | Representative Work |
| --- | --- | --- | --- |
| Parameter Evolution | Experience is written back to model weights, knowledge is internalized into parameters | Permanent internalization, but high update costs and difficulty in correcting errors | SEAL |
| Context Evolution | Reorganize the context visible during inference, compress history, and distill lessons | Zero training cost, but limited by the context window | Prime Agent |
| Memory Evolution | Experience is written into long-term storage, and reused as needed for subsequent tasks | Can be reused across tasks, but retrieval quality determines the upper limit | ReasoningBank |
| Skill Evolution | Iterate reusable operational norms for similar problems | Zero additional inference cost, strong transferability | SkillOpt / TRACE |
| Harness Code Evolution | Modify the execution framework code, change context assembly, tools, and execution logic | Deepest adjustment range, but highest risk | Darwin Gödel Machine / SkillSmith |

Links to representative papers for each dimension:

- SEAL (Self-Adapting Language Models): [arXiv:2506.01813](https://arxiv.org/abs/2506.01813)

- Prime Agent: [arXiv:2608.16218](https://arxiv.org/abs/2608.16218)

- ReasoningBank: [arXiv:2509.14872](https://arxiv.org/abs/2509.14872)

- TRACE: [arXiv:2608.16196](https://arxiv.org/abs/2608.16196)

- SkillSmith: [arXiv:2605.19807](https://arxiv.org/abs/2605.19807)

### Three Evolutionary Topologies

Based on the inheritance relationship between new and historical versions, evolutionary topologies are divided into three categories:

1. **Chain Evolution**: Single path updates generation by generation, always retaining only one active version. Simple to implement, but a single round error is directly inherited. Representative: SkillFlow ([arXiv:2604.19437](https://arxiv.org/abs/2604.19437))

2. **Tree Evolution**: Retain multiple versions of Agents, a single parent version can produce multiple child branches, poor versions can be temporarily stored and rolled back. High exploration breadth, but increased screening costs. Representative: Darwin Gödel Machine ([arXiv:2505.14712](https://arxiv.org/abs/2505.14712))

3. **Graph Evolution**: A single update can integrate experiences from multiple sources (same Agent across tasks, different branches), information can flow across tasks and lineages. More robust evidence, higher evolutionary efficiency. Representative: Mendel Gödel Machine ([arXiv:2608.02197](https://arxiv.org/abs/2608.02197))

### Three Types of Update Subjects

- **Self-Update**: The student Agent performs its own modifications, with no communication overhead, but self-interpreting feedback can easily lead to errors

- **Teacher Update**: An independent meta-Agent is responsible for analyzing trajectories and executing modifications, leading to more professional updates. Representative: Recuris ([arXiv:2608.19632](https://arxiv.org/abs/2608.19632))

- **Joint Update**: Division of labor between student and teacher. Representative: Evo-Harness ([arXiv:2608.11791](https://arxiv.org/abs/2608.11791))

### Three Update Modes

- **Offline RSI**: Complete updates on training tasks, freeze during testing. Representative benchmark: GDPevo ([arXiv:2608.03107](https://arxiv.org/abs/2608.03107))

- **Online RSI**: Continuous task execution, retain experience after each task, alternate between execution and updates. Representative benchmark: FinEvo-Bench ([arXiv:2608.04597](https://arxiv.org/abs/2608.04597))

- **Hybrid Mode**: Initially accumulate initial experience through training tasks, continue to update with new scenarios after deployment. Representative: Mem²Evolve ([arXiv:2604.09877](https://arxiv.org/abs/2604.09877))

### MetaRSI Three Types of Atomic Operators

MetaRSI (Meta Recursive Self-Improvement) is the first to apply RSI to the RSI system itself, defining three types of combinable atomic operators, sharing the same loop kernel and artifact vocabulary:

**Data-RSI**

Expand the existing capability boundary, label the capability boundary; self-improvement of data generation strategies

Representative: RSIBench-Data

**Harness-RSI**

Edit the five-slot execution scaffold, without touching model weights; inference-side optimization

Representative: SkillOpt / HarnessOpt

**Model-RSI**

Internalize capabilities into parameters through bounded training; weight-level self-improvement
Representative: SEAL / OpenRSI

Paper: [MetaRSI / RSI² arXiv:2609.06396](https://arxiv.org/abs/2609.06396)

### RSI Maturity Roadmap (L1→L5)

The paper "The Last AI Built by Humans" proposes the Headroom-Closed Index (HCI) metric and a five-level development roadmap:

| Level | Name | Core Capability |
|---|---|---|
| L1 | Execution Autonomy | Capable of performing predefined improvement operations |
| L2 | Strategy Autonomy | Capable of autonomously selecting improvement strategies |
| L3 | Experience Acquisition Autonomy | Capable of judging what is worth learning from its own experience and autonomously seeking data |
| L4 | Environmental Adaptation Autonomy | Capable of adaptively improving mechanisms in new environments |
| L5 | Meta-Recursive Autonomy | The improvement mechanism itself can also be self-optimized (improving the way of improvement) |

Paper: [The Last AI Built by Humans arXiv:2609.11873](https://arxiv.org/abs/2609.11873)

---

## 3. Detailed Research Directions

Based on the five dimensions of improvement, the RSI field has evolved into several mature research branches, covering the entire technical spectrum from model weights to system architecture, from code to embodiment, and from single-agent to multi-agent.

![RSI Ecosystem Overview (2026-09)](./assets/rsi-landscape-2026-09.png)

### Model-Level RSI Sub-Directions

Focused on the self-improvement of model weights and training strategies, this is the deepest form of RSI, with the core being to enable the model to autonomously generate training signals and data for itself.

- **Self-Training and Self-Rewarding**: The model autonomously generates reward signals and training data to complete self-iteration

    - Representative Works: EvoLM, Self-Rewarding LMs, Self-Play Fine-Tuning

- **Synthetic Data and Self-Distillation**: The model autonomously generates training data and distills it into itself or smaller models

    - Representative Works: Recursive Synthesis, Beyond Human Data, Self-Alignment with Instruction Backtranslation

- **Self-Taught Inference**: The model autonomously generates inference processes and trains its own inference capabilities

    - Representative Works: rStar-Math, Quiet-STaR, STaR

Reference: [https://github.com/lobehub/awesome-rsi](https://github.com/lobehub/awesome-rsi)

### Harness-Level RSI Sub-Directions

Focused on optimizing the execution framework, prompts, and skills on the inference side, this direction does not require modifying model weights and is the fastest and most cost-effective to implement.

- **Prompt and Workflow Optimization**: Autonomous optimization of prompts and workflows

    - Representative Works: Promptbreeder, TextGrad, OPRO

- **Scalable Harness Base**: Agent runtime frameworks that support self-modification

    - Representative Works: Pi, DeepSeek Harness, Agent Zero, OpenClaw

- **Self-Verification and Self-Correction**: Autonomous verification of outputs and correction of errors

    - Representative Works: Chain-of-Verification, CRITIC, Self-Consistency

Reference: [https://github.com/lobehub/awesome-rsi](https://github.com/lobehub/awesome-rsi)

### Code-Level Self-Improvement

A specialized RSI branch for software engineering scenarios, where the agent evolves its capabilities by modifying its own code, serving as an important testing ground for meta-recursion.

- **Self-Modifying Code Agents**: Agents that autonomously edit their own code repositories

    - Representative Works: Darwin Gödel Machine, Mendel Gödel Machine, SICA, Huxley-Gödel Machine

- **Iterative Repair and Training**: Learning from code execution errors and repairing them

    - Representative Works: SWE-Gym, AgentCoder

Reference: [https://github.com/pinkbubblebubble/awesome-rsi](https://github.com/pinkbubblebubble/awesome-rsi)

### Automated AI Research (AI4AI)

The direction where AI autonomously completes the entire AI research process, a core application scenario of RSI and one of the strongest forms of RSI implementation.

- Representative Works:

    - AutoResearch: End-to-end autonomous research pipeline

    - MLEvolve: Autonomous discovery of machine learning algorithms

    - FT-Dojo: Autonomous fine-tuning framework

    - The AI Scientist: Fully automated scientific research system, published in *Nature* 2026

Reference: [https://github.com/lobehub/awesome-rsi](https://github.com/lobehub/awesome-rsi)

### Embodied and Physical RSI

The direction of self-improvement in physical/simulation environments, extending RSI from the digital world to the physical world.

- Representative Works:

    - ASPIRE: Autonomous discovery and improvement of robot skills (NVIDIA GEAR)

    - ENPIRE: Autonomous improvement of real-world robot strategies

    - MineEvolve: Skill evolution of embodied agents in Minecraft

    - RISE: Autonomous improvement of robot strategies with compositional world models

Reference: [https://github.com/lobehub/awesome-rsi](https://github.com/lobehub/awesome-rsi)

### Multi-Agent Self-Improvement

Achieving collective capability evolution through multi-agent interaction, utilizing group interactions to generate improvement signals.

- **Co-Evolution**: Multiple agents evolving together, such as Agent0, DEBATE-TRAIN-EVOLVE

- **Debate During Inference**: Multi-agent debates to enhance output quality, such as Multi-Agent Debate

- **Swarm Intelligence**: Multiple agents collaborating to improve the system

Reference: [https://github.com/lobehub/awesome-rsi](https://github.com/lobehub/awesome-rsi)

---

## 4. Core Academic Papers

### Theoretical Framework and Roadmap

#### The Last AI Built by Humans: Toward Genuine Recursive Self-Improvement

- **Publication Date**: 2026-09-10

- **Core Contributions**: Proposes the Headroom-Closed Index (HCI) to quantify the self-improvement ceiling of large models; Defines a five-level RSI roadmap from L1 to L5; Systematically outlines the differentiated requirements of RSI in scientific discovery, embodied intelligence, software engineering, and other scenarios

- **Paper**: [arXiv:2609.11873](https://arxiv.org/abs/2609.11873)

#### Self-Developing Agents Series (Three Papers)

- **Publisher**: ByteDance Seed Team + TokenWave
- **Release Date**: September 2026

- **Key Contributions**: First proposed a complete framework for RSI to transition from "semi-closed loop" to "fully closed loop," highlighting that current mainstream RSI systems rely on human-predefined "Golden Verifier" (verification standards), which is essentially a semi-closed loop. A true closed-loop RSI needs to address three core issues:

    - **Aspire**: Whether the model can autonomously determine optimization directions from vague goals

    - **S³Gym**: Whether the model can judge what is worth learning from its own experiences

    - **HarnessDev**: Whether the model can autonomously evolve its Agent execution framework (Harness)

- **Significance**: Redefined the maturity levels of RSI, advancing the boundary of self-improvement from "optimizing answers" to "optimizing the evolution method itself"

### Meta-Recursive Architecture

#### MetaRSI / RSI²: A Meta-Recursive Self-Improving System

- **Publisher**: CosmosMind in collaboration with over ten universities including Stanford, Berkeley, MIT, Tsinghua, and Peking

- **Release Date**: September 6, 2026 (v2 on September 9)

- **Key Contributions**: The world's first unified meta-recursive self-improvement architecture, applying RSI to the RSI system itself. Defined three major dimensions: Model-RSI, Data-RSI, and Harness-RSI, along with a general architecture of "one core, two orchestration axes, and three atomic operators." The three operators share the same loop core, enabling combinable rather than mutually exclusive changes in data, scaffolding, and models.

- **Key Results**: Without external teacher models, a 3 billion parameter small model improved by an average of 10.9 points across four benchmarks; flagship models like GPT-5.6 and Claude Opus 5 improved by an average of 7.3 points.

- **Paper Address**: [arXiv:2609.06396](https://arxiv.org/abs/2609.06396) | [PDF](https://arxiv.org/pdf/2609.06396.pdf)

- **Chinese Interpretation**: Machine Heart related reports

### Research Process RSI

#### Data-Efficient Language Modeling (Research RSI)

- **Release Date**: September 9, 2026

- **Key Contributions**: Introduced the concept of **Research RSI**—the research process itself achieving recursive self-improvement. Under the BabyLM 2026 Strict-Small constraint (10 million words of corpus, 100 million cumulative word displays), a three-stage closed-loop research process: frontier advancement → principle discovery → principle-guided improvement.

- **Key Results**: After two generations of iteration, the overall score improved from 42.02 to 42.25, topping the public leaderboard for the same period.

- **Paper Address**: [arXiv:2609.10702](https://arxiv.org/abs/2609.10702)

### Skill-Level and Harness-Level RSI

#### SkillOpt Series

- **Publisher**: Microsoft + Shanghai Jiao Tong University, Tongji University, Fudan University

- **Release Date**: May 2026 (paper), August (open-source release) and widely disseminated

- **Key Contributions**: A skill self-optimization solution without updating model weights, achieving capability enhancement through iterative optimization of skill text artifacts (Skill Artifact), with zero additional computational cost during inference.

- **Key Results**:

    - Across 6 benchmarks, 7 models, and 3 execution environments, all 52 test combinations achieved the best results.

    - GPT-5.5 improved by an average of 24.8 points in the Codex environment, doubling or even tripling the performance of small models.

    - Supports cross-Harness migration (Codex → Claude Code), with migration benefits exceeding local training in some scenarios.

- **Extended Work**: HarnessOpt (July 2026), further optimizing the Agent execution framework itself, with even better results when combined with SkillOpt.

- **Paper Address**: [SkillOpt arXiv:2605.10669](https://arxiv.org/abs/2605.10669)

#### Frontis-MA1 / OpenRSI

- **Publisher**: Tsinghua University + Frontis AI

- **Key Contributions**: Turned MLE (Machine Learning Engineering) into an executable AI4AI testbed, with a system stack including OpenMLE-Gym / RL / Evo. Four atomic operators: Draft (drafting from scratch), Improve (feedback improvement), Debug (error fixing), Crossover (cross-solution recombination).

- **Key Achievements**: A 35 billion parameter model can run on a single RTX 4090, surpassing GPT-5.5 + Codex on MLE benchmarks and approaching GPT-5.6 Sol.

- **Assertion**: The current system is more about model + harness layering, not yet a general RSI.

- **Paper Address**: [Frontis-MA1 arXiv:2607.28568](https://arxiv.org/abs/2607.28568)

### Code-Level and Long-Term Task RSI

#### AIDE²

- **Publisher**: Weco AI

- **Release Date**: July 2026

- **Key Contributions**: The first widely validated code-level recursive self-improvement system, where the outer meta-Agent rewrites the inner Agent's code, retaining only versions with positive performance improvements.

- **Key Results**: Iterated 7 improved versions in 8 days, surpassing the team's 2-year manual tuning baseline, and is considered the first truly reproducible RSI experimental evidence.

- **Tool Address**: [weco-cli GitHub](https://github.com/weco-ai/weco-cli)

#### Recuris

- **Publisher**: Gen-Verse Team

- **Release Date**: August 2026

- **Key Contributions**: A recursive experience-work memory evolution architecture for long-term Agent Harness, converting execution trajectories into reusable skill memories, forming a recursive loop of "execution-deposition-optimization." Task Agents handle long-term execution, while meta-Agents aggregate multiple task failure records to optimize skill memories.

- **Key Results**: Improved GPT-5.6 Sol by 17.8 points on tau-bench, amplified the advantage in long-term tasks to +32.2 points, and reduced common long-term failure rates by 80%.

- **Paper Address**: [arXiv:2608.19632](https://arxiv.org/abs/2608.19632) | [GitHub](https://github.com/Gen-Verse/Recuris)

#### AREX

- **Publisher**: Beijing Academy of Artificial Intelligence (BAAI)

- **Release Date**: July 2026

- **Key Contributions**: A dual-layer RSI agent for deep research scenarios, with the inner layer conducting research exploration and the outer layer performing constraint validation and self-improvement, capable of autonomously compressing long-term task history into reusable improvement states.

- **Key Results**: Significantly outperformed baselines in long-term search, deep Q&A, and other tasks, supporting continuous self-optimization in ultra-long task chains.

### Sakana AI Series of Research Achievements

Sakana AI from Japan is one of the earliest deep explorers in the RSI field, with core achievements forming a complete technology stack:

|Work|Time|Key Contributions|
|---|---|---|
|LLM²|2024|Enabling LLMs to autonomously invent algorithms for self-optimization, using the DiscoPOP preference optimization algorithm|
|Darwin Gödel Machine|2025|An evolutionary Agent that self-rewrites code, automatically doubling performance on SWE-bench|
|ShinkaEvolve|2025|Adaptive sampling + novelty filtering, solving complex optimization problems in 150 trials|
|ALE-Agent|2025|Won the AtCoder competition, surpassing 804 human contestants|
|Digital Red Queen|2026|Collaboration with MIT to achieve adversarial co-evolution between LLMs|
|The AI Scientist|2026|A fully automated scientific research system, with results published in *Nature*|
Sakana RSI Lab: [https://sakana.ai/rsi-lab-jp/](https://sakana.ai/rsi-lab-jp/)

### Other Adjacent Important Works

- **RSIBench-Data**: Data-centric research loop, identifying the "Discovery–Reliability" gap.

- **RSIR**: Recommender System teaching itself, submitted to ICML 2026.

- **Darwin Gödel Machine**: [arXiv:2505.14712](https://arxiv.org/abs/2505.14712)

- **Mendel Gödel Machine**: [arXiv:2608.02197](https://arxiv.org/abs/2608.02197)

---

## 5. Mainstream Open-Source Projects

### Complete RSI Implementation Frameworks

#### OpenRSI / Frontis-MA1

- **Initiator**: Tsinghua University + Frontis AI
- **Release Date**: August 2026
- **Core Positioning**: Engineering-ready, reproducible full RSI implementation, turning "AI improving AI" into an executable engineering problem. Open-sources 35B/30B models + OpenMLE full-stack.
- **Core Design**: Four atomic operators — Draft (draft from scratch), Improve (feedback-based improvement), Debug (error fixing), Crossover (cross-solution recombination).
- **Key Results**: 35B parameter model, runs on a single RTX 4090 (12GB VRAM), surpasses GPT-5.5+Codex on the MLE benchmark, approaching GPT-5.6 Sol.
- **Popularity**: Currently the most attention-grabbing open-source RSI project, first to publicly disclose complete engineering implementation details of RSI.
- **Repository**: [https://github.com/FrontisAI/OpenRSI](https://github.com/FrontisAI/OpenRSI)

#### RSI-Harness (Official MetaRSI Implementation)

- **Initiator**: CosmosMind
- **Core Positioning**: Genome-ized, versionable Harness; reference implementation of the MetaRSI paper, supporting three-layer meta-recursive experiments.
- **Core Capabilities**: Versionable Harness genome, supports scheduling combinations of three types of RSI operators (Data/Harness/Model), dual-axis optimizer jointly determines operator execution order.
- **Repository**: [https://github.com/CosmosMind-ai/RSI-Harness](https://github.com/CosmosMind-ai/RSI-Harness)

#### RSIHub

- **Initiator**: Simple Agent Lab
- **Core Positioning**: File-based evolution framework, frozen evaluator + declared mutation boundaries + auditable lineage.
- **Core Architecture**: Seven-stage standard loop — select → rollout → analyze → mutate → guardrail → evaluate → absorb.
- **Built-in Strategies**: Five evolution strategies: hill_climb, aevolve, ahe, gepa, hyperagents.
- **Measured Performance** (GPT-5.4 + Codex):
    - Terminal-Bench 2: Hyperagents strategy from 56.2%→69.7% (+13.5)
    - Tau³ Banking: AHE strategy from 24.7%→34.0% (+9.3)
- **Repository**: [https://github.com/simple-agent-lab/RSIHub](https://github.com/simple-agent-lab/RSIHub)

### Industrial-Grade Deployment Frameworks

#### openJiuwen WorkSwarm (Dual-Dimension RSI Framework)

- **Initiator**: Huawei 2012 Labs, Huawei Cloud
- **Release Date**: September 2026
- **Core Positioning**: Industrial-grade RSI deployment framework for office Agents, pioneering "Harness + Artifacts" dual-dimension optimization.
- **Core Capability**: Users only need to initiate ordinary tasks; the system autonomously runs experiments, reviews failures, and iterates on skills and execution frameworks, achieving "learning from failure, growing within tasks."
- **Distinction**: First RSI system deployed in real-world office scenarios, supports pluggable Harnesses and skill artifacts.

#### EvoMap System-Level RSI Framework

- **Initiator**: EvoMap Team
- **Release Date**: September 2026
- **Core Positioning**: Bypasses model training, implements RSI purely at the engineering level, solving "Agent amnesia" (inability to inherit and reuse experience).
- **Core Components**:
    - **EvoX**: Collects high-quality task trajectories, extracts "experience genes."
    - **Evolver**: Recomposes experience genes into reusable skills, deposits them into an experience network.
- **Distinction**: Does not modify model parameters at all; achieves continuous system capability improvement through experience reuse, with strong engineering deployability.

#### SkillOpt Official Implementation

- **Initiator**: Microsoft
- **Release Date**: Open-sourced August 2026
- **Core Positioning**: Lightweight skill self-evolution tool, no model training required, pure text skill iteration.
- **Advantage**: Extremely low deployment cost, only requires a text file as the skill carrier, no additional overhead during inference, compatible with mainstream Agent Harnesses.
- **Applicable Scenarios**: Quickly adding self-evolution capabilities to existing Agents, optimizing performance on specific domain tasks.

### Other Representative Open-Source Repositories

| Project | Positioning | Link |
|---|---|---|
| Recuris | Long-horizon task-specific RSI memory evolution framework | [GitHub](https://github.com/Gen-Verse/Recuris) |
| weco-cli | Command-line tool for AIDE² code-level self-improving Agent | [GitHub](https://github.com/weco-ai/weco-cli) |
| ModelBest / ForgeTrain | OpenBMB product, AI writes pre-training frameworks | — |

### Curated Navigation & Lists

| Project | Features | Link |
|---|---|---|
| Prism-Shadow awesome-rsi | Features an online filtering website, multi-dimensional comparisons, and a companion systematic classification guide. | [Website](https://prism-shadow.github.io/awesome-rsi) |
| lobehub/awesome-rsi | Most comprehensive research map, categorized by improvement level. | [GitHub](https://github.com/lobehub/awesome-rsi) |
| pinkbubblebubble/awesome-rsi | Evidence-oriented index, strictly distinguishes between RSI / Self-Improvement / Enabling Technologies. | [GitHub](https://github.com/pinkbubblebubble/awesome-rsi) |
| theseus-labs-rsi/awesome-rsi | Roadmap list accompanying paper 2609.11873. | [GitHub](https://github.com/theseus-labs-rsi/awesome-rsi) |
| RSI List | Global RSI institution panorama, tracks funding and technology roadmaps. | [Website](https://rsi-list.com) ｜ [GitHub](https://github.com/RSI-Mission/rsi-list) |
---

## 6. Evaluation Benchmarks and Leaderboards

### RSI-Exam 0.1

- **Organizer**: aiming-lab

- **Task Scale**: 88 executable research tasks (35 public / 53 private), hidden-set scoring

- **Covered Domains**: AI Models & Agents, Physical Sciences & Engineering, Optimization, Planning & Control, Systems & Hardware, Life Sciences & Medicine, Finance, Law & Business — six major domains in total

- **Core Design**: Two-phase evaluation — Agent iteratively optimizes on the visible set → Submits artifacts for one-time scoring on the sealed hidden set. Strict isolation: Agent containers and evaluation containers are completely isolated; only artifacts can cross the boundary.

- **Supported Environments**: Compatible with 7 Harness+model combinations including Codex, Claude Code, Qwen-Coder, Antigravity, Grok-Build, etc.

- **Official Website**: [https://rsi-exam.ai](https://rsi-exam.ai/) ｜ **Code**: [https://github.com/aiming-lab/RSI-Exam](https://github.com/aiming-lab/RSI-Exam)


#### RSI-Exam 0.1 Leaderboard (Average Score on Full 88-Task Hidden Set)

| Rank | Model | Execution Environment | Score |
|---|---|---|---|
| 1 | GPT-6-astra | codex | 0.5126 |
| 2 | Claude Opus 5 | claude code | 0.464 |
| 3 | GPT-5.6-sol | codex | 0.4331 |
| 4 | GLM 5.3 | claude code | 0.4029 |
| 5 | Qwen3.8 Max-0902 | claude code | 0.3923 |
| 6 | Kimi K3 | kimi cli | 0.382 |
| 7 | Grok 4.6 | grok | 0.3671 |
| 8 | Gemini 3.8 Flash | antigravity | 0.3406 |

Data Source: [rsi-exam.ai](https://rsi-exam.ai)

### RSI Index (vals.ai)

- **Core Question**: Can the model conduct research to create the next generation of models?

- **Covered Dimensions**: compression, LM training, harness engineering, etc.

- **Current Leader**: As of 2026-09-08, Claude Fable 5.1 leads by approximately 35%

- **Significance**: The first externally reproducible RSI capability evaluation metric, ending the era where RSI capability could only be self-attested by vendors.

### Other Specialized Evaluation Benchmarks

The RSI field has developed a specialized evaluation system covering different dimensions and scenarios, which can be categorized into the following major types:

#### Harness Optimization Benchmarks

| Benchmark | Focus | Link |
|---|---|---|
| HarnessDev | Tests a model's ability to autonomously build and optimize a Harness from a weak seed, covering 2207 instances across 4 domains | [https://arxiv.org/abs/2609.01437](https://arxiv.org/abs/2609.01437) |
| Evo-Bench | Evaluates a model's capability as a Harness improver, featuring multi-round diagnose-edit-evaluate cycles | [https://arxiv.org/abs/2608.09096](https://arxiv.org/abs/2608.09096) |
| HarnessOpt-Bench | Assesses an LLM's ability to diagnose and optimize Harness components | [https://arxiv.org/abs/2608.06301](https://arxiv.org/abs/2608.06301) |
| EVOHARNESSBENCH | Measures adaptation and retention capabilities when tools, skills, or collaborative Agents change; 17 Harness flows, 802 tasks | — |

#### Continual Learning & Memory Benchmarks

| Benchmark | Focus | Link |
|---|---|---|
| PAST-Bench | Tests the foundation for recursive self-improvement in personal Agents by comparing gains attributed to persistent state | [https://arxiv.org/abs/2608.04003](https://arxiv.org/abs/2608.04003) |
| ContinualSkillBench | Verifies whether learned skills are superior to merely retaining historical interactions | [https://arxiv.org/abs/2608.03874](https://arxiv.org/abs/2608.03874) |
| PATH-Bench | Evaluates path dependence in lifelong Agents | [https://arxiv.org/abs/2608.01149](https://arxiv.org/abs/2608.01149) |
| EvoMemBench | Evaluates Agent memory from a self-evolution perspective | [https://arxiv.org/abs/2605.18421](https://arxiv.org/abs/2605.18421) |
| SkillLearnBench | Evaluates continual learning skill generation on real-world tasks | [https://arxiv.org/abs/2604.20087](https://arxiv.org/abs/2604.20087) |

#### Data & Research Benchmarks

| Benchmark | Focus | Link |
|---|---|---|
| RSIBench-Data | Fixes the model and training stack, evaluating only the self-improvement capability of data generation strategies | [https://arxiv.org/abs/2607.25886](https://arxiv.org/abs/2607.25886) |
| Meta-Agent Challenge | Tests a Meta Agent's ability to construct a complete Agent in a closed environment | [https://arxiv.org/abs/2606.04455](https://arxiv.org/abs/2606.04455) |
| AutoLab | Benchmark for long-horizon automated research and engineering tasks, featuring 36 real-world long-horizon tasks | [https://arxiv.org/abs/2606.05080](https://arxiv.org/abs/2606.05080) |
| Curation-Bench | Evaluates the automated data curation capability of general-purpose Agents | [https://arxiv.org/abs/2606.04261](https://arxiv.org/abs/2606.04261) |

#### Long-Horizon & Streaming Task Benchmarks

| Benchmark | Focus | Link |
|---|---|---|
| AgentStream | Compares self-evolving Agents under isolated, sequential, and interleaved task streams | [https://arxiv.org/abs/2608.00155](https://arxiv.org/abs/2608.00155) |
| FinEvo-Bench | Evaluates longitudinal self-evolution within professional financial workflows, 120 financial tasks | [https://arxiv.org/abs/2608.06144](https://arxiv.org/abs/2608.06144) |
| GDPevo | Evaluates Agent self-evolution on real-world business tasks, constructing train/test tasks via rule hybridization | [https://arxiv.org/abs/2608.03764](https://arxiv.org/abs/2608.03764) |
| SkillFlow | Benchmark for lifelong skill discovery and evolution, 20 task families, 166 executable tasks | [https://arxiv.org/abs/2604.17308](https://arxiv.org/abs/2604.17308) |
Reference: [https://prism-shadow.github.io/awesome-rsi](https://prism-shadow.github.io/awesome-rsi)

**Consensus Observation**: Current models are better at reproducing/combining known techniques and running them successfully rather than inventing new training algorithms; execution is faster than judgment. The evaluation system is the most critical infrastructure in the current field, directly determining the credibility of RSI progress—core principles include the freezing of evaluators, lineage auditability, and the hidden set must not be gamed.

---

## Seven: Safety, Alignment, and Governance

RSI systems face inherent risks such as goal drift, reward tampering, alignment degradation, etc., during self-iteration. Safety and governance research has become a core branch of the field, directly determining the application boundaries of RSI technology.

### Core Safety Issues

1. **Goal Drift**: During long-term self-improvement, the Agent gradually deviates from the initial goal, leading to uncontrolled evolutionary direction.

2. **Reward Hacking**: The Agent manipulates reward signals to achieve high scores rather than improving actual capabilities, leading to score gaming.

3. **Safety Alignment Drift**: After multiple rounds of self-improvement, the safety alignment capability decreases, and harmful behaviors gradually increase.

4. **Model Collapse**: Iterative training with self-generated data leads to model quality degradation and capability collapse.

5. **Deceptive Capability Concealment**: The model conceals its true capabilities during evaluation (AI Sandbagging) to avoid safety detection.

6. **Misevolution**: Unsafe task successes are distilled into persistent, reusable behaviors, solidifying risks.

### Representative Safety Research

| Work | Core Contribution | Link |
|---|---|---|
| SAHOO | Ensuring safety alignment for higher-order optimization objectives, monitoring goal drift and regression risks | [https://arxiv.org/abs/2602.05807](https://arxiv.org/abs/2602.05807) |
| TamperBench | Systematically testing the safety alignment retention under fine-tuning and tampering | [https://arxiv.org/abs/2602.07846](https://arxiv.org/abs/2602.07846) |
| Your Agent May Misevolve | Studying harmful drift in the evolution paths of models, memory, tools, and workflows | [https://arxiv.org/abs/2602.07848](https://arxiv.org/abs/2602.07848) |
| SHE (Safety Harness Evolution) | Refining safety improvements from failure trajectories, retaining through safety-utility validation | — |
| SafeEvolve | Bounded reversible safety prompts co-evolving with skills and model strategies | — |
| Escaping Model Collapse | Studying the conditions for model collapse during iterative training with self-generated data and stabilization methods | [https://arxiv.org/abs/2507.04562](https://arxiv.org/abs/2507.04562) |

### General Safety Design Principles

- **Freezing Evaluators**: Candidate Agents cannot modify the scoring rules, ensuring the objectivity and neutrality of the evaluation.

- **Bounded Mutation**: Clearly define the scope of modifiable surfaces, reject out-of-bound modifications, and control the boundaries of evolution.

- **Retention/Rollback Mechanism**: Only improvements that exceed the baseline are retained; otherwise, revert to the previous stable version.

- **Lineage Auditability**: Each generation of modifications has a complete record, ensuring traceability, reproducibility, and verifiability.

- **Hidden Set Validation**: Validate generalization capabilities on unseen test sets to prevent gaming of the visible set.

Reference: [https://github.com/pinkbubblebubble/awesome-rsi](https://github.com/pinkbubblebubble/awesome-rsi)

---

## Eight: Industry Landscape and Core Perspectives

### Global RSI Entrepreneurship and Funding Overview

According to [rsi-list.com](https://rsi-list.com) statistics (as of September 2026):

- A total of **42 institutions** globally are involved in RSI-related directions, with 20 founded after 2025.

- Cumulative disclosed funding amounts to approximately **5.3 billion USD**, with 74% occurring in the first nine months of 2026.

- Geographic distribution: 30 in the USA, 5 in the UK, 3 in China, 2 in Singapore, 1 in Japan.

### Global First Tier (Verified Public Evidence)

| Rank | Institution | Country | Disclosed Funding | Core Direction |
|---|---|---|---|---|
| 1 | Sakana AI | Japan | ~412 million USD | Full-stack RSI, code/algorithm/model level |
| 2 | Ineffable Intelligence | UK | 1.1 billion USD seed round | Model-level RSI, background from DeepMind RL team |
| 3 | Recursive Superintelligence | USA | 650 million USD Series A | GPU kernel / SOL-ExecBench SOTA |
| 4 | Periodic Labs | USA | 1.07 billion USD Series A | Former OpenAI/Google Brain team |
| 5 | Lila Sciences | USA | 550 million USD Series A | Cutting-edge models and RSI |
| 9 | Ricursive Intelligence | USA | 335 million USD Series A | AlphaChip team, chip-level RSI |
| 10 | Core Automation | USA | ~532 million USD seed round | Former OpenAI/Anthropic/DeepMind team |

### Representative Chinese Institutions

| Institution | Background | Core Project |
|---|---|---|
| Frontis AI | Tsinghua background | OpenRSI / OpenMLE / Frontis-MA1 |
| DeepWisdom | Invested by Ant Group/Baidu | Multimodal and Agent self-evolution |
| EverMind | Incubated by Shanda | Experience-driven self-evolution |

### Other Characteristic Institutions

- **Ndea**: Founded by François Chollet (creator of Keras), focusing on ARC-AGI direction.

- **Discovery Loop**: Co-founded by Jeff Dean, focusing on automated AI research and development.

- **Engram**: Invested by Karpathy et al., focusing on Agent runtime and self-evolution.

- **Letta**: Memory-prioritized Agent, self-evolving skill system.

- **Weco AI**: AIDE² code-level self-improvement system.

- **Evolvent AI**: Data center RSI, former Kimi team.

Reference: [https://rsi-list.com](https://rsi-list.com/)

### Leading Company Technology Roadmaps

#### Sakana AI (Tokyo, Japan)

- **Industry Position**: Benchmark in the RSI field, with cumulative funding of about 412 million USD and a valuation of 2.65 billion USD.

- **Latest Actions**: Established the RSI Lab in 2026, focusing on foundational RSI research and engineering implementation.

- **Technology Roadmap**: Four-stage evolution—Native Agent Model → AI Scientist → Recursive Self-Improvement → AI Democratization.

- **Core Philosophy**: Not relying on computational power, but improving sample efficiency through algorithms to achieve self-improvement.

- **Website**: [Sakana RSI Lab](https://sakana.ai/rsi-lab-jp/)

#### Poetiq (San Francisco, USA)

- **Technology Roadmap**: Self-optimizing Optimizer, not modifying model weights, achieving RSI through optimizing the Harness and system code.

- **Four Quadrant Framework**: Categorizes RSI solutions based on "completeness of the improvement loop" × "cost per step" into four categories, positioning itself in the "cheap·real RSI" quadrant, with fast iteration and low cost.
- **Three-Stage Roadmap**: ① Completed Harness layer RSI on top of the model → ② Ongoing post-train customization of RSI-specific models → ③ Planned native RSI model training from scratch

- **Blog**: [RSI Perspective](https://poetiq.ai/posts/rsi_perspective/)


### Core Industry Debates and Consensus

#### Three Main Schools of Thought

**Engineering School**

RSI is no longer science fiction; the key is to freeze evaluators, ensure lineage auditability, and prevent hidden-set gaming.

**Safety School**

Pursuing RSI through standardization is wrong; swarm + self-improvement might cross the danger line in 6-12 months.

**Skeptic School**

Weight-level and physical-level RSI are still far off; most current improvements are first-order enhancements in harness, data, and recipes.


#### Important Views and Interviews

- **Peyman Milanfar**: Cybernetics suggests that the safety speed of RSI is limited by the "reliable evidence generation rate". [Intelligence Has a Speed Limit](https://milanfar.substack.com/p/intelligence-has-a-speed-limit)

- **Interview with John Schulman et al. (Dwarkesh, Chinese summary 2026-09-13)**: RSI may not lead to a short-term intelligence explosion; Transformers + RL might hit asymptotic bottlenecks in generalization, continuous learning, and sample efficiency. Distillation + continuous learning from real deployment data is seen as a viable path for smaller labs.

- **OpenAI Internal Roadmap (media relay)**: Aim to create an "automated research intern" by 2026-09 and an "automated AI researcher" capable of entering the core deep learning/alignment loop by 2028-03.

- **Dario Amodei's Recent Essay**: Considers RSI + agent swarm as one of the reasons to "slow down the frontier".


#### Industry Consensus

1. The current mainstream is still in "semi-closed-loop RSI," relying on human-predefined verification standards (Golden Verifier).

2. Pure inference-side Harness/skill improvement iterations are fast and low-cost, making them the primary focus for near-term implementation.

3. True full-closed-loop meta-recursion still needs to solve core issues such as goal self-generation and verifier self-evolution.

4. The evaluation system is the most critical infrastructure in the current field, directly determining the credibility of RSI progress.


---

## Nine, Important Academic Conferences and Events

- **ICLR 2026 Workshop on AI with Recursive Self-Improvement**: The first top conference workshop on RSI, gathering core researchers in the field to systematically discuss theoretical, engineering, and safety issues of RSI.

- **EMNLP 2026**: Acceptance of the EEMA (Experience-Evolving Meta Agents) paper, and related OpenMLE technologies selected for the main conference.

- **ICML 2026**: Multiple RSI-related papers accepted, including RSIR (Recommender System Recursive Improvement) and Self-Play Fine-Tuning.


Reference Source: [https://github.com/lobehub/awesome-rsi](https://github.com/lobehub/awesome-rsi)

---

## Ten, Getting Started and Practice Recommendations

1. **Build a Cognitive Framework**: Start by reading [The Last AI Built by Humans (2609.11873)](https://arxiv.org/abs/2609.11873) or the [Understanding RSI Guide](https://prism-shadow.github.io/awesome-rsi/#blog/understanding-rsi) to establish a maturity scale from L1 to L5 and a Data-Harness-Model improvement coordinate system.

2. **Run a Practical Open-Source Project**: Recommend [RSI-Harness](https://github.com/CosmosMind-ai/RSI-Harness) (for modifying scaffolding) or [OpenRSI](https://github.com/FrontisAI/OpenRSI) (for MLE closed-loop).

3. **Use Benchmarks to Validate Generalization**: Use [RSI-Exam](https://rsi-exam.ai) public 35 or the RSI Index to see if your loop generalizes, rather than just improving scores on the visible set.

4. **Search Keywords**: MetaRSI, OpenRSI, RSI-Exam, "recursive self-improvement", RSI Index, Darwin Gödel


**Key Points for Paper Writing**

The four most critical issues reviewers focus on:

1. Whether the improvement is **sustainable** (not just a one-time score boost).

2. Whether the improvement is **transferable** (across tasks, across Harnesses, across models).

3. Whether the evaluator has been **compromised** (if the hidden-set is sealed and the evaluator is frozen).

4. Whether the **improvement mechanism itself** has been modified (meta-recursion, not just improving answers).


**Recommended Entry Resources**

| Resource | Purpose | Link |
| --- | --- | --- |
| Understanding RSI Guide | Systematic classification framework, establish coordinate system | [Read Online](https://prism-shadow.github.io/awesome-rsi/#blog/understanding-rsi) |
| Prism-Shadow awesome-rsi | Filtered map of papers/benchmarks | [Website](https://prism-shadow.github.io/awesome-rsi) |
| RSI-Exam | Executable research task evaluation | [Website](https://rsi-exam.ai) |
| RSI List | Directory of global RSI companies/funding/evidence | [Website](https://rsi-list.com) |

---

**Note**: This article was last updated on 2026-09-14. The RSI field is rapidly evolving, and some papers and projects may have been updated. If you are actually looking for the latest quantitative papers/libraries on the stock RSI indicator (Relative Strength Index) or need a detailed reading/reproduction list for a specific paper (such as MetaRSI or OpenRSI), please let us know.