---
type: Index
status: Published
level: General
topic:
  - Agent
  - Context Engineering
  - Frameworks & Tools
---
# Tech Stack: Agent Development Centered on Context Engineering

## Core Philosophy

> **The Essence of Agent Development = Context Engineering**
>
> After in-depth research into mainstream Agent products in the industry (Claude Code, Manus, Cursor, etc.), we discovered: **The core of Agent development is not calling LLM APIs, but designing systems to control the flow of information to the LLM.**
>
> This is the essence of Context Engineering—providing the right information, in the right format, to the LLM at the right time.

---

## 📚 Table of Contents

### 🎯 Core: The Context Engineering System

Context Engineering comprises 7 core components. All our documentation is organized around this system:

```
Context Engineering
├── 1. Instruction / System Prompt
│   └── 18-context-engineering-guide.md - Detailed Prompt Techniques
│
├── 2. User Prompt
│   └── [Integrated into various practical documents]
│
├── 3. Short-term Memory
│   └── 15-agent-memory.md - Complete Guide to Memory Systems
│
├── 4. Long-term Memory
│   ├── 15-agent-memory.md - Memory Persistence
│   └── 12-factor-agent-architecture.md - Architecture Design
│
├── 5. Retrieved Information (RAG)
│   ├── 14-context-engineering.md - RAG & Context
│   └── 18-context-engineering-guide.md - Retrieval System Design
│
├── 6. Tool Calling (Tools)
│   ├── 17-claude-code-best-practices.md - Best Practices for Tool Usage
│   └── 12-factor-agent-architecture.md - Tool Orchestration
│
└── 7. Structured Output
    └── 18-context-engineering-guide.md - Output Format Control
```

### 📊 Evaluation & Quality Assurance

```
Agent Evaluation System
├── Evaluation Methodology
│   └── agent-evaluation-complete-guide.md - Complete Guide to Agent Evaluation
│
└── Evaluation Tools (Evaluation Harness)
    └── 26-agent-evaluation-harness-guide.md - Complete Guide to Harness
```

### 🧩 Agent Harness Engineering

```
Agent Harness Engineering
├── Runtime Environment
│   └── 27-agent-harness-engineering.md - The Seven-Layer Model of Agent Harness
│
├── Core Capabilities
│   ├── L1 Model Layer: provider abstraction
│   ├── L2 Loop Layer: agent loop / interrupt / resume
│   ├── L3 Tool Layer: tools / skills / MCP
│   ├── L4 Memory Layer: JSONL / SQLite / vector
│   ├── L5 Persona Layer: AGENTS.md / policy
│   ├── L6 Channel Layer: CLI / Web / IM
│   └── L7 Self-Driving Layer: heartbeat / cron
│
└── Reliability
    └── idempotency / timeout / retry / cost guard / permission / observability
```

---

## 📖 Learning Path

### 🚀 Quick Start Path (1-2 days)

**Goal**: Understand the core concepts of Context Engineering.

1. **[context-engineering-practices.md](./11-context-engineering-practices.md)** ⭐ **Required Reading**
   - A 600-word quick overview of Context Engineering.
   - Industry practices (Claude Code, Manus, Kiro).
   - Suitable for: Quickly building a global understanding.

2. **[18-context-engineering-guide.md](./18-context-engineering-guide.md)** ⭐ **Required Reading**
   - A complete guide to Context Engineering.
   - Detailed explanation of 6 core components.
   - Suitable for: Systematic learning of theoretical foundations.

3. **[14-context-engineering.md](./14-context-engineering.md)**
   - Pitfalls and fixes for long context.
   - 6 major repair techniques.
   - Suitable for: Solving practical problems.

---

### 🎯 Deep Learning Path (1-2 weeks)

**Goal**: Master the various components of Context Engineering.

#### Step 1: Understand Agent Architecture
- **[12-factor-agent-architecture.md](./12-factor-agent-architecture.md)** ⭐ Core
  - From simple loops to engineered architecture.
  - 12 key factors.
  - Suitable for: Building production-grade Agents.

#### Step 2: Master Agent Harness
- **[27-agent-harness-engineering.md](./27-agent-harness-engineering.md)** ⭐ Core
  - The Seven-Layer Model of Agent Harness.
  - Tools, permissions, state, memory, channels, feedback, and evaluation.
  - Suitable for: Turning a bare model into a functional Agent system.

#### Step 3: Master the Memory System
- **[15-agent-memory.md](./15-agent-memory.md)** ⭐ Core
  - Principles and practical applications of Memory.
  - Short-term/Long-term memory design.
  - Suitable for: Implementing Agents with memory.

