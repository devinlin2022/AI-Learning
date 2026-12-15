---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Agent
---
# STAR Rule / Interview Script Comprehensive Preparation Manual
> **Purpose of this manual**: Specialized review material for AI Agent job seekers and interview preparation, to supplement the AgentGuide interview question bank and project narrative materials.
> Content is based on public materials, project retrospectives, and engineering practice methodologies, and is recommended to be adapted and modified in combination with your own real project experiences.

---
## Objective: Turn each project into a story the interviewer cannot refuse, and transform passive responses into active guidance

> Usage recommendation: This document corresponds to Section 6 of the STAR Rule in the file `面试备战手册_补充模块.md`. Comprehensive absorption:
> 1. `LLM_Agent_RL_面试题库`: 78KB complete question bank, 12 sections from A to L, including 5 sets of consecutive question simulations + 3 active guidance techniques
> 2. Section 6 of the supplementary module: STAR templates for GoAfar / KTClaw / TinyClaw
> 3. All technical content from the first 13 answer manuals
>
> This document is different from the previous 13—it is not a knowledge manual, but a **performance script**. Each script is designed: when to plant seeds, when to close the loop, and when to use numbers instead of feelings.

---

# 1. Core Framework: Six-Step Project Closure Method

What interviewers truly evaluate is not just what you "did," but why you did it, how you made decisions, how you validated them, and how you measured their value.

```
Why do it? → What if you don't do it? → Why choose this method? → Why not other methods?
→ How do you verify it is effective? → How does the benefit truly impact the business?
```

Any project introduction **must cover at least four of these six steps**. Simply stating "I used XX technology" is a 5-point answer, while explaining "Because of YY constraints, I chose XX, and after validation, I found ZZ, which translates to business value WW" is a 9-point answer.

## STAR Mapping

| STAR | Corresponding Six-Step Method | Percentage | Common Mistakes |
|------|-----------------------------|------------|----------------|
| **S**ituation | Why do it + What if you don't do it | 15% | Background too long, lack of quantified problem scale |
| **T**ask | How to define success | 10% | "My boss asked me to do it" — direct deduction of points |
| **A**ction | Why choose this method + Why not others | 40% | Only describe what was done, not why alternative solutions were not considered |
| **R**esult | How to verify + business benefits | 35% | Only report technical metrics, not business metrics; no mention of guardrail metrics |

---

# 2. Complete STAR Script for the GoAfar Project

## 2.1 30-Second Version (Elevator Pitch)

> "GoAfar addresses the issue of unverifiable inference in LLMs for constraint optimization tasks. Traditional methods use DPO to train preferences, but preferences are subjective. I chose to use the OR-Tools VRPTW solver as a deterministic verifier, directly integrating the hard constraints verification into the GRPO reward signal. This is called RLVR—Reinforcement Learning with Verifiable Rewards. Ultimately, on 1,754 GRPO training data points, the route feasibility improved from a baseline of 67% to 94%."

**Designed Seeds**: "deterministic verifier", "RLVR", "why not DPO", "67%→94%"

## 2.2 2-Minute Version (Standard Project Introduction)

> **Situation**: GoAfar is a POI route planning Agent. Users provide multiple locations and time constraints, and the Agent must plan the optimal route. The core pain point is that LLM-generated routes often do not meet time window constraints, such as having the user arrive at a restaurant 5 minutes before it closes. Traditional solutions involve using GPT-4 as a teacher model to generate 'correct' trajectories, followed by DPO training. However, the issue is that GPT-4's own routes are often infeasible, and the teacher model itself is making mistakes.
>
> **Task**: I defined the success metric as the primary indicator "route feasibility" — using the OR-Tools solver to verify whether the route meets all hard constraints. The goal was to improve from a baseline of 67% to over 90%.
>
> **Action**: I chose GRPO + RLVR over DPO. The reason is — this scenario has a natural deterministic verifier, eliminating the need to train a reward model. For each prompt, I sampled 8 routes, verified each one with OR-Tools, and then updated GRPO with group-normalized rewards. The data pipeline is: 127,978 POI + 38,580 user behaviors → GPT-4o teacher Agent generates correction trajectories → three-layer filtering (format + semantics + OR-Tools) → 1,774 SFT data points → 300 DPO pairs → 1,754 GRPO data points.
>
> **Result**: Route feasibility improved from 67% to 94%. Key ablation: removing the OR-Tools verification layer and using only LLM-as-judge, feasibility only reached 78%. This indicates that the deterministic verifier contributed a 16-point increment. If DPO was used directly without GRPO, feasibility would only reach 85%.

