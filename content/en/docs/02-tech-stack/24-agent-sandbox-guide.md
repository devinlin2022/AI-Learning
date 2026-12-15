---
type: Tutorial
status: Published
level: Advanced
topic:
  - Coding Agent
  - Security
  - Agent
---
# OpenClaw Has Thoroughly Ignited the Sandbox, a Must-Read for Desktop Agent Implementation

> Recently, while working on a desktop Agent project, several signals made me reassess the architecture design.

---

## Introduction

In January 2026, a project called OpenClaw gained 180,000 GitHub stars in just two weeks. The author is Austrian developer Peter Steinberger, who used voice to chat with a local AI and submitted 6,600 code commits in one month.

In the same month, Moonshot released Kimi K2.5, which supports running 100 sub-Agents simultaneously.

Manus, E2B, LangChain, Alibaba OpenSandbox... a wave of sandbox technologies collectively erupted in 2025.

These events may seem unrelated, but they all point to the same question: **How do you ensure that an AI with access to your system won't mess everything up?**

This article aims to do three things:
1. Why 2025-2026 is the "Year of the Sandbox"
2. What sandbox solutions are available in the industry and what are their pitfalls
3. How to choose the right solution if you are also implementing a local Agent

The focus will be on practical experience with pitfalls, with technical details as a secondary consideration. If I make any mistakes, please feel free to correct me.

---

## OpenClaw: A Paradigm Shift for Local AI Agents

Let's start with the most popular one.

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213000153416.png)

### 180,000 Stars in Two Weeks

Peter's OpenClaw was released in January 2026, and it has three core features:

- Fully local operation, no data upload
- Voice chat with AI, AI controls your computer
- 6,600 code commits in one month (Peter's own development data)

In an interview, Peter said something that stuck with me:

> "In the cloud, AI can do some things. On your computer, AI can do anything."

This is not a technical issue, but a matter of power.

### Cloud vs. Local

Here's a comparison to clarify:

**Limitations of Cloud Agents:**
- Cannot read local files (unless you upload them first)
- Cannot control things on your computer (Tesla, lamps, bed temperature)
- All conversations are stored on someone else's server
- Limited by cloud APIs

**Liberation of Local Agents:**
- Directly read audio files from the hard drive
- Control Tesla, lamps, smart home devices
- Reply to emails, organize files
- All data is just a bunch of Markdown files on your hard drive

Peter put it bluntly: "If the end user has access, I can access this data."

In an era where data is power, **local-first equals digital sovereignty**.

### But There's a Problem

The lesson from OpenClaw is not just "local is great," but that **local AI Agents need sandboxes**.

The difference lies in:
- Cloud sandboxes solve the problem of "not crashing someone else's server"
- Local sandboxes solve the problem of "not crashing my own computer"

When you give an Agent full system access, an out-of-control Agent can revert your development environment to its initial state overnight. **Sandboxes have become a safety infrastructure for local AI Agents**.

---

## Why 2025-2026 is the "Year of the Sandbox"

### 1. Manus's Sandbox Mechanism Re-enters Community Focus
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213000543532.png)