#### Step 4: Learn Tool Best Practices
- **[17-claude-code-best-practices.md](./17-claude-code-best-practices.md)** ⭐ Core
  - Engineering practices from Claude Code.
  - Tool design, context injection.
  - Suitable for: Pushing the capability limits of Agents.

#### Step 5: Model Fine-tuning & Data Engineering (Essential for Algorithm Engineers)
- **[16-sft-finetuning.md](./16-sft-finetuning.md)**
  - Complete Guide to SFT (Supervised Fine-Tuning).
  - Function Call fine-tuning.
  - Suitable for: Algorithm engineers optimizing models.
- **[30-llm-data-cleaning-and-synthesis-guide.md](./30-llm-data-cleaning-and-synthesis-guide.md)** ⭐ Core
  - Covers hands-on data cleaning and synthesis across all stages: from pre-training corpora, SFT, RL, Agent environments to Coding Agents.
  - Includes 5 runnable minimal code recipes, a delivery quality checklist, and a summary table of 83 papers.
  - Suitable for: Algorithm and engineering practitioners who want to directly build verifiable data pipelines.
#### Step Six: Summarize Failure Experiences
- **[lessons-learned.md](./23-lessons-learned.md)**
  - Pitfalls and lessons from real projects
  - How to avoid common mistakes
  - Suitable for: Avoiding detours

---

### 💼 Practical Application Path (2-4 weeks)

**Objective**: Apply context engineering to real projects

Choose based on your direction:

**🔬 Algorithm Role Path**:
1. Comprehensive Guide to Context Engineering → Understand the theoretical foundation
2. Agent Memory → Study memory compression algorithms
3. SFT Fine-Tuning → Optimize the model's context handling capability
4. Failure Experiences → Design comparative experiments

**🛠️ Development Role Path**:
1. 12-Factor Agent Architecture → Build the system framework
2. Agent Harness Engineering → Design tools, permissions, states, traces, and evaluations
3. Claude Code Best Practices → Learn engineering methods
4. Context Engineering Repair Techniques → Solve practical problems
5. Agent Memory → Implement persistent storage

**🎯 Full-Stack Path** (Recommended):
- Study all documents in order
- Prepare both algorithm and engineering projects simultaneously
- Double your opportunities!

---

### 📊 Evaluation Skills Path (1 week)

**Objective**: Master the complete toolchain for Agent/LLM evaluation

1. **[agent-evaluation-complete-guide.md](./agent-evaluation-complete-guide.md)** ⭐ **Must-read**
   - Evaluation methodologies, scorer design, handling non-determinism
   - Suitable for: Building evaluation thinking

2. **[26-agent-evaluation-harness-guide.md](./26-agent-evaluation-harness-guide.md)** ⭐ **Must-read**
   - Comparison of mainstream harness tools, architecture design, practical setup
   - Suitable for: Selecting and using evaluation tools

---

## 🎓 Detailed Core Documents

### ⭐ Must-read Documents (5)

#### 1. [context-engineering-practices.md](./11-context-engineering-practices.md)
**Summary in one sentence**: The essence of context engineering practices from mainstream industry products

**Core Content**:
- What is context engineering? Differences from prompt engineering
- 4 methods of LangChain: Offload, Retrieve, Reduce, Isolate
- Engineering practices of Claude Code: Three-layer memory, real-time steering, hierarchical agents
- Optimization techniques of Manus: KV caching, tool masking, file system memory
- Spec-Driven Development: From Vibe Coding to specification-driven

**Suitable Scenarios**:
- ✅ Quickly establish a global understanding (600-word essence)
- ✅ Pre-interview preparation (understand industry practices)
- ✅ Reference for technical sharing and writing

**Study Time**: 10-15 minutes

---

#### 2. [18-context-engineering-guide.md](./18-context-engineering-guide.md)
**Summary in one sentence**: The complete theoretical system of context engineering

**Core Content**:
- 6 core components of context engineering
- Agents, Query Augmentation, Retrieval
- Prompting Techniques, Memory, Tools
- Design principles and implementation methods for each component

**Suitable Scenarios**:
- ✅ Systematically learn the theoretical foundation
- ✅ Design the architecture of an Agent system
- ✅ Prepare for algorithm role interviews

**Study Time**: 1-2 hours

---

#### 3. [14-context-engineering.md](./14-context-engineering.md)
**Summary in one sentence**: 4 failure modes and 6 repair techniques for long contexts

**Core Content**:
- 4 failure modes of context: Poisoning, Interference, Confusion, Conflict
- 6 repair techniques: Simplification, Caching, Summarization, Filtering, Structuring, Layering
- Practical solutions from LangChain
- Case study analysis