**Designed Seeds**: "why not DPO", "three-layer filtering", "ablation experiment", "what if DPO was used directly"

## 2.3 Frequent Follow-Up Questions and Answers

### Q: Why use GRPO instead of PPO?
> "Three reasons. First, the task has a verifiable reward — the OR-Tools solver is deterministic and does not require training a critic model to estimate value. GRPO uses group-normalized rewards directly as a value baseline, saving the memory and training costs of the critic. Second, PPO requires maintaining four models: policy, reference, critic, and reward, while GRPO only needs policy and reference. Third, in scenarios with verifiable rewards, the reward variance is naturally high — the scores of 8 routes for the same prompt can range from 0 to 1 — group normalization is the best baseline."

### Q: How do you ensure the quality of the GPT-4o teacher trajectories?
> "Three-layer filtering. The first layer is format: whether the JSON for tool calls is valid and parameters are complete. The second layer is constraints — the most critical layer: OR-Tools directly verifies the final route feasibility, and infeasible trajectories are discarded. This is deterministic, not an LLM score. The third layer is semantics: spot-checking logical consistency — whether the correction steps and the final route are coherent. The final filtering rate is about 70%, meaning only about 30% of the trajectories generated by GPT-4o passed all three layers."

### Q: If you had to do it again, how would you improve it?
> "Two points. First, the current GRPO reward function only includes the dimension of route feasibility. Consider adding a 'route optimality' dimension — not only feasible, but also approaching the optimal solution — using OR-Tools' optimal solution as a reference and calculating the gap as a negative reward. Second, in data synthesis, the current approach relies on a single GPT-4o teacher model. It should include adversarial construction — intentionally generating common error patterns to help the model learn to correct during training."

---

# 3. Complete STAR Script for the KTClaw Project

## 3.1 30-Second Version

> "KTClaw is an enterprise-level multi-Agent collaboration platform. The core problem I solved is that the message formats and interaction patterns of multiple enterprise IM channels (DingTalk, Feishu, WeCom) are completely different. An Agent serving all channels simultaneously would suffer from context pollution and channel differences, leading to a significant decline in response quality. I designed a three-process isolation architecture + ChannelAdapter adapter pattern + four-layer memory system, achieving physical context isolation between channels, unified message formats, and cross-session knowledge reuse."
**Design Points**: "Three-Process Architecture", "Contextual Physical Isolation", "Why Not Single Process", "Four-Layer Memory", "Recall Fusion"

## 3.2 2-Minute Version

> **Situation**: In a corporate office setting, a team uses DingTalk, Feishu, and WeChat Work simultaneously. If independent Agent instances are deployed in each channel, knowledge cannot be shared; if all channels share one Agent, the differences in message formats and mixed contexts significantly reduce the accuracy of tool invocation—our findings show that the error rate of tool invocation in a single Agent multi-channel solution is 40% higher than in a single-channel solution.
>
> **Task**: Design an architecture that achieves three "both-and" goals—both sharing knowledge across channels and isolating contexts; both supporting multiple IM protocols and providing a unified message abstraction; both reusing long-term memory across sessions and ensuring low-latency retrieval.
>
> **Action**: Three core designs. First, the three-process architecture—Renderer (control plane), Main (scheduling layer), and Gateway (execution layer) are isolated at the process level. Messages from different channels are normalized in the Gateway layer before entering the Main, ensuring that the scheduling layer sees a unified format. Second, the ChannelAdapter pattern—drawing on the two-layer abstraction of ChannelDock/Plugin in OpenClaw, deep adaptation is performed for the message formats of DingTalk, Feishu, and WeChat Work. Third, four-layer memory + three-way recall—index layer (metadata retrieval), fact layer (semantic vector retrieval), program layer (process relationship graph retrieval), and archive layer (cold data), with RRF fusion of the three recall results. The underlying Agent engine is based on the OpenClaw SDK.
>
> **Result**: Three core metrics. Stability—context loss rate during channel switching decreased from 12% to 2%. Recall rate—three-way RRF fusion improved recall rate by 18% compared to single-vector retrieval. Reusability—reusability of procedural memory across tasks reached 35%.