[Manus](https://manus.im/) created a completely isolated sandbox based on VM-level isolation, with a full Ubuntu file system.

Three core features:
- Each task session is completely independent (Zero Trust)
- Persistent storage, 24/7 execution
- Network and file system isolation to prevent escape

To be honest, this solution strikes a balance between security and cost. If your Agent needs to execute untrusted code, VM-level isolation is an unavoidable challenge.

### 2. Alibaba Open-Sources OpenSandbox

In 2025, Alibaba open-sourced [OpenSandbox](https://github.com/alibaba/OpenSandbox), positioned as a "general sandbox platform for AI applications".
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213000619537.png)

Four features worth noting:
- Unified protocol, standardized sandbox interface
- Multi-language SDK, lowering integration barriers
- Docker + K8s support
- Documentation in Chinese, fast issue responses

When domestic teams are selecting a solution, OpenSandbox's local support is a significant advantage.

### 3. LangChain Releases Deep Agents Sandbox Integration

In November 2025, the [LangChain official blog](https://www.blog.langchain.com/execute-code-with-sandboxes-for-deepagents/) announced full support for sandbox execution in Deep Agents:
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213000646644.png)

> "Sandboxes create isolation between the agent's execution environment and your host system"

Key features:
- Remote code and command execution
- File creation, dependency installation
- No interaction with the local machine

LangChain's move can be seen as providing a standard answer: how an Agent framework should integrate with sandboxes.

### 4. Desktop Agent Boom

In 2025, a flurry of desktop Agents were released:
- Anthropic Cowork: Desktop automation for general users
- MiniMax, JieYue XingChen, Qoder: Domestic vendors entering the market
- JieYue AI Desktop Companion: Released in September 2025, earlier than Cowork

**The core issue is this**: When an AI has the authority to delete files and modify the system, **security becomes the top priority**. An out-of-control Agent can revert your development environment to its initial state overnight.

---

## Kimi K2.5: How to Isolate 100 Agents

[Moonshot](https://www.moonshot.cn/) released Kimi K2.5 in January 2026, introducing multi-Agent cluster capabilities.
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213000847834.png)

### Core Features

1. Dynamically generate sub-Agents, up to 100 simultaneously
2. Serial + parallel execution, flexible task orchestration
3. Real-time generation, not pre-set Agents, but dynamically created based on tasks
4. Automatic problem decomposition, breaking down complex tasks and assigning them
### Sandbox Mechanism (Speculation)

The official documentation has not yet fully disclosed the technical details, but from the architecture, we can infer:

- Task-level isolation: each sub-agent executes in an independent environment
- Resource limitation: to prevent a single agent from consuming too many resources
- State management: synchronization and communication of states between multiple agents

Running 100 agents simultaneously, isolation and resource scheduling are the core challenges.

---

## Comparison of Industry Sandbox Solutions

This section is where I encountered the most pitfalls, providing a reference framework for everyone.

### 1. E2B / (Manus's Underlying Layer)
**GitHub**: https://github.com/e2b-dev/E2B
- **Positioning**: A microVM platform based on Firecracker
- **Advantages**: Fast cold start, strong near-VM-level isolation
- **Disadvantages**: The complexity and cost of managing microVMs are higher than pure containers
- **Applicability**: Production environments that need to balance isolation and startup latency
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213000943969.png)

**My Experience**: E2B's cold start is indeed well done, but the management cost of microVMs cannot be ignored. If your QPS is not high, the cost per instance will be 2-3 times higher than container solutions.

---

### 2. Anthropic — sandbox-runtime

- **GitHub**: [https://github.com/anthropics/anthropic-quickstarts/tree/main/sandbox-runtime](https://github.com/anthropic-experimental/sandbox-runtime)
- **Positioning**: OS-native isolation (using bubblewrap on Linux, sandbox-exec on macOS)
- **Advantages**: Extremely low local execution latency, open-source, easy to integrate
- **Disadvantages**: Isolation strength is not as high as microVMs, default network permissions are too permissive
- **Applicability**: Local development, low-latency scenarios
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213001301876.png)

**My Experience**: The local development experience is top-notch, but in production environments, you must add egress rules yourself.

---

### 3. LangChain — Sandboxes for Deep Agents

- **Official Documentation**: https://docs.langchain.com/oss/python/deepagents/sandboxes
- **Positioning**: Provides a remote sandbox execution environment for Deep Agents
- **Features**: Supports multiple sandbox backends (Docker, E2B, custom)
- **Applicability**: Scenarios requiring flexible switching of sandbox backends
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213001353375.png)

```python
from langchain_deepagents import SandboxedAgent

agent = SandboxedAgent(
    sandbox_type="e2b",
    setup_script="pip install numpy pandas"
)

result = agent.run("Analyze this CSV file")
```

---

### 4. Alibaba — OpenSandbox

- **GitHub**: https://github.com/alibaba/OpenSandbox
- **Positioning**: A general AI sandbox platform focusing on the secure execution of LLMs and AI agents
- **Features**: Multi-language SDK, Docker and K8s support, unified protocol
- **Applicability**: Internal enterprise deployment, production environment sandbox scheduling, multi-tenant isolation

---

### 5. Kubernetes SIG — Agent Sandbox
![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213001447081.png)

- **GitHub**: https://github.com/kubernetes-sigs/agent-sandbox
- **Positioning**: A native K8s sandbox management solution
- **Advantages**: Supports Warm Pool preheating, multiple isolation backends (gVisor, Kata)
- **Disadvantages**: High operations and resource costs
- **Applicability**: Large-scale, multi-tenant enterprise scenarios

**My Experience**: If your team already has mature K8s operations capabilities, this solution is the most stable. Otherwise, the operations cost will make you question your life.

---

### 6. Byte AIO Sandbox / All-in-One

- **GitHub**: https://github.com/agent-infra/sandbox
- **Positioning**: An integrated sandbox that includes a browser, VSCode Server, VNC, and terminal
- **Advantages**: Quick to get started, complete demonstration/PoC and development experience
- **Disadvantages**: Isolation is only at the container level, and a VM layer is needed for production scenarios
- **Applicability**: Demonstrations, local development