**Suitable Scenarios**:
- ✅ Solve high failure rates in Agents
- ✅ Optimize performance in long conversations
- ✅ Reduce costs and latency

**Study Time**: 1 hour

---

#### 4. [12-factor-agent-architecture.md](./12-factor-agent-architecture.md)
**Summary in one sentence**: A complete architecture guide from simple loops to production-level Agents

**Core Content**:
- The essence of Agents: Reasoning + Acting loop
- 12 key factors: Memory, Planning, Tools, Reflection, etc.
- Engineering practices: Error handling, observability, security
- Architecture design patterns

**Suitable Scenarios**:
- ✅ Build production-level Agent systems
- ✅ Prepare for system design interview questions
- ✅ Understand the complete lifecycle of Agents

**Study Time**: 2-3 hours

---

#### 5. [17-claude-code-best-practices.md](./17-claude-code-best-practices.md)
**Summary in one sentence**: Engineering practices and best practices for Claude Code

**Core Content**:
- Core capabilities of Claude Code
- Best practices for tool design
- Context injection mechanism
- Prompt engineering techniques
- Error handling and retries

**Suitable Scenarios**:
- ✅ Learn engineering practices from top products
- ✅ Enhance the upper limit of Agent capabilities
- ✅ Understand the special characteristics of Code Agents

**Study Time**: 2-3 hours

---

### 📖 Advanced Documents (3)

#### 6. [15-agent-memory.md](./15-agent-memory.md)
**Summary in one sentence**: A complete tutorial on Agent Memory

**Core Content**:
- Principles and classification of memory
- Short-term memory vs long-term memory
- Memory system design
- Mainstream memory frameworks (Mem0, Zep)

**Suitable Scenarios**:
- ✅ Implement a memory-enabled conversational Agent
- ✅ Personalize Agent systems
- ✅ Algorithm role: Memory compression optimization

**Study Time**: 1-2 hours

---

#### 7. [16-sft-finetuning.md](./16-sft-finetuning.md)
**Summary in one sentence**: A comprehensive guide to SFT supervised fine-tuning

**Core Content**:
- Principles and process of SFT
- Function Call fine-tuning
- Practical LlaMA-Factory
- Data preparation and evaluation

**Suitable Scenarios**:
- ✅ Essential skills for algorithm roles
- ✅ Optimize the model's context handling capability
- ✅ Customize models for vertical domains

**Study Time**: 2-4 hours

---

#### 8. [lessons-learned.md](./23-lessons-learned.md)
**Summary in one sentence**: Pitfalls and lessons from real projects
**Core Content**:
- Common Failure Modes
- How to Avoid Pitfalls
- Debugging Techniques
- Summary of Best Practices

**Suitable Scenarios**:
- ✅ Quick Pitfall Avoidance
- ✅ Enhancing Engineering Skills
- ✅ Interview Preparation (Discussing Failure Experiences)

**Learning Time**: 30 minutes

---

### 📊 Evaluation Documents (2)

#### 9. [agent-evaluation-complete-guide.md](./agent-evaluation-complete-guide.md)
**One-sentence Summary**: Methodology and thinking framework for Agent evaluation

**Core Content**:
- Evaluation Methodology: Why evaluate, what to evaluate, how to evaluate
- Scorer Design: LLM-as-Judge, rule-based scoring, human scoring
- Handling Non-determinism: How to deal with the randomness of LLM outputs
- Design of Evaluation Metrics System

**Suitable Scenarios**:
- ✅ Establishing evaluation thinking and methodology
- ✅ Designing Agent evaluation schemes
- ✅ Discussing quality assurance in interviews

**Learning Time**: 1-2 hours

---

#### 10. [26-agent-evaluation-harness-guide.md](./26-agent-evaluation-harness-guide.md)
**One-sentence Summary**: Comparison of mainstream evaluation tools and practical setup guide

**Core Content**:
- Comparison of Mainstream Harness Tools (LangSmith, Braintrust, Promptfoo, etc.)
- Architecture Design of Evaluation Frameworks
- Practical Setup: Building an evaluation pipeline from scratch
- Best Practices for Integration with CI/CD

**Suitable Scenarios**:
- ✅ Tool Selection for Evaluation
- ✅ Building an Automated Evaluation System
- ✅ Demonstrating Quality Assurance Skills in Engineering Roles

**Learning Time**: 2-3 hours

---

## 🎯 Learning Recommendations for Different Roles

### 🔬 Algorithm Engineer
**Core Objectives**: Theoretical Depth + Algorithm Innovation