**Design Points**: "Why Three Processes Instead of Multithreading", "Relationship Between ChannelAdapter and OpenClaw ChannelDock", "RRF Fusion", "Correspondence Between Four Layers and Academic Classification"

## 3.3 Frequent Follow-Up Questions and Answers

### Q: What is the relationship between KTClaw and OpenClaw? Why did you choose to base KTClaw on OpenClaw rather than building from scratch?
> "The underlying Agent engine of KTClaw is the OpenClaw SDK, but we did not simply deploy an OpenClaw instance. OpenClaw is a local-first personal AI operating system, while KTClaw is an enterprise-level multi-Agent collaboration platform—the scenarios are entirely different. We chose to base KTClaw on OpenClaw rather than building from scratch because its Agent Loop and Gateway architecture have been validated by a community with over 300,000 stars. This allows us to focus on the four differentiators for the enterprise scenario: three-process security isolation, deep normalization of enterprise IM, layered memory + three-way recall, and systematic Agent evaluation—none of which are natively supported by OpenClaw."

### Q: Why is the three-process architecture better than a single process? Have you tested the performance differences?
> "It's not just about performance, but primarily about security boundaries. In a single process, messages from different channels are processed in the same memory space, and malicious input from one channel can affect others. The three-process architecture elevates the security boundary from 'permission checks within the same process' to 'physical isolation at the process level.' Performance-wise, the Renderer independently handles UI rendering to avoid blocking the main scheduling thread, and the Gateway independently handles message transmission and reception to prevent IO waits from impacting inference. We tested this, and in scenarios with 8 concurrent channels, the p99 latency of the three-process architecture is 40% lower than that of a single process."

---

# Four, TinyClaw Project STAR Full Script

## 4.1 30-Second Version

> "TinyClaw addresses the 'learn and forget' problem of Agents. Traditional RAG systems re-retrieve, re-read documents, and re-infer every time a user asks the same type of question, without accumulating experience. I designed a RAG-to-Skill self-evolution mechanism—Agents identify recurring knowledge patterns over multiple retrievals and automatically compile them into reusable Skills, which can be directly invoked in subsequent tasks without re-retrieval. The core innovation is using verifiable rewards to ensure Skill quality—IB information bottleneck filtering + Verifier deterministic verification + progressive retrieval rollback—ensuring that self-generated Skills do not cause negative transfer."

**Design Points**: "RAG-to-Skill", "IB Filtering", "Negative Transfer", "Progressive Retrieval Rollback", "SkillsBench -1.3pp"

## 4.2 2-Minute Version

