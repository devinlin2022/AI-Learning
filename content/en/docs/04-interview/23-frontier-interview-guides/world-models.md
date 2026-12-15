---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Embodied AI
---
# World Model Interview Guide

> Generating realistic videos does not automatically mean having a world model that can be used for decision-making. The key points in the interview are: what the state represents, how action consequences are predicted, how errors affect planning, and how to perform closed-loop validation.

---

## 📌 Objectives of This Section

- Provide an operational and falsifiable definition of a world model.
- Connect POMDP, representation, dynamics, reward/termination, planning, and policy learning.
- Distinguish between video generation, model-based reinforcement learning, embodied world models, and agent environment models.
- Discuss multi-step errors, uncertainty, out-of-distribution (OOD) scenarios, Sim-to-Real gaps, and closed-loop evaluation.

## 💡 Core Concepts

In partially observable environments, a world model typically constructs a latent state from history and predicts the consequences of actions:

```text
z_t = Encoder(o_≤t, a_<t)
z_(t+1) ~ Dynamics(z_t, a_t)
o_hat, r_hat, done_hat = Decoder(z_(t+1))
```

The value of a world model lies not in how well it "reconstructs" the input, but in whether it retains enough information for the target task, allowing the policy to make predictions, search, plan, or generate data, and achieve better results in the real environment.

### Defining Boundaries

| System | Is it necessarily a world model? | Key Criteria |
|:---|:---:|:---|
| Video generation model | No | Whether it receives actions, maintains state, and supports decision-making |
| Environment simulator | Possible | Fidelity, interactivity, and task-relevant state |
| Dynamics model | Core component | Whether it predicts state transitions under action conditions |
| User simulator | Can be | Whether it is used for interactive policy evaluation or optimization |
| LLM tool result predictor | Can be | Whether it models the tool/Web/code environment and is used for planning |
| Digital twin | Often includes | Whether it synchronizes with the real system and supports counterfactual decision-making |

The best representation is not the one that most easily reconstructs the input, but one that is sufficient for task decision-making, insensitive to irrelevant factors, and can express uncertainty.

### 2. Planning Methods

- **MPC / CEM / MPPI**: Sample action sequences in the model, re-plan after executing the first step.
- **Tree search / MCTS**: Explicitly expand candidate futures, control search using value and priors.
- **Imagined rollout**: Generate trajectories in the latent space to train the actor/critic.
- **Policy distillation**: Distill the behavior of an expensive planner into a fast policy.

Re-planning in MPC can mitigate model errors but increases online computation; long imagined rollouts are cost-effective but can amplify model biases. The planning horizon should match the model's effective prediction range.

### 3. Multi-step Errors and Uncertainty

Good one-step prediction metrics do not necessarily mean good long-term planning. Errors accumulate over autoregressive rollouts, and policies may actively seek out model flaws. Common remedies:

- Multi-step training, overshooting, or closed-loop rollout training.
- Model ensembles, distributional predictions, and calibration.
- OOD detection and "don't know" mechanisms.
- Uncertainty penalties, conservative planning, and short horizon MPC.
- Periodically return to the real environment to correct biases.
- Verify high-reward trajectories in the model in the real environment.

### 4. Evaluation Must Include Closed-loop

| Evaluation | What it can show | What it cannot show alone |
|:---|:---|:---|
| Reconstruction / perception quality | Whether the representation retains observations | Whether it can predict action consequences |
| One-step prediction error | Local dynamics quality | Long-term stability and control performance |
| Multi-step rollout | Error accumulation and consistency | Whether the policy will exploit model flaws |
| Downstream control return | Decision value | Whether the model is physically realistic |
| Counterfactual / intervention tests | Action causal consistency | Open-world generalization |
| Real closed-loop success rate | Final practicality | Specific errors from which module |

## 🎯 How to Test in Interviews

### High-frequency Must-answers

1. **What is a world model? How is it distinguished from a video generation model?**
   - Answer axis: action-conditioned state transitions, persistent state, task value, and closed-loop decision-making.

2. **Why are world models often learned in latent space?**
   - Answer axis: compressing irrelevant details, reducing rollout costs, and retaining task-relevant information.

3. **What sub-models are included in a world model?**
   - Answer axis: representation/state estimation, dynamics, observation, reward, termination, and uncertainty.

4. **What are the main trade-offs between model-based RL and model-free RL?**
   - Answer axis: sample efficiency and planning ability vs. model bias and computational complexity.

5. **Why can planning still fail even if one-step predictions are accurate?**
   - Answer axis: distributional shift, error accumulation, task information loss, and policy exploitation of model flaws.

6. **How do you choose the rollout horizon?**
   - Answer axis: effective prediction range, re-planning frequency, computational budget, and uncertainty.

7. **How does a world model express multiple possible futures?**
   - Answer axis: stochastic latent, distributional predictions, ensembles, and generative dynamics.

8. **What is the Sim-to-Real gap?**
   - Answer axis: differences in visuals, dynamics, sensors, latency, control interfaces, and behavior distributions.

### Deep Dive and Design Questions

9. How do you determine if a latent state is "sufficient" for control?
10. What is the boundary between a world model and a value model? Why do methods like MuZero not aim for pixel reconstruction?
11. If a policy finds a high-reward trajectory in the model but fails in the real environment, how do you diagnose this?
12. Why are high-frequency events like robot contact and collisions difficult to model?
13. How do you build an environment model for a Web/GUI agent? How are states and actions defined?
14. What is the biggest source of bias when using a world model to replace a real agentic RL environment?
15. How do you use uncertainty to decide whether to "continue imagining" or "return to the real environment"?
16. In a continuously changing open world, how does the model update without forgetting?
17. What additional modeling is needed for multi-agent world models?
18. Design an ablation experiment to demonstrate the practical decision-making benefits of a world model.

## 🧪 Project Design Template

> Build a lightweight world model for a browser agent to predict the page state after a click and use it for candidate action filtering.

Minimal experiment:

1. Define the page state, observable elements, actions, and termination conditions.
2. Collect real interaction trajectories, split by website or time.
3. Compare the model-free baseline, one-step prediction filtering, and multi-step planning.
4. Evaluate state prediction, task success, the number of real environment calls, and cost simultaneously.
5. Test page changes, pop-ups, login states, and irreversible actions separately.
6. Show a trajectory where a model prediction error leads to planning failure and add an uncertainty gate.
## ✅ Pre-Interview Self-Check

- [ ] My definition includes actions, state transitions, and downstream decision values.
- [ ] I can explain the difference between task-sufficient representation and pixel reconstruction.
- [ ] I know how model errors can be amplified by the planner.
- [ ] I have prepared closed-loop control / task metrics, not just first-order prediction loss.
- [ ] I can draw the data flow between the model, planner, policy, and real environment.
- [ ] I have a case of OOD, Sim-to-Real, or model exploitation failure.

## 📚 Further Reading

- [Embodied AI and VLA Learning Path](../../05-roadmaps/embodied-ai-vla-learning-guide.md)
- [2026 AI Research Directions](../../06-research-frontiers/01-ai-research-directions-expanded.md)
- [Agentic RL Interview Guide](./agentic-rl.md)
- [Model Evaluation Question Bank](../13-model-evaluation.md)