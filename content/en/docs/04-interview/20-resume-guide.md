---
type: Career Guide
status: Published
level: Beginner
topic:
  - Interview & Job Search
  - Agent
---
# AI Agent Resume Writing Guide

> A resume is not a chronological list of experiences, but a chain of evidence to convince the interviewer that you can deliver an Agent system from 0 to 1.

---

## 📌 Section Goals (Section Objectives)

- Learn how to write AI Agent / RAG / LLM projects as resume highlights that can be probed during interviews.
- Differentiate the focus of algorithm roles and development roles to avoid a "one-size-fits-all" resume.
- Organize project evidence using the L1-L4 capability model: basic cognition, development implementation, advanced optimization, production engineering.
- Master the one-page resume structure, project bullet formula, quantifiable metrics writing, and common pitfalls to avoid.
- Use a runnable script to quickly check if project descriptions are too vague, lack metrics, or lack technical actions.

---

## 💡 Core Concepts (Key Concepts)

### 1. The Essence of a Resume: An Interview Entry, Not a Personal Biography

An AI Agent position resume only needs to answer three questions:

1. **What real problems have you solved?**
2. **What Agent / RAG / LLM technology did you use to solve them?**
3. **Can the results be quantified, reproduced, and probed?**

If a project description cannot be probed for architecture, data, metrics, and trade-offs, it is not an effective highlight.

### 2. Writing a Resume for Three Types of Readers

| Reader | What They Care About | How to Write the Resume |
|:---|:---|:---|
| ATS / AI Screening | Keyword Matching | Clearly write keywords such as LangGraph, RAG, MCP, Milvus, FastAPI, evaluation metrics, etc. |
| HR / Recruitment | Position Fit, Stability | Titles, skills, and project directions should align with the job description, avoiding too many unfamiliar acronyms |
| Technical Interviewers | Technical Depth, Contribution Boundaries | Clearly describe your actions, metrics, challenges, and trade-offs for each project |

### 3. Implementing the 1-2-5 Framework in Your Resume

| Framework | Resume Implementation |
|:---|:---|
| 1 Principle | Change from "What I Have Learned" to "What I Have Achieved" |
| 2 Tracks | Algorithm roles emphasize experiments, models, and metrics; development roles emphasize systems, stability, and business value |
| 5 Steps | The resume, application, mock interviews, Vibe Coding, and outcome presentation should support each other |

### 4. Mapping the L1-L4 Capability Model

| Level | Resume Evidence | Common Phrasing |
|:---|:---|:---|
| L1 Basic Cognition | Understanding of Agent / RAG / LLM fundamentals | "Mastered the basic principles of ReAct, Tool Use, vector retrieval, and Function Calling" |
| L2 Development Implementation | Ability to create a functional system | "Implemented a multi-tool Agent service based on LangGraph + FastAPI" |
| L3 Advanced Optimization | Ability to identify and optimize bottlenecks | "Improved Recall@5 from 71% to 84% by using hybrid retrieval + rerank" |
| L4 Production Engineering | Ability to deploy, monitor, reduce costs, and handle failures | "Integrated log tracking, failure retry, cost budgeting, and evaluation pipelines" |

---

## 🔍 Deep Understanding (In-Depth Understanding)

### Recommended One-Page Resume Structure

```text
Name / Phone / Email / GitHub / Personal Website
Target Position: AI Agent Development Engineer / LLM Algorithm Engineer

Education: School, Major, Time, Core Courses or Rankings

Technical Stack: Group by direction, do not list all tools
  Agent: LangGraph / AutoGen / ReAct / Tool Calling / Memory
  RAG: Milvus / FAISS / BGE / Reranker / GraphRAG
  LLM Engineering: vLLM / FastAPI / Docker / LangSmith / Promptfoo

Project Experience: 2-3 strong projects, each with 4-5 bullet points

Internship / Research / Open Source: Prioritize experiences most relevant to the target position

Publications / Blogs / Awards: Only include content that enhances position credibility
```

### Universal Project Bullet Formula

```text
Designed and implemented a 【system/module】 in 【business/research scenario】 using 【technology stack】,
solving 【specific problem】 by 【optimization actions】 to improve 【metric】 from A to B,
and solidifying 【reusable artifacts/engineering capabilities】.
```

### Differences in Writing for Different Positions

#### Algorithm Role Version

Algorithm roles emphasize "problem definition, experiment design, metric improvement, innovation points."