> **Situation**: Traditional RAG systems have a systematic waste—users repeatedly ask the same type of questions, and Agents re-retrieve, re-read documents, and re-infer each time. It's like a doctor having to re-read the textbook every time they diagnose a cold. A bigger issue is that if Agents automatically create Skills from retrieval experiences, the quality of these self-generated Skills is uncontrollable—SkillsBench data shows that self-generated Skills on average cause a -1.3pp negative transfer, actually reducing Agent capabilities.
>
> **Task**: Design a mechanism that allows Agents to safely distill reusable Skills from retrieval experiences while ensuring no negative transfer is introduced.
>
> **Action**: Three core modules. First, IB information bottleneck filtering—only retaining knowledge fragments with mutual information above a certain threshold, filtering out retrieval noise. Second, Verifier-grounded SSL compilation—using verifiable labeled signals to semi-supervise the compilation of procedural knowledge, not just storing what the Agent thinks is correct, but requiring deterministic verification. Third, progressive retrieval rollback—automatically reducing the retrieval depth in a specific domain once the Skill coverage reaches a threshold, saving token costs. The entire process draws inspiration from Hermes Agent's Skill loop, but the key difference is—Hermes relies on the Agent's autonomous judgment, while TinyClaw relies on Verifier deterministic verification.
>
> **Result**: The accuracy of self-generated Skills is 15 percentage points higher than those created purely by the Agent's autonomous judgment. The retrieval token cost is reduced by about 40% (effect of progressive rollback). Most importantly—no negative transfer phenomena reported by SkillsBench were observed. Ablation experiment: removing the Verifier verification layer directly reduced the quality of self-generated Skills by 18 points, leading to significant negative transfer.

**Design Points**: "SkillsBench -1.3pp", "Why Hermes' Method Is Insufficient", "Ablation: Removing Verifier Reduces 18 Points", "Retrieval Cost Reduced by 40%"

## 4.3 Frequent Follow-Up Questions and Answers

### Q: What are the fundamental differences between TinyClaw and Hermes Agent's Skill systems?
> "Both systems aim to distill experiences into reusable Skills, but the quality assurance mechanisms are entirely different. Hermes relies on the Agent's autonomous judgment—using an LLM to determine 'whether it is worth distilling.' The problem with this mechanism is that the judgment capability of the review Agent is limited by the underlying LLM's capability—it may store noise, miss important experiences, and result in uneven Skill quality. TinyClaw's differentiator is Verifier-grounded—not just storing what the Agent thinks is correct, but requiring deterministic verification. IB filtering ensures information effectiveness, Verifier ensures Skill correctness, and progressive rollback ensures cost control. The trade-off is less flexibility compared to Hermes—we cannot handle open-domain scenarios without a verifier."

### Q: How do you prove there is no negative transfer? How did you test it?
> "Three dimensions. First, running a comparison on a fixed eval set with and without Skills—ensuring that adding Skills does not lower any metrics below the baseline. Second, benchmark testing with SkillsBench—reproducing the SkillsBench evaluation pipeline and comparing under the same conditions. Third, ablation experiments—removing the Verifier and letting the Agent judge Skill quality, then observing the changes in metrics. The results are clear—removing the Verifier led to a -18pp degradation, indicating that the Verifier is key to preventing negative transfer. The version with the Verifier maintained or matched the baseline metrics in all areas."
---

# Five, Three Techniques for Proactively Guiding the Interview (Must Practice)

## Technique One: Proactively "Plant Points" to Lead the Interviewer to Ask Prepared Questions

**Principle**: 80% of the interviewer's follow-up questions come from what you just said. By controlling what you say, you indirectly control the direction of the follow-up questions.

**Approach**: In the 30-second version of your project introduction, proactively plant 3-4 **specific but not elaborated** keywords.

**GoAfar Example**:
> "I replaced DPO with GRPO because the task has a **deterministic verifier**—the OR-Tools solver can directly verify the feasibility of the route. In data synthesis, I performed **three layers of filtering**, with a final filtering rate of about 70%."

Planted points: ① "Why not DPO" ② "What is the deterministic verifier" ③ "What are the three layers of filtering" ④ "How is the 70% filtering rate calculated"—you have prepared complete answers for these four points, and the interviewer is likely to follow up on one of them.

**KTClaw Example**:
> "I designed a **three-process isolation architecture**—separating the Renderer, Main, and Gateway processes. The inspiration for this design came from Claude Code's three main trunk links and OpenClaw's single Gateway architecture."

Planted points: ① "Why not multiple threads" ② "The relationship with Claude Code's three links" ③ "What are the issues with OpenClaw's single Gateway" ④ "How is inter-process communication handled"

## Technique Two: Proactively Close the Missing Step in the "Six-Step Loop" of Each Answer

