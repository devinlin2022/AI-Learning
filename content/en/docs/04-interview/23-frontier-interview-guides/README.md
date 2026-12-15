---
type: Index
status: Published
level: General
topic:
  - Interview & Job Search
  - Research
  - Foundation Models
---
# 2026 AI Frontier Interview Topics

> High-signal review entries distilled from extensive interview experiences and topic notes: not aiming for "the more questions, the better," but helping you quickly build a knowledge map, answer framework, and project evidence.

---

## 📌 Section Objectives

- Cover the most common advanced exploration directions for 2026 AI / Agent positions.
- Break down the extensive question bank into topics that can be reviewed in 30～60 minutes.
- Clearly define four types of preparation tasks: "must-answer, deep-dive, design, and evidence."
- Do not add company tags to unverified questions, and do not use "standard answers" to obscure conditions and trade-offs.

## 🗺️ Topic Map

| Topic | Core Questions | Suitable Positions | Suggested Time |
|:---|:---|:---|:---:|
| [Self-Evolving Agent](./self-evolving-agents.md) | How does the system update from experience, and how does it prevent degradation? | Agent algorithms, research, platform | 60 minutes |
| [Agentic RL](./agentic-rl.md) | How can multi-step environment feedback be transformed into reliable training signals? | Reinforcement learning, post-training, Agent algorithms | 90 minutes |
| [AI Infra](./ai-infra.md) | How to optimize from GPU all the way to online services? | Training infrastructure, inference deployment, platform engineering | 90 minutes |
| [Data and Evaluation](./data-and-evaluation.md) | How do data, metrics, judges, and online feedback form a closed loop? | Data, evaluation, RAG, Agent | 60 minutes |
| [Coding Agent](./coding-agent.md) | How can an Agent safely locate, modify, and verify in a real repository? | Coding Agent, development tools, Agent infrastructure | 60 minutes |
| [World Models](./world-models.md) | What kind of predictive model can truly support planning and decision-making? | World models, embodied, autonomous driving, Agent | 60 minutes |
| [Image Generation](./image-generation.md) | How do generative models train, control, evaluate, and accelerate? | AIGC, visual algorithms, multimodal | 60 minutes |
| [Speech Generation](./speech-generation.md) | How to balance audio quality, rhythm, timbre, real-time performance, and safety? | TTS, speech algorithms, multimodal | 60 minutes |
| [Project Deep Dive](./project-deep-dive.md) | How to prove that the project is real, effective, and that the critical parts were done by you? | All technical positions | 45 minutes |

## 🎯 Position Combinations

| Position | Core Must-Read | Second Topic | Supporting Basics |
|:---|:---|:---|:---|
| Agent Algorithms | Agentic RL, Self-Evolving Agent | Data and Evaluation, Coding Agent | [Agent System Questions](../03-agent-questions.md) |
| Agent Development | Coding Agent, Data and Evaluation | AI Infra, Self-Evolving Agent | [Development Specialized](../06-development-specialized.md) |
| Post-training / RL | Agentic RL, Data and Evaluation | Self-Evolving Agent, Coding Agent | [Theory Questions](../01-theory-questions.md) |
| AI Infra | AI Infra, Coding Agent | Agentic RL, Data and Evaluation | [Algorithm Coding Questions](../22-algorithm-ai-coding-question-bank.md) |
| Multimodal Generation | Image Generation or Speech Generation | World Models, Data and Evaluation | [Theory Questions](../01-theory-questions.md) |
| Embodied / World Models | World Models, Data and Evaluation | Agentic RL, Image Generation | [Embodied AI Learning Guide](../../05-roadmaps/embodied-ai-vla-learning-guide.md) |

## 🧩 How to Use Each Topic

On the first pass, only look at the "core map" and try to explain the relationships between modules without looking at the answers. On the second pass, complete the high-frequency questions, record your answers, and compress them to two minutes. On the third pass, select a system design question and draw out the states, data, metrics, and failure branches. Finally, connect the topic to your own projects; knowledge points without evidence only count as "heard of."