```text
Designed an Agentic RAG retrieval strategy for multi-hop question answering, introducing query decomposition + reranker
re-ranking mechanisms, improving Recall@5 from 68.3% to 82.7% on a self-built financial QA test set of 300 questions,
and completed baseline comparisons and ablation studies with BM25, Dense Retrieval, and GraphRAG.
```

#### Development Role Version

Development roles emphasize "system implementation, stability, performance, business closure."

```text
Built an enterprise knowledge base Agent service using LangGraph + FastAPI + Milvus, supporting document parsing,
hybrid retrieval, tool invocation, and streaming responses; reduced P95 response time from 4.8s to 1.6s through caching,
asynchronous queues, and failure retries, handling over 2000 queries daily with stability.
```

### 7 Types of Evidence to Include in AI Agent Projects

| Evidence | Explanation | Example |
|:---|:---|:---|
| Scenario | Why it was done | "Slow retrieval of corporate policy documents, repetitive answers by human customer service" |
| Architecture | How the system is organized | "Four-layer architecture: Planner, Retriever, Tool Executor, Evaluator" |
| Data | What was used for validation | "Self-built QA dataset of 300 questions, covering regulations, procedures, and edge cases" |
| Metrics | How success is measured | "Recall@5, Faithfulness, P95 latency, tool invocation success rate" |
| Optimization | What actions were taken | "Hybrid retrieval, rerank, caching, fallback, prompt compression" |
| Trade-offs | Why it was designed this way | "Sacrificed some recall for lower latency to ensure online experience" |
| Retrospective | How it can be improved | "Next steps: integrate online feedback and continuous evaluation sets" |

### Common Low-Quality Writing Practices

| Low-Quality Practice | Problem | Solution |
|:---|:---|:---|
| "Familiar with LangChain, worked on RAG projects" | Lacks context, actions, and metrics | Write about the system, dataset, metrics, and your contributions |
| "Used large models to complete intelligent Q&A" | Too generalized | Clearly describe the retrieval, generation, evaluation, and deployment process |
| "Improved system performance" | Unverifiable | Write about Recall, accuracy, latency, cost, and user satisfaction |
| "Participated in project development" | Unclear contribution boundaries | Write "Responsible for the document parsing module / evaluation module / Agent state machine" |
| "Read multiple papers" | Not a tangible output | Write "Reproduced a certain method and completed comparative experiments on a self-built dataset" |

### Do Not List, Group Your Technical Stack

Not recommended:

```text
Python, Java, C++, LangChain, LangGraph, AutoGen, CrewAI, PyTorch, TensorFlow,
Milvus, Redis, MySQL, Docker, Kubernetes, Vue, React, Linux...
```
Recommendations:

```text
Agent Development: LangGraph, ReAct, Function Calling, Tool Registry, Memory
RAG Systems: Milvus, FAISS, BGE Embedding, Reranker, GraphRAG
Engineering Deployment: FastAPI, Docker, Redis, Asynchronous Tasks, Log Monitoring
Model Training: PyTorch, LoRA, SFT, DPO, Evaluation Set Construction
```

### Three Ready-to-Use Project Templates

#### Template 1: RAG / Knowledge Base Agent

```text
Project: Enterprise Knowledge Base RAG Agent
- Implement an enterprise knowledge base Q&A system based on FastAPI + Milvus + BGE + LangGraph, covering document parsing,
  hybrid retrieval, reranking, citation tracing, and multi-round questioning.
- Construct a 300-item business QA evaluation set, using Recall@5, Faithfulness, and Answer Relevance
  to evaluate performance, and increase the correct citation rate from 72% to 88%.
- Design a retrieval failure fallback, sensitive word interception, and log tracing mechanism to reduce the proportion of hallucinations and improve traceability.
- Package the project as a Docker Compose one-click start demo and write two versions of project explanation for algorithm and development roles.
```

#### Template 2: Multi-Agent Collaboration System

```text
Project: Travel Planning Multi-Agent System
- Design four types of Agents (Planner, Researcher, Budgeter, Critic) based on LangGraph,
  supporting user preference parsing, attraction retrieval, budget constraints, and itinerary reflection.
- Introduce a state machine and task queue to control the collaboration order of Agents, solving issues of circular calls and context bloat.
- Construct an evaluation set using 50 real travel requirements, evaluating planning quality from three dimensions: executability, budget consistency, and user preference coverage.
- Integrate tool invocation logs and failure retry mechanisms to increase the tool invocation success rate to 94%.
```

#### Template 3: Agent Evaluation / Harness