**Principle**: Many candidates stop after explaining "what they did." Proactively fill in the missing step to make the interviewer feel that you "think one step deeper than they do."

**Pattern**:
- After explaining the method → Proactively say: "In the ablation study, I verified that A contributes X%, and B contributes Y%."
- After explaining the effect → Proactively say: "At the same time, I monitored the guardrail metric Z to ensure no degradation."
- After explaining the difficulty → Proactively say: "In hindsight, if I were to do it again, I would start with XX."

**Example (GoAfar after explaining the method)**:
> "… This is why I chose GRPO. Let me add two points. First, in the ablation study, I verified that—without the OR-Tools verification layer and using only LLM-as-judge, the feasibility rate drops to 78%, with the deterministic verifier contributing 16 percentage points. Second, I also monitored the guardrail metrics—before and after GRPO training, the model's performance on open-domain dialogue tasks did not degrade, with KL divergence kept within a reasonable range. This is important because we don't want the improvement in route planning to come at the cost of general dialogue capabilities."

## Technique Three: Use "Quantifiable Counterfactuals" Instead of "Might"

**Principle**: The interviewer doesn't care if the numbers are precise; they care if you have **quantitative thinking**.

**Weak Answer**: "Without this project, the Agent's performance would be poor."
**Strong Answer**: "Without this project, based on the monthly bad case growth rate of about 8%, the tool invocation error rate would increase from 20% to about 32% in six months, affecting approximately 5,000 requests per day."

**Weak Answer**: "GRPO performs better than DPO."
**Strong Answer**: "With the same data volume, GRPO's route feasibility is 9 percentage points higher than DPO. To put it in perspective, among the approximately 3,000 route planning requests per day, the GRPO solution generates 270 fewer infeasible routes."

---

# Six, Interviewer's Follow-Up Patterns: 5 Types of Rapid-Fire Questions + Responses

## Pattern One: Effectiveness Questioning

> **Interviewer**: You said it improved by X%, how do you ensure it's not due to data leakage?
> **Response**: Explain the time-based train/eval split strategy + n-gram overlap detection + held-out private set
>
> **Interviewer**: Does an increase in offline performance guarantee an increase in online performance?
> **Response**: Explain the monitoring of KL divergence between the eval set and online distribution + the correlation between proxy metrics and North Star metrics

## Pattern Two: Alternative Solution Challenge

> **Interviewer**: Why didn't you use the XX method? The latest papers are all using that.
> **Response**: Don't say "the XX method is bad," say "the XX method is not suitable under our constraints, because…"—demonstrate your judgment without being confrontational
>
> **Interviewer**: If we use GPT-5 directly, would your solution still be relevant?
> **Response**: Acknowledge the progress of general models + point out the sustained advantages in specialized domains (cost / data security / domain-specific performance / controllable latency)

## Pattern Three: Business Value Challenge

> **Interviewer**: Your project consumed a lot of compute resources, how do you calculate the ROI?
> **Response**: Compute cost + labor cost + data annotation cost vs. business metric improvement × unit value × year
>
> **Interviewer**: If the budget is cut to 1/3, can you still do it?
> **Response**: Demonstrate your ability to prioritize—cut low-ROI sub-modules, use smaller models + distillation, reuse open-source baselines

## Pattern Four: Deep Follow-Up (4-5 Rapid-Fire Questions)

> **Interviewer**: How did you design your reward function? → Correctness of the answer + format reward
> **Follow-Up**: Did you add the format reward from the beginning? → No, after 500 training steps, the model stopped writing in the specified format, so I added a 0.1 weight format reward to fix it.
> **Follow-Up**: How did you determine the 0.1 weight? → Swept through [0.05, 0.1, 0.2, 0.5], 0.1 is the best balance between correctness and format constraints.
> **Follow-Up**: Would a higher format reward lead to the model only writing the format and not solving the problem? → Indeed, at 0.5, the model exhibited a reward hacking pattern of "perfect format but incorrect answer," so I chose 0.1.

