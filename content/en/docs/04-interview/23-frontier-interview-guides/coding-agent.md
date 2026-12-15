---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Coding Agent
  - Agent
---
# Coding Agent Interview Guide

> The challenge for Coding Agents is not just "generating code," but reliably completing tasks of locating, modifying, verifying, and delivering in unfamiliar repositories, with each step being recoverable and auditable.

---

## 📌 Objectives of This Section

- Distinguish between code completion, code Q&A, single-file editing, and repository-level tasks.
- Be able to draw the context, tools, environment, and verification loop of a Coding Agent.
- Explain why passing tests does not equal task correctness, and a large patch does not equal strong capability.
- Be able to discuss benchmarks, Agentic RL, safety, cost, and online feedback.

## 💡 Core Concepts

### Task Spectrum

```text
Code Completion
  → Code Explanation / Repository Q&A
  → Single-point Fix / Test Generation / Review
  → Cross-file Repository-level Issue
  → Terminal / DevOps / Environment Operations
  → Multi-repository, Long-term Software Engineering Tasks
```

The further to the right a task is, the more it relies on environment, state management, tool design, permission control, and long-term recovery; the proportion of single-round code capability of the model decreases.

### Minimal Execution Loop

```text
Understand Task → Build Repository Map → Locate Candidate Code → Formulate Modification Plan
            → Incremental Editing → Static Check / Testing → Failure Attribution
            → Continue Modifying or Rollback → Summarize Evidence and Deliver
```

Tools must at least include: directory / symbol search, precise file reading, patch editing, command execution, testing, diff / git status, and task completion. Tool outputs need pagination, truncation, and error types; it's not acceptable to stuff hundreds of thousands of lines of logs back into the context.

## 🔍 In-Depth Understanding

### 1. Context Engineering

The context for repository-level tasks should not be "dumping the entire repository into the model." Common layers:

- Fixed Layer: Task, system constraints, tool schema, repository rules.
- Map Layer: Directory structure, module responsibilities, dependencies, and key symbols.
- Working Set: File snippets, call chains, and tests required for the current hypothesis.
- State Layer: Plan, completed steps, failed attempts, and unresolved issues.
- Evidence Layer: Command results, diffs, test summaries, and static check summaries.

When compressing, retain decision-making, failure reasons, file locations, and uncompleted constraints; summarizing in natural language alone can easily lose precise symbols and error information.

### 2. Editing and Verification

| Stage | Key Design | Common Failures |
|:---|:---|:---|
| Locating | Search, symbol graph, test association, call chain | Finding similar code that is not on the execution path |
| Planning | Clearly define the scope of changes, risks, and verification methods | Writing code first and guessing requirements later |
| Editing | Minimal patch, maintain style, avoid unrelated changes | Overwriting too much, overriding user modifications |
| Verification | Relevant tests → Extended tests → Static checks | Only running a single happy path |
| Delivery | Diff review, results, and residual risks | Claiming completion without evidence |

Tests are not perfect verifiers: hidden requirements may not be covered, and tests themselves may be incorrect. A combination of static analysis, type checking, existing tests, new regression tests, diff audits, and task-specific invariants should be used.

### 3. Environment and Safety

- Each task uses a resettable container or isolated workspace.
- Network, keys, file writes, and commands are classified by risk.
- Confirmation is required for irreversible actions such as deletion, release, payment, and external messaging.
- Commands must have timeouts, output limits, and resource quotas.
- Record the base commit, dependencies, environment variable whitelist, and model / Harness versions.

### 4. Evaluation

In addition to pass rate, consider:

- Accuracy of task localization and cost before the first effective edit.
- Test pass rate, hidden test pass rate, and regression rate.
- Patch size, rate of unrelated file modifications, and code maintainability.
- Average / P95 steps, tokens, wall clock time, and tool failure rate.
- Security violations, number of user corrections, and rate of manual takeovers.