**Must-read Documents**:
1. 18-context-engineering-guide.md - Theoretical Foundation
2. 14-context-engineering.md - Optimization Directions
3. 15-agent-memory.md - Memory Algorithms
4. 16-sft-finetuning.md - Model Fine-tuning
5. 30-llm-data-cleaning-and-synthesis-guide.md - Practical Data Cleaning and Synthesis
6. context-engineering-practices.md - Industry Practices

**Project Directions**:
- Agent Memory Compression Algorithm (Reduce Storage by 60%)
- Agentic RAG Strategy Optimization (Increase Accuracy by 20%)
- Context-aware Reranker Training

---

### 🛠️ Development Engineer
**Core Objectives**: System Design + Engineering Implementation

**Must-read Documents**:
1. 12-factor-agent-architecture.md - Architecture Design
2. 17-claude-code-best-practices.md - Engineering Practices
3. 14-context-engineering.md - Issue Resolution
4. 15-agent-memory.md - Memory Implementation
5. lessons-learned.md - Pitfall Avoidance Guide

**Project Directions**:
- Enterprise-level RAG System (Serving 1000+ Users)
- Multi-Agent Collaboration Platform
- Agent-based Automated RPA System

---

### 🎯 Full-stack Agent Engineer (Recommended)
**Core Objectives**: Dual Focus on Algorithms and Engineering

**Learning Sequence**:
1. context-engineering-practices.md - Rapid Cognitive Establishment
2. 18-context-engineering-guide.md - Theoretical Framework
3. 12-factor-agent-architecture.md - Architecture Design
4. 14-context-engineering.md - Practical Optimization
5. 15-agent-memory.md - Memory System
6. 17-claude-code-best-practices.md - Best Practices
7. 16-sft-finetuning.md - Model Fine-tuning
8. lessons-learned.md - Experience Summary

**Project Strategy**:
- Prepare both algorithm and development versions for the same project
- Highlight both innovative points and business value on your resume
- Double your interview opportunities!

---

## 💡 Learning Suggestions

### ✅ Recommended Practices

1. **Quickly Go Through "context-engineering-practices.md"**
   - Establish a global understanding in 10 minutes
   - Understand what the industry is doing

2. **Deeply Study the Theoretical Framework**
   - 18-context-engineering-guide.md
   - Understand the 6 Core Components

3. **Hands-on Practice**
   - Choose a practical project
   - Learn other documents while working on the project

4. **Summarize and Reflect**
   - Record the pitfalls you've encountered
   - Organize your interview talking points

### ❌ Not Recommended Practices

1. ❌ Do Not Memorize Theories by Rote
   - Theories should be understood in conjunction with practice

2. ❌ Do Not Skip the Basics and Jump Directly to Projects
   - This can easily lead to the trap of being a package user

3. ❌ Do Not Focus on Only One Direction
   - Algorithm roles should also understand engineering
   - Development roles should also understand principles

4. ❌ Do Not Ignore Failure Experiences
   - Remember the pitfalls others have encountered

---

## 🔗 Related Resources

### ⭐ Context Engineering Resource Collection (Must-see!)

**[📖 The Most Comprehensive and High-quality Context Engineering Resource Collection on the Web](./13-context-engineering-resources.md)** 🔥

Covers 18+ Core Resources:
- ✅ **Core Concepts**: Philipp Schmid, Context Engineering 2.0
- ✅ **Practical Methods**: LangChain's Four Strategies, 12-Factor Agents, phodal's Practical Experience
- ✅ **Pitfall Avoidance Guide**: Drew Breunig's Failure Modes, Practical Experience
- ✅ **Enterprise Cases**: Manus, Anthropic, CAMEL-AI
- ✅ **Academic Reviews**: Analysis of 1400+ Papers, Cutting-edge Research
- ✅ **Open-source Tools**: Repositories with 4.1K+ Stars, Complete Code
- ✅ **Learning Path**: Beginner (1-2 weeks) → Intermediate (2-4 weeks) → Expert (1-3 months)