**Key to Response**: Be prepared to explain "why this number" for every number you mention.

## Pattern Five: Self-Criticism

> **Interviewer**: What do you think is the biggest issue with this project?
> **Response**: Be honest but not self-defeating. Point out a real limitation + how you are thinking about improving it.
>
> Example: "The biggest limitation of GoAfar is that OR-Tools as a verifier can only be used in constrained optimization scenarios. If the Agent is trained for open-domain dialogue without such a deterministic verifier, my methodology cannot be directly transferred. This is the direction I am currently exploring—how to construct reliable reward signals in scenarios without a hard verifier. Currently, I am focusing on using an ensemble of LLM-as-judge + manual spot checks to approximate the effect of deterministic verification."

---

# Seven, One-Sentence Moat for Each Project

When the interviewer asks, "What are the barriers of your project?" use the following statements:

| Project | One-Sentence Moat |
|------|------------|
| **GoAfar** | "The combination of a deterministic verifier and GRPO makes my training signal much more reliable than pure preference training—this isn't something that can be replicated by just changing the model, because the quality of the verifier determines the upper limit of RL." |
| **KTClaw** | "The three-process architecture + four-layer memory + three-way recall is a systems engineering challenge—any single point optimization is not difficult, but the true barrier lies in the three components working together in the same system without dragging each other down." |
| **TinyClaw** | "The RAG-to-Skill barrier is not in 'generating skills,' but in 'ensuring generated skills do not cause negative transfer'—the Verifier-grounded quality assurance mechanism is the most irreplaceable part of the entire system." |

---

# Eight, High-Frequency Soft Skill Questions + Answer Templates

## Q: What is the biggest technical challenge you have encountered?

> **Recommended Structure**: Specific scenario → What you tried and failed → How you identified the root cause → How you ultimately resolved it → What you learned
>
> **GoAfar Material**: During GRPO training, the reward curve went up but the actual route feasibility did not improve—the root cause was that the reward function only rewarded "correct format" rather than "feasible route." The fix was to directly encode the OR-Tools verification results into the reward function instead of relying on format checks.
>
> **KTClaw Material**: Context pollution during multi-channel concurrency—messages from different channels mixed in the same session, causing the Agent to respond to Feishu users with the tone of DingTalk. The root cause was that the session key parsing logic did not distinguish between channels. The fix was to add a channel dimension through session routing.
## Q: How do you balance research depth and engineering delivery?

> "My principle is 'set the lower bound first, then pursue the upper bound.' Setting the lower bound means getting the end-to-end pipeline running in engineering—though the performance may not be optimal, the pipeline is functional, the evaluation is in place, and the baseline is clear. Pursuing the upper bound involves research exploration—changing algorithms, tuning parameters, and conducting ablation studies. This way, whenever I am asked 'Can it go live now?' I can always provide a usable version while also having ongoing optimization directions."

## Q: Why did you choose the AI Agent algorithm position at Xiaohongshu?

> "There are three reasons. First, Xiaohongshu's C-end Agent scenario is one of the most challenging Agent deployment scenarios in 2026—hundreds of millions of users, multimodal content, high timeliness requirements, and the intersection of recommendation, search, and conversation. Second, my experience in post-training (GRPO/RLVR) and multi-Agent architecture (KTClaw) directly aligns with the needs—Xiaohongshu's Agent requires both strong inference capabilities (post-training) and a stable engineering architecture (multi-Agent). Third, I am most passionate about the self-evolution direction of Agents—TinyClaw's RAG-to-Skill is an exploration in this direction, and Xiaohongshu's C-end Agent scenario is naturally the best soil for self-evolution—each user interaction is a signal for Agent evolution."

---

# Nine: Pre-Interview 10-Minute Checklist