Public benchmarks can be used for comparability, but real online tasks are more chaotic: requirements are ambiguous, environments drift, permissions are limited, feedback is delayed, and repositories have uncommitted changes. During interviews, actively explain this external validity gap.

## 🎯 How to Test in Interviews

### High-Frequency Must-Answer Questions

1. **What is the fundamental difference between Coding Agents and code completion?**
   - Answer Axis: Multi-step environment interaction, repository state, tool execution, verification, and side effects.

2. **How can an Agent quickly understand an unfamiliar repository?**
   - Answer Axis: Repository rules, directory map, symbol / call graph, test mapping, and on-demand reading.

3. **Why can't the entire repository be put into the context at once?**
   - Answer Axis: Cost, attention dilution, update distortion, precise retrieval, and state management.

4. **How do you design a code editing tool?**
   - Answer Axis: Structured patches, context validation, conflict detection, minimal changes, and reversibility.

5. **Can the task be considered complete if all tests pass?**
   - Answer Axis: Test coverage, hidden constraints, overfitting tests, static checks, and diff audits.

6. **How do you handle long command outputs?**
   - Answer Axis: Timeouts, pagination, truncation, error summaries, artifact saving, and on-demand reading.

7. **What are the most common reward hacking issues for Coding Agents?**
   - Answer Axis: Modifying tests, bypassing assertions, hardcoding answers, deleting failed paths, and faking completion.

8. **How can you prevent Agents from overwriting uncommitted user changes?**
   - Answer Axis: Initial state checks, diff isolation, worktree ownership, conflict detection, and minimal patches.

### Deep Dive and Design Questions

9. Design a context retrieval and caching system for a million-line monorepo.
10. If the Agent fails three consecutive attempts, should it retry, change strategy, rollback, or seek help?
11. How do you determine whether the "location is wrong" or the "implementation is wrong"?
12. In multi-Agent coding, how do the planner, implementer, and reviewer share state while avoiding context pollution?
13. How do you construct leakage-free training tasks from GitHub issues and commits?
14. When hidden tests are incomplete, how do you design a more robust verifier?
15. Frontend visual tasks cannot be verified solely with unit tests; how do you build a closed loop?
16. How can signals from real users accepting or rejecting patches be used for continuous improvement?
17. How do you compare a strong model + simple Harness versus a weak model + strong Harness?
18. How can tasks be resumed across sessions without bringing back outdated assumptions?

## 💻 System Design Template

```mermaid
flowchart LR
    U[Issue / User Task] --> O[Orchestrator]
    O --> C[Context Builder]
    C --> R[Repo Index / Search]
    O --> T[Tool Gateway]
    T --> S[Isolated Sandbox]
    S --> V[Test / Lint / Typecheck]
    V --> O
    O --> M[Task State / Trace]
    O --> G{Completion Gate}
    G -- Pass --> D[Diff + Evidence + Risks]
    G -- Fail --> O
```

During interviews, add four exception flows: tool timeout, test failure, context overflow, and user workspace conflicts.

## ✅ Project Evidence and Self-Check

- [ ] I can provide 20 to 50 real tasks, not just demonstrate a single happy path.
- [ ] The environment can automatically create and reliably reset from a fixed commit.
- [ ] Each read, write, command, and test by the Agent is traced.
- [ ] I report task success, regression, security, cost, and tail latency.
- [ ] I retain failed patches and have performed error classification.
- [ ] I can show the contrast between minimal patches and "overhauling everything."
- [ ] I clearly specify which actions are automated and which require confirmation.
## 📚 Further Reading

- [Claude Code Source Code Analysis Handbook](../18-agent-interview-playbooks/claude-code-source-playbook.md)
- [Agent Harness Manual](../18-agent-interview-playbooks/agent-harness-playbook.md)
- [Agent Harness Engineering](../../02-tech-stack/27-agent-harness-engineering.md)