Unified three-tier expression:

```text
30 seconds: Definition + Problem solved + One key boundary
2 minutes: Mechanism + Selection + Metrics + Failure modes
15 minutes: Architecture + Data + Experiments + Ablation + Production risks + Post-mortem
```

### Question Tags

- **Must-Answer**: Basic questions that the target position should consistently answer.
- **Deep-Dive**: Questions used to distinguish between "read the article" and "actually did it."
- **Design**: Requires drawing architecture, defining interfaces, metrics, and exception processes.
- **Evidence**: Must be connected to projects, data, experiments, or online results.

## 🗓️ 14-Day Topic Sprint

| Day | Task |
|:---:|:---|
| 1～2 | Core topics for the target position: knowledge map + must-answer questions |
| 3～4 | Second topic: knowledge map + must-answer questions |
| 5 | Data and evaluation, to supplement the verification loop for the two topics |
| 6 | Project deep dive, generate the main project follow-up tree |
| 7 | First mock interview, record vague points and unsupported numbers |
| 8～10 | Deep-dive questions, system design questions, and code / pseudocode questions |
| 11 | Three failure cases and one negative result post-mortem |
| 12 | Three-tier expression: 30 seconds, 2 minutes, 15 minutes |
| 13 | Second mock interview, only follow up on weak points |
| 14 | One-page cheat sheet, stop expanding questions, ensure sleep and state |

## 🧪 Content Guidelines

This topic adopts the following editing rules:

1. Extract questions that can distinguish the level of candidates from a large-scale question list, without simply stacking all questions.
2. Remove duplicate adjacent questions and organize "what, why, how, and how to verify" into follow-up chains.
3. Only retain general principles for annotating real company questions, and do not fabricate sources for unverifiable questions.
4. Emphasize conditions, trade-offs, and verification in answer points, and do not claim that there is a single standard answer.
5. Do not include resumes, accounts, caches, intermediate files, and large attachments with unclear sources.

## 📚 Supporting Entries

- [Complete Interview and Job Search Guide](../README.md)
- [Agent Interview Playbook Collection](../18-agent-interview-playbooks/)
- [AI Agent Project Storytelling Techniques](../21-storytelling.md)
- [2026 Agent Job Search Roadmap](../../05-roadmaps/agent-job-ready-roadmap-2026.md)
- [2026 AI Research Directions](../../06-research-frontiers/01-ai-research-directions-expanded.md)

---

<!-- AUTO-GENERATED-CONTENT:START -->
## Complete Content Index

<!-- The table below is auto-generated from metadata; do not edit manually. -->

| Document | Type | Status | Difficulty | Theme |
|:---|:---|:---|:---|:---|
| [Agentic RL Interview Guide](./agentic-rl.md) | Job Search Guide | Published | Advanced | Interview preparation, Agent |
| [AI Infra Interview Guide](./ai-infra.md) | Job Search Guide | Published | Advanced | Interview preparation, inference deployment |
| [Coding Agent Interview Guide](./coding-agent.md) | Job Search Guide | Published | Advanced | Interview preparation, Coding Agent, Agent |
| [Data and Evaluation Interview Guide](./data-and-evaluation.md) | Job Search Guide | Published | Advanced | Interview preparation, evaluation |
| [Image Generation Interview Guide](./image-generation.md) | Job Search Guide | Published | Advanced | Interview preparation, multimodal |
| [Project Deep Dive: BFS Mainline × DFS Follow-up](./project-deep-dive.md) | Job Search Guide | Published | Advanced | Interview preparation, project practice |
| [Self-Evolving Agent Interview Guide](./self-evolving-agents.md) | Job Search Guide | Published | Advanced | Interview preparation, Agent |
| [Speech Generation Interview Guide](./speech-generation.md) | Job Search Guide | Published | Advanced | Interview preparation, multimodal |
| [World Models Interview Guide](./world-models.md) | Job Search Guide | Published | Advanced | Interview preparation, embodied intelligence |
<!-- AUTO-GENERATED-CONTENT:END -->