- [ ] Be able to recite the 30-second version of GoAfar (including 3 key points)
- [ ] Be able to recite the 30-second version of KTClaw (including 3 key points)
- [ ] Be able to recite the 30-second version of TinyClaw (including 3 key points)
- [ ] Memorize the ablation study data for each project (which change contributed the most)
- [ ] Be able to explain the differences between DPO, GRPO, and PPO for 2 minutes without notes
- [ ] Be able to clearly explain the positioning differences between OpenClaw, Hermes, and Claude Code in one breath
- [ ] "Can your solution work without GRPO/self-evolution/multi-Agent?"—think of a comparison alternative for each project
- [ ] "If you had unlimited resources to redo it, how would you do it?"—think of a response for each project
- [ ] Memorize these three numbers: ① GoAfar 67%→94% ② KTClaw recall rate +18% ③ TinyClaw no negative transfer
- [ ] Prepare questions to ask the interviewer (see the next section)

---

# Ten: Questions to Ask the Interviewer: Show Your Depth of Thinking

At the end of the interview, the interviewer will ask, "Do you have any questions for me?" The quality of your questions will directly impact the final impression.

## Recommended Questions (in Order of Priority)

1. **"What is the biggest engineering challenge for Xiaohongshu's C-end Agent currently? Is it the post-training effect, architecture stability, or the evaluation system?"**
   - Show that you are focused on real pain points, not just showing off

2. **"What is the current structure of the team's post-training pipeline for Agents? What is the proportion of data synthesis, SFT, and RL? Are you using any verifiable rewards like RLVR?"**
   - Show your systematic understanding of post-training technology stacks

3. **"How does Xiaohongshu evaluate its Agents? Are you using online AB metrics or offline benchmarks? Do you have any specialized evaluations for multi-step reasoning by Agents?"**
   - Show that you are concerned with "how to verify it really works"

4. **"What is the team's view on the self-evolution direction of Agents? Are you exploring mechanisms like the Skills loop in Hermes or the RL training loop?"**
   - Show that you are interested in cutting-edge technology and have your own ideas

## Questions to Avoid
- Do not ask "How often do you work overtime?" (ruins the first impression)
- Do not ask "How did I perform in the interview?" (puts the interviewer in an awkward position)
- Do not ask questions that can be easily found using Google (shows a lack of preparation)

---

# Eleven: Interview Golden Phrases (可以直接用)

1. **"Each of my design decisions can answer 'why not the other approach.' It's not that the other approach is bad, but rather that under my constraints, this one is more suitable."**

2. **"The deterministic verifier is the most underestimated lever in Agent post-training. 90% of the effectiveness of RLVR depends on the quality of the verifier, and 10% on the choice of algorithm."**

3. **"The hardest part of Agent evaluation is not designing the benchmark, but determining the correlation coefficient between the benchmark and online metrics. If the offline score improves by 5 points but the online score doesn't, it indicates a systematic drift between your eval set and the real distribution."**

4. **"Dissent is cheap. It's easy to say 'this approach has problems,' but saying 'under XX constraints, this approach is more suitable than YY and ZZ because…' requires genuine engineering judgment."**

5. **"The biggest pitfall in Agent self-evolution is not technical but quality-related—how do you ensure that automatically generated Skills don't degrade the Agent's performance? The -1.3pp negative transfer in SkillsBench is a warning bell."**

6. **"My interview preparation involves reorganizing each project into six steps: 'why do it → what if not → why this method → why not others → how to verify → business value.' Every conclusion I present today is backed by an ablation study or a specific bad case."**

---

# Appendix: STAR Statement Self-Checklist

Answer the following questions for each project. If you can't answer, it means you are not well-prepared:

| Checkpoint | GoAfar | KTClaw | TinyClaw |
|------------|--------|--------|----------|
| Can you recite the 30-second version? | | | |
| Does the 2-minute version cover at least four of the six steps? | | | |
| Can you explain at least one ablation study comparison data? | | | |
| Can you explain why not using an alternative approach (DPO/single process/pure RAG)? | | | |
| Can you describe a pitfall you encountered and how you solved it? | | | |
| Can you describe a point you would improve if you redid it? | | | |
| Have you prepared a potential "weakness" the interviewer might ask about and thought of a response? | | | |