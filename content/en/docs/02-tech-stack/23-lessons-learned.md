---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Agent
  - Hands-on Projects
---
# Agent AI: Six Practical Lessons for Enterprise Transformation

> **Key Insight**: One year into the Agentic AI revolution, one lesson is crystal clear: doing it well requires hard work.

## Table of Contents

- [Introduction](#introduction)
- [Lesson 1: Focus on Workflows, Not the Agent Itself](#lesson-1-focus-on-workflows-not-the-agent-itself)
- [Lesson 2: Agents Are Not Always the Best Answer](#lesson-2-agents-are-not-always-the-best-answer)
- [Lesson 3: Invest in Evaluation Systems to Build User Trust](#lesson-3-invest-in-evaluation-systems-to-build-user-trust)
- [Lesson 4: Make Every Step Traceable and Verifiable](#lesson-4-make-every-step-traceable-and-verifiable)
- [Lesson 5: The Best Use Cases Are Reusable Cases](#lesson-5-the-best-use-cases-are-reusable-cases)
- [Lesson 6: Humans Are Still Crucial](#lesson-6-humans-are-still-crucial)
- [Conclusion](#conclusion)

---

## Introduction

The promise of Agentic enterprise transformation is unparalleled productivity gains. While some companies have achieved early success in these initiatives, many more have found it challenging to see value from their investments. In some cases, they have even backtracked—re-hiring people where Agents have failed.

These setbacks are a natural part of the evolution of any new technology, and we have seen this pattern with other innovations. To understand the early lessons, we recently delved into over 50 Agentic AI construction projects led by McKinsey, as well as dozens of other projects in the market. We have distilled the analysis results into **six key lessons** to help leaders successfully extract value from Agentic AI.

### What is Agentic AI?

**Agentic AI** refers to AI systems that can make autonomous decisions, maintain state, adaptively use tools, and modify their methods based on results. It is not just a simple Q&A system but an intelligent agent capable of reasoning and acting across multiple interactions.

---

## Lesson 1: Focus on Workflows, Not the Agent Itself

### Core Issue

Realizing business value through Agentic AI **requires changing workflows**. However, organizations often focus too much on the Agent or Agentic tools themselves. This inevitably leads to Agents that look impressive but do not actually improve the overall workflow, resulting in disappointing value.

### Correct Approach

**Focus on fundamentally reimagining the entire workflow**—the steps involving people, processes, and technology—this is more likely to yield positive outcomes. Understanding how the Agent can assist in each step is the path to value.

Humans will remain at the core of getting work done, but now with different Agents, tools, and automation to support them. This collaboration can be achieved through learning loops and feedback mechanisms, creating a self-reinforcing system. The more frequently Agents are used, the smarter and more aligned they become.

### Practical Case: Alternative Dispute Resolution Service Provider

An alternative dispute resolution service provider aimed to modernize its contract review workflow. The legal reasoning in this domain is constantly evolving, including new case law, jurisdictional nuances, and policy interpretations, making it challenging to codify expertise.

**Solution:**
- The team designed an Agentic system that could learn within the workflow
- Each user edit in the document editor was recorded and categorized
- This provided engineers and data scientists with a rich feedback stream
- They could use this feedback to teach the Agent, adjust prompt logic, and enrich the knowledge base
- Over time, the Agent was able to codify new expertise

### Key Points

When redesigning workflows, especially complex multi-step workflows, deploying the right technology at the right points is crucial.

For example, insurance companies typically have large investigation workflows spanning multiple steps (such as claims processing and underwriting), each requiring different types of activities and cognitive tasks. Companies can redesign these types of workflows by thoughtfully deploying a combination of the following technologies:

- **Rule-based systems**
- **Analytical AI**
- **Generative AI**
- **Agents**

All of these are supported by a common orchestration framework, such as open-source frameworks like AutoGen, CrewAI, and LangGraph.

In these cases, **Agents act as orchestrators and integrators**, accessing tools and integrating the outputs of other systems into their context. They serve as the glue that unifies the workflow, enabling it to achieve a true closed loop with minimal intervention.

---

## Lesson 2: Agents Are Not Always the Best Answer

### Core Issue

AI Agents can do a lot, but they should not be used for everything. Leaders often fail to carefully examine the work that needs to be done and whether an Agent is the best choice for executing it.

### Correct Approach

**Evaluate the role of Agents as you would a high-performing team member**. The key questions are: "What work needs to be done? What are the relative strengths of each potential team member (or Agent) in collectively achieving these goals?"

Business problems can often be solved with simpler automation methods, such as:
- **Rules-based automation**
- **Predictive analytics**
- **Large language model prompting** (LLM prompting)

These methods may be more reliable than out-of-the-box Agents.

### Decision Framework

Before committing to an Agentic solution, business leaders should assess the requirements of the task:

1. **How standardized should the process be?**
2. **How much variation does the process need to handle?**
3. **Which parts of the work are best suited for Agents?**

#### Low Variation, High Standardization Workflows

**Characteristics:**
- Strictly managed
- Follows predictable logic
- Example: Investor onboarding, regulatory disclosures

**Recommended Solution:**
Agents based on non-deterministic LLMs may add more complexity and uncertainty than value.

#### High Variation, Low Standardization Workflows

**Characteristics:**
- Requires information aggregation
- Requires verification checks
- Requires compliance analysis

**Recommended Solution:**
Agents can significantly benefit.

**Practical Case:**
A financial services company deployed Agents to extract complex financial information, reducing the amount of manual verification required and simplifying the workflow. These tasks require information aggregation, verification checks, and compliance analysis—tasks that Agents can perform effectively.

### Key Points

**Avoid the binary "Agent/non-Agent" mindset.**

It is important to remember:
- Some Agents can excel at specific tasks
- Other Agents can help people perform better
- In many cases, different technologies may be more appropriate

The key is to figure out:
1. Which tool or Agent is best suited for the task
2. How people can most effectively collaborate with them
3. How to combine Agents and staff to achieve maximum output

**The secret to value lies in how people, Agents, and tools work together.**

---

## Lesson 3: Invest in Evaluation Systems to Build User Trust

### Core Issue

One of the most common pitfalls when deploying AI Agents is that Agentic systems look impressive in demonstrations but frustrate the actual users responsible for the work.

Users often complain about "**AI garbage**" or low-quality output. Users quickly lose trust in Agents, leading to low adoption rates. Any efficiency gains achieved through automation may be offset by a loss of trust or a decline in quality.

### Correct Approach

**Invest in Agent development as you would in employee development.**

As one business leader told us: "**Onboarding Agents is more like hiring a new employee than deploying software.**"

Agents should:
- Be given clear job descriptions
- Undergo onboarding training
- Receive continuous feedback to become more effective and improve regularly
### Developing Effective Evaluation Systems (Evals)

Developing effective Agents is a challenging task that requires leveraging individual expertise to create **evaluations (Evaluations/Evals)** and compile best practices for given tasks with sufficient granularity.

**Role of Evaluations:**
- Serve as a training manual for Agents
- Test the performance of Agents
- Ensure Agents perform as expected

These practices may exist in:
- Standard operating procedures
- Tacit knowledge in people's minds

When compiling practices, **focus on the factors that distinguish top performers from others**.

**Example - Sales Representatives:**
- How they drive the conversation
- How they handle objections
- How they match the customer's style

### Types of Evaluations (Eval Types)

#### 1. Rule-Based Evaluations
- **Role**: Check format, required fields, length limits, etc.
- **Example**: Ensure the output contains all required sections

#### 2. Model-Based Evaluations
- **Role**: Use LLMs to evaluate output quality, relevance, and consistency
- **Example**: Score the accuracy or coherence of responses

#### 3. Human Evaluations
- **Role**: Expert review of complex or nuanced outputs
- **Example**: Legal document review, creative content evaluation

### Continuous Improvement

**Experts should continuously participate in testing the performance of Agents**; this is not a "set it and forget it" domain.

This commitment to evaluation requires, for example, experts to actually write down or annotate the expected (and perhaps unexpected) outputs for given inputs, which can sometimes reach into the thousands for more complex Agents.

In this way, the team can assess how much the Agent is correct or incorrect and make necessary corrections.

### Real-World Case: Global Bank

A global bank adopted this approach when transforming its customer due diligence and credit risk analysis processes.

**Approach:**
- Whenever the Agent's recommendations on compliance with intake guidelines differed from human judgment
- The team identified logical gaps
- Refined decision criteria
- Re-ran tests

**Specific Case:**
The initial analysis by the Agent was too general. The team provided this feedback, then developed and deployed additional Agents to ensure the depth of analysis provided useful insights at the right granularity level.

**Method:** This was achieved by repeatedly asking the Agent "why" at multiple steps.

**Result:**
This approach ensured the Agent performed well, making people more likely to accept its outputs.

---

## Lesson 4: Make Every Step Traceable and Verifiable

### Core Issue

When using only a few AI Agents, reviewing their work and identifying errors can be relatively simple. However, as companies roll out hundreds or even thousands of Agents, the task becomes challenging.

**Compounding the issue**: Many companies only track the results. Therefore, when errors occur—which they always will as companies scale their Agents—it is difficult to accurately pinpoint what went wrong.

### Correct Approach

**Agent performance should be verified at each step of the workflow.**

Building monitoring and evaluation into the workflow enables teams to:
- Identify errors early
- Refine logic
- Continuously improve performance, even after Agents are deployed

### Real-World Case: Document Review Workflow

The product team of an alternative dispute resolution service provider observed a sudden drop in accuracy when the system encountered a new set of cases.

**Key Success Factors:**
Because they built an Agentic workflow using **observability tools** to track every step of the process, the team quickly identified the issue.

**Root Cause:**
Certain user groups submitted data of lower quality, leading to incorrect interpretations and poor downstream recommendations.

**Solution:**
With this insight, the team:
1. Improved data collection practices
2. Provided document format guidelines to upstream stakeholders
3. Adjusted the system's parsing logic

**Result:**
Agent performance quickly rebounded.

### Key Points

**Observability is the foundation of scalable Agentic systems.**

It must be possible to:
- Track each decision point
- Record each intermediate output
- Quickly identify the root cause when issues arise

---

## Lesson 5: The Best Use Cases Are Reusable Cases

### Core Issue

In the rush to advance Agentic AI, companies often create a unique Agent for each identified task. This can lead to significant redundancy and waste, as **the same Agent can often perform different tasks that share many of the same operations** (such as ingestion, extraction, search, and analysis).

### Correct Approach

Deciding how much to invest in building **reusable Agents** (versus Agents that perform a specific task) is similar to a classic IT architecture problem:

**Balance:**
- Companies need to build quickly
- But they cannot lock in choices that limit future capabilities

**How to Achieve Balance:**
This often requires a significant amount of judgment and analysis.

### Implementation Strategies

#### 1. Identify Repeated Tasks

**Good Starting Point:**
Identify tasks that recur frequently.

#### 2. Develop Reusable Components

Companies can develop Agents and Agent components that can be easily reused across different workflows and make them easily accessible to developers.

**Include:**
- **Centralized Verification Service Set**
  - LLM observability
  - Pre-approved prompts
- **Asset Library**
  - Application patterns
  - Reusable code
  - Training materials

These resources should be **easy to locate and use**.

#### 3. Integrate into a Single Platform

**Key Point:**
It is crucial to integrate these capabilities into a single platform.

**Effect:**
Based on our experience, this helps to almost eliminate the **30-50% of unnecessary work** typically required.

### Analogy: Classic IT Architecture Problem

This is similar to the "**Don't Repeat Yourself (DRY)**" principle in software engineering:

**Traditional Method:**
- Write new code for each task
- Leads to a maintenance nightmare
- Increases error rates

**Modern Method:**
- Create reusable functions and libraries
- Reduce code duplication
- Improve consistency and maintainability

---

## Lesson 6: Humans Remain Essential

### Core Issue

As AI Agents continue to proliferate, questions about the role humans will play have caused a lot of anxiety:
- On one hand, there are concerns about job security
- On the other hand, there are high expectations for productivity gains

This has led to widely differing views on the role of humans in many current jobs.

### Correct Understanding

**To be clear:**
- Agents will be able to perform a lot of work
- But even as the types of work done by Agents and humans change over time, **humans will remain an important part of the workforce equation**

### Ongoing Role of Humans

People will need to:
1. **Supervise model accuracy**
2. **Ensure compliance**
3. **Exercise judgment**
4. **Handle edge cases**

Additionally, as we have discussed, Agents do not always provide the best answers, so personnel who can use other tools (such as machine learning models) will be necessary.

### Changes in Workforce Size

**Reality:**
However, the number of people working in specific workflows may change, and it is often fewer once workflows are transformed using Agents.

**Management Requirements:**
Business leaders will critically need to manage these transitions as they would any change program and thoughtfully allocate the work required to train and evaluate Agents.

### Designing Human-Agent Collaboration

**Another Important Lesson:**
Companies should **thoughtfully redesign work** so that humans and Agents can collaborate effectively.

**Risk:**
Without this attention, even the most advanced Agentic programs face:
- Silent failures
- Compounding errors
- User rejection
### Practical Case: Alternative Dispute Resolution Service Provider

The alternative dispute resolution service provider mentioned earlier wants to use an Agent for legal analysis workflows.

**Design Process:**
During the workflow design, the team spent time identifying where, when, and how to integrate human input.

#### Scenario 1: Organizing Core Claims and Amounts
- **Agent Capabilities**: Can organize core claims and amounts with high accuracy
- **Human Role**: Given the central importance of claims to the entire case, lawyers must carefully review and approve them

#### Scenario 2: Recommending Work Plan Methods
- **Agent Capabilities**: Can recommend work plan methods for cases
- **Human Role**: Given the importance of decisions, people not only review but also adjust the recommendations

#### Scenario 3: Highlighting Edge Cases
- **Agent Capabilities**: Programmed to highlight edge cases and anomalies
- **Human Role**: Helps lawyers form a more comprehensive perspective

#### Final Responsibility
**At the end of the process, someone still needs to sign the documents**, endorsing legal decisions with their personal license and certification.

### Optimizing User Experience

**A key part of human-agent collaboration design:**
Developing a simple visual user interface to enable easy interaction with the Agent.

**Practical Case: Property and Casualty Insurance Company**

A property and casualty insurance company developed interactive visual elements:
- **Bounding Boxes**
- **Highlights**
- **Automated Scrolling**

**Function:**
Helps reviewers quickly validate AI-generated summaries.

**User Experience:**
For example, when people click on an insight, the application scrolls directly to the correct page and highlights the corresponding text.

**Results:**
- Saves time
- Reduces second-guessing
- Builds confidence in the system
- User acceptance rate approaches **95%**

---

## Summary

The world of AI Agents is rapidly evolving, so we can expect to learn more lessons. However, unless companies approach their Agentic programs with a **learning mindset** (and implement it in practice), they may repeat mistakes and slow down progress.

### Review of the Six Core Lessons

1. **Focus on Workflows, Not the Agent Itself**
   - Redesign the entire workflow
   - The Agent is the orchestrator and integrator

2. **The Agent Is Not Always the Best Answer**
   - Evaluate the standardization and variability of tasks
   - Choose the right tool (rules, analytics, LLM, or Agent)

3. **Invest in Evaluation Systems to Build User Trust**
   - Onboard the Agent like a new employee
   - Create comprehensive evaluations (Evals)
   - Continuously improve and test

4. **Make Every Step Traceable and Verifiable**
   - Build observability tools
   - Verify performance at each step
   - Quickly identify and fix issues

5. **The Best Use Case Is a Reusable Case**
   - Identify repetitive tasks
   - Develop reusable Agent components
   - Integrate into a unified platform

6. **Humans Remain Crucial**
   - Human roles will evolve but not disappear
   - Thoughtfully design human-agent collaboration
   - Optimize user experience to build trust

### Final Words

Successful Agentic AI transformation is not about the technology itself, but about:
- **How to change workflows**
- **How to design human-agent collaboration**
- **How to build trust and continuous improvement**

Only by adopting a learning-centered and user-centered approach can businesses truly derive value from Agentic AI.

---

## Reference Resources

- McKinsey: Agentic AI Deployment Safety and Security Handbook
- McKinsey: Agent Organizations: Outlining the Next Paradigm in the AI Era
- Open-source frameworks: AutoGen, CrewAI, LangGraph
- Agentic AI Evaluation Best Practices

---

**Author's Note**: As a large model algorithm engineer, understanding these practical lessons is crucial for the successful deployment and scaling of Agentic systems. Technical capabilities are only part of the success; the real challenge lies in system design, workflow restructuring, and optimizing human-agent collaboration.