```text
Project: Agent Automation Evaluation Harness
- Design an offline evaluation pipeline for tool-invoking Agents, supporting test set management, LLM-as-Judge,
  rule-based scoring, and regression comparison.
- Incorporate task completion rate, tool invocation accuracy, average cost, and P95 latency into a unified report, supporting automatic checks before PR.
- Compare the applicability of Promptfoo, LangSmith, and Braintrust, ultimately choosing a lightweight custom script to meet the course project validation needs.
- Through continuous evaluation, identify three common failure types: incorrect tool parameters, context pollution, and unstable rejection boundaries.
```

---

## 💻 Code Examples (Code Samples)

### Environment Description

- Python Version: Python 3.10+
- Dependencies: Standard library only
- `requirements.txt`: See `docs/04-interview/examples/requirements.txt`

### Running Instructions

```bash
cd AgentGuide
python docs/04-interview/examples/resume_storytelling_check.py --mode resume
python docs/04-interview/examples/resume_storytelling_check.py --mode story
```

This script will not write your resume for you, but it can help you identify three types of issues:

- Whether project bullets lack quantifiable metrics.
- Whether weak verbs like "responsible for," "participated in," or "familiar with" are used.
- Whether project descriptions lack background, actions, results, and reflections.

### Minimal Input Example

```text
Build an enterprise knowledge base Agent service using LangGraph + FastAPI + Milvus,
improve Recall@5 from 68% to 84% through hybrid retrieval and reranking,
and integrate log tracing, failure retry, and evaluation set regression.
```

### Expected Output Example

```text
score: 100
warnings: []
suggestions:
- Keep the current writing style, prepare architecture diagrams, evaluation set construction, and failure cases for interviews.
```

---

## 🎯 Interview Questions (How to Answer in Interviews)

### Q1: Did you really do this project yourself?

Answer Strategy:

1. First, clearly explain the module you were responsible for in 20 seconds.
2. Then, describe a technical challenge you personally solved.
3. Finally, provide changes in metrics or specific deliverables.

Example:

```text
I mainly handled the retrieval and evaluation modules. Initially, the system used vector retrieval, which worked well for FAQ-type questions,
but often failed to recall complete information for process-type questions. Later, I introduced a hybrid retrieval using BM25 + dense retrieval,
followed by reranking, and constructed a 300-item business QA test set, improving Recall@5 from 68%
to 84%. This result also exposed issues with the granularity of long document segmentation, so I subsequently implemented chapter-level segmentation.
```

### Q2: Why didn't you use an existing platform, like Dify / Coze?

Answer Strategy:

- Platforms are suitable for quickly validating business processes.
- Custom development is suitable for demonstrating underlying capabilities, controllability, and evaluability.
- If the position is more development-focused, emphasize platform integration capabilities; if more algorithm-focused, emphasize controllable experiments.

### Q3: How did you get your metrics? Are they reliable?

Answer Strategy:

1. Explain the source of the test set.
2. Explain the definition of the metrics.
3. Explain the process of manual sampling or failure case analysis.

```text
The test set comes from 50 real policy documents and 300 manually rewritten questions, covering definition, process,
and exception handling questions. For metrics, I didn't just look at subjective satisfaction, but also considered Recall@5,
citation accuracy, answer relevance, and the results of manual sampling.
```

### Q4: What are the most likely points to be questioned in your resume?

- Whether the metric improvements are reproducible.
- Whether your contribution boundaries are clear.
- Why you chose this architecture or framework.
- Whether there are failure cases and iteration records.
- How the system would change if the data volume increased by 10 times.

---

## 📚 Extended Reading (Further Reading)

- [Complete Guide for Fall Recruitment](./08-job-hunting-guide.md)
- [Complete Guide for HR Interviews](./10-hr-interview.md)
- [Agent System Interview Questions](./03-agent-questions.md)
- [RAG Full Process Interview Questions](./02-rag-questions.md)
- [Complete Guide for Agent Evaluation](../02-tech-stack/agent-evaluation-complete-guide.md)
- [Complete Guide for Agent Evaluation Harness](../02-tech-stack/26-agent-evaluation-harness-guide.md)
- [Project Storytelling Techniques](./21-storytelling.md)

---

## ✅ Final Self-Checklist

Check each item before submitting your resume:

- Each project has at least one quantifiable metric.
- Each project can clearly explain "background, actions, results, and reflections."
- Technical stacks are grouped by direction, without meaningless keyword stacking.
- The algorithm role version highlights experiments and metrics, while the development role version highlights systems and implementation.
- Every abbreviation in the resume can be clearly explained.
- GitHub / Demo / Article links are accessible.
- Prioritize a one-page resume, avoiding space wastage on irrelevant courses and low-relevance experiences.