### 📚 Theoretical Learning
- [LangChain Official Documentation](https://python.langchain.com/docs/get_started/introduction)
- [Anthropic Context Engineering Guide](https://docs.anthropic.com/claude/docs/guide-to-anthropics-prompt-engineering-resources)

### 🛠️ Practical Frameworks
- [LangChain](https://github.com/langchain-ai/langchain)
- [LlamaIndex](https://github.com/run-llama/llama_index)
- [AutoGen](https://github.com/microsoft/autogen)
- [CrewAI](https://github.com/joaomdmoura/crewAI)
### 📖 Paper Reading
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
- [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366)
- [Tree of Thoughts: Deliberate Problem Solving with Large Language Models](https://arxiv.org/abs/2305.10601)

---

## 🎯 Summary

**Context engineering is at the core of Agent development**. Understanding context engineering means understanding:
- ✅ Why Claude Code is so effective? (Three-layer memory, real-time steering)
- ✅ Why Manus is so cost-effective? (KV cache optimization, tool masking)
- ✅ Why your Agent always fails? (Context poisoning, interference, chaos)
- ✅ How to build a production-grade Agent? (12-Factor architecture)

**From now on, understand Agent development from the perspective of context engineering!**

---

## 📬 Feedback and Contributions

If you have any questions or suggestions, feel free to:
- Submit an Issue
- Contribute a PR
- Join the learning community for discussions

**Let's make AgentGuide better together!** 🚀

---

<!-- AUTO-GENERATED-CONTENT:START -->
## Complete Content Index

<!-- The table below is auto-generated from metadata. Do not edit manually. -->

| Document | Type | Status | Difficulty | Topic |
|:---|:---|:---|:---|:---|
| [MCP Protocol Explained](./10-mcp-protocol.md) | Tutorial | Published | Advanced | MCP |
| [Context Engineering: Best Practices from the Industry](./11-context-engineering-practices.md) | Tutorial | Published | Advanced | Context Engineering, Project Practice |
| [The 12-Factor Agent Architecture, Finally Explained!](./12-factor-agent-architecture.md) | Tutorial | Published | Advanced | Agent, Context Engineering, Project Practice |
| [🎯 1. Introduction to Core Concepts (Building the Framework)](./13-context-engineering-resources.md) | Tutorial | Published | Advanced | Framework Tools |
| [In-Depth Analysis: The "Context Trap" of LLMs and 6 Repair Techniques](./14-context-engineering.md) | Tutorial | Published | Advanced | Context Engineering, RAG |
| [Agent Memory - From Principles to Practice](./15-agent-memory.md) | Tutorial | Published | Advanced | Agent, Memory |
| [SFT (Supervised Fine-Tuning) Practical Experience Sharing (Adong Playing AI)](./16-sft-finetuning.md) | Tutorial | Published | Advanced | Model Training, Base Models |
| [Claude Code Best Practices Guide](./17-claude-code-best-practices.md) | Tutorial | Published | Advanced | Coding Agent |
| [Complete Guide to Context Engineering: Designing Systems to Control Information Flow to LLMs](./18-context-engineering-guide.md) | Tutorial | Published | Advanced | Context Engineering, Project Practice, Base Models |
| [《Context Engineering: From Prompts to System AI Application Architecture Guide》](./19-context-engineering-tutorial-outline.md) | Tutorial | Published | Advanced | Context Engineering, Project Practice |
| [Parlant: How to Make AI Agents Truly "Reliable"? In-Depth Analysis of Agent Compliance Solutions](./22-parlant-agent-compliance-deep-dive.md) | Tutorial | Published | Advanced | Agent, Security |
| [Six Practical Lessons for Enterprise Transformation with Agent AI](./23-lessons-learned.md) | Tutorial | Published | Advanced | Agent, Project Practice |
| [OpenClaw: The Ultimate Sandbox Guide for Desktop Agents](./24-agent-sandbox-guide.md) | Tutorial | Published | Advanced | Coding Agent, Security, Agent |
| [LLM Post-Training Interview Notes](./25-post-training-complete-guide.md) | Tutorial | Published | Advanced | Model Training, Base Models |
| [Complete Guide to Agent Evaluation Harness —— Make Your Agent Evaluation Less Mysterious 🎯](./26-agent-evaluation-harness-guide.md) | Tutorial | Published | Advanced | Agent, Evaluation, Framework Tools |
| [Agent Harness Engineering: Turning Bare Models into Functional Systems](./27-agent-harness-engineering.md) | Tutorial | Published | Advanced | Agent, Context Engineering, MCP |
| [Multimodal RAG Pipeline](./28-multimodal-rag-pipeline.md) | Tutorial | Published | Advanced | Multimodal, RAG |
| [Vector Database Selection Guide](./29-vector-database-selection.md) | Tutorial | Published | Advanced | RAG, Framework Tools |
| [How to Quickly Get Started with Data Cleaning](./30-llm-data-cleaning-and-synthesis-guide.md) | Tutorial | Published | Advanced | Model Training, Agent, Coding Agent |
| [Complete Guide to AI Agent Evaluation](./agent-evaluation-complete-guide.md) | Tutorial | Published | Advanced | Agent, Evaluation |
<!-- AUTO-GENERATED-CONTENT:END -->