![](https://github.com/agent-infra/sandbox/raw/main/website/docs/public/images/aio-index.png)
**My Experience**: A great tool for making demos, but don't deploy it directly in production. Container isolation is not strong enough for production environments.

---

### 7. Bolt / StackBlitz (WebContainer)

- **GitHub**: https://github.com/stackblitz/webcontainer-core
- **Positioning**: Runs in the browser, a Node.js development environment
- **Advantages**: Almost zero latency, no operations required, excellent interactive development experience
- **Disadvantages**: Limited by the browser runtime
- **Applicability**: Education, interactive demos

---

### 8. SmolAgents (Hugging Face)
**GitHub**: https://github.com/huggingface/smolagents
- **Positioning**: A lightweight agents library, including various code executors
- **Executors**: LocalPythonExecutor, BlaxelExecutor, E2BExecutor, DockerExecutor, ModalExecutor, WasmExecutor
- **Applicability**: Research, prototyping, and controlled internal use

---

## Selection Decision Tree

Based on my practical experience, here is a decision framework:

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260213000004728.png)
```
What is your scenario?

├─ Local Development / Low Latency Priority
│  └─ Anthropic sandbox-runtime / WebContainers
│     (Latency <100ms, moderate isolation strength)
│
├─ Small to Medium Production Environment (QPS < 100)
│  ├─ Strong Isolation Required → E2B / Docker + Network Isolation
│  └─ Rapid Iteration → LangChain Sandboxes + OpenSandbox
│
└─ Large Scale / Multi-tenant / Enterprise (QPS > 100)
   └─ Kubernetes Agent Sandbox + Kata / gVisor
```

---

## Several Key Conclusions

### 1. Sandboxes are Not "Optional"

Before 2026, sandboxes are a nice-to-have. After 2025, sandboxes are essential infrastructure.

As Agents move from demos to production, security escape incidents will increase. Agents without sandboxes are like ticking time bombs running without protection.

### 2. Isolation Level Should Be Chosen Based on the Scenario

Not all scenarios require microVMs:

- Local Development: bubblewrap/sandbox-exec is sufficient, with the lowest latency
- Internal Tools: Docker + Network Isolation, cost-controlled
- External Services: microVMs (E2B/Kata/Firecracker), hard isolation is necessary

### 3. Standardized Protocols are a Trend

OpenSandbox and LangChain are both promoting standardized interfaces. This means:

- You don't need to rewrite Agent code when switching sandbox backends
- The community will have more tools and best practices
- However, it's not yet at the "fully compatible" stage, and migration costs still exist

### 4. Multiple Agents Require Stronger Isolation

When 100 Agents are running simultaneously:

- Resource scheduling becomes the core issue (who gets the CPU/memory?)
- State synchronization must not become a bottleneck (how do Agents communicate?)
- Fault isolation must be well-managed (one Agent failing should not affect others)

---

## My Practical Recommendations

### Start Small, Iterate Gradually

Don't jump straight into K8s + Kata + distributed scheduling. My suggestions:

1. **PoC Phase**: Use Anthropic sandbox-runtime or Docker to validate core functionalities
2. **Small-scale Testing**: Integrate with E2B or OpenSandbox to handle real traffic
3. **Production Environment**: Choose Solution A/B/C based on QPS and isolation requirements

### Don't Forget Cost Control

Sandboxes are resource-intensive:

- **E2B**: $0.10/hour (microVM)
- **OpenSandbox**: Self-hosted, costs depend on the K8s cluster size
- **Docker**: Almost free, but weak isolation

If your Agent's QPS is 100, using E2B would cost about $7,200 per month. Using Docker might only cost $500.

### Monitoring and Auditing Must Keep Up

Sandboxes are not a silver bullet. You need:

- **Egress Control**: Which networks can the Agent access?
- **Command Auditing**: What commands did the Agent execute?
- **Resource Limiting**: What are the CPU/memory/disk limits?

Without these, sandboxes merely delay risks rather than eliminate them.

---

## Reference Resources

- [Detailed Explanation of Manus Sandbox](https://manus.im/blog/manus-sandbox)
- [LangChain Sandboxes Official Documentation](https://docs.langchain.com/oss/python/deepagents/sandboxes)
- [OpenSandbox GitHub](https://github.com/alibaba/OpenSandbox)
- [E2B Official Website](https://e2b.dev/)
- [Kubernetes Agent Sandbox](https://github.com/kubernetes-sigs/agent-sandbox)

---

## Final Thoughts

Sandbox technology is evolving rapidly, and today's optimal solution may be outdated tomorrow. However, the core principle remains unchanged—**choose the appropriate isolation level based on the scenario, rather than blindly pursuing the strongest isolation**.

If you have specific questions during the selection process, feel free to reach out for discussion.