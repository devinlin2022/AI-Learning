---
type: Roadmap
status: Published
level: General
topic:
  - Interview & Job Search
  - Embodied AI
  - Multimodal
---
# Embodied Intelligence and VLA Comprehensive Learning Guide

> Based on filtered real job responsibilities, hard requirements, and bonus points. Generated time: 2026-07-10T12:43:12+08:00.

## 1. How to Use This Guide

This is not a glossary of terms, but a practical roadmap aimed at job competencies. Each stage includes five components:

1. **Learning Objectives**: Skills you should have after completion.
2. **Essential Content**: Knowledge that repeatedly appears in job responsibilities and requirements.
3. **Practical Tasks**: Training, evaluation, or deployment work that must be completed manually.
4. **Deliverables**: Products that can be added to your code repository or portfolio.
5. **Acceptance Criteria**: Standards to judge whether you have truly mastered the material, not just read it.

It is recommended to always maintain an experimental repository, which should at least include: environment configuration, data description, training scripts, evaluation scripts, experiment records, failure cases, and reproduction steps. Each stage should build upon the same repository, rather than being discarded after completion.

## 2. VLA Job Competency Overview

VLA and embodied intelligence positions can be broken down into eight layers of competency:

| Level | Core Questions | Final Competencies to Prove |
|---|---|---|
| Engineering Foundation | Can you write and debug training code stably? | Python, PyTorch, Linux, Git, Experiment Management |
| Model Foundation | Do you understand why a model works or fails? | Deep Learning, Transformer, Diffusion, Optimization Methods |
| Multimodal Foundation | How do you integrate vision, language, video, and state? | VLM, Alignment, Tokenization, Cross-modal Fusion |
| Action Modeling | How do you generate actions from observations and instructions? | Action Head, ACT, Diffusion Policy, Autoregressive Policies |
| Robot Learning | How do you make policies learn from data and interactions? | BC, IL, RL, Offline RL, Policy Learning |
| World Models and Decision Making | How do you predict, plan, and handle long-term tasks? | World Model, Model-Based RL, Planning, MPC |
| Data and Closed Loop | How do you continuously improve the success rate of real tasks? | Collection, Cleaning, Balancing, Evaluation, Bad Cases, Retraining |
| System and Deployment | How do you ensure stable model operation in simulation and real systems? | ROS2, Sim2Real, Inference Optimization, Distributed Training, Deployment |

Do not isolate these eight layers when learning. A qualified project should at least connect: data input → model training → offline evaluation → simulation closed loop → failure analysis; more comprehensive projects should also include real machine or controlled hardware verification.

## 3. Overall Learning Path

| Stage | Recommended Pace | Core Deliverables |
|---|---:|---|
| 0. Engineering Environment and Experiment Standards | 1–2 weeks | Reproducible PyTorch Training Template |
| 1. Deep Learning and Transformer | 4–6 weeks | Image/Sequence Model Training and Ablation Experiments |
| 2. LLM, VLM, and Multimodal Alignment | 4–6 weeks | Multimodal Fine-tuning and Evaluation Project |
| 3. Robotics Fundamentals and Simulation | 4–6 weeks | ROS2 + Simulation Environment Closed-loop Task |
| 4. Imitation Learning and Policy Models | 4–6 weeks | ACT or Diffusion Policy Reproduction |
| 5. Full VLA Training Pipeline | 6–8 weeks | Integrated Project for Data, Training, Evaluation, and Deployment |
| 6. World Model, RL, and Long-term Decision Making | 4–8 weeks | Experiments on Prediction, Planning, or Policy Improvement |
| 7. Sim2Real, Real Machine, and Data Closed Loop | Ongoing | Closed-loop Evaluation and Bad Case Retraining |
| 8. Distributed Training and Inference Optimization | 3–5 weeks | Throughput, Memory, and Latency Optimization Report |
| 9. Paper Reproduction and Portfolio | Ongoing | Reproducible Experiments, Technical Reports, and Demonstrations |

The pace can be compressed or extended, but the order should not be completely reversed. The difficulty in VLA often lies not in "calling a pre-existing model," but in data quality, action representation, evaluation protocols, closed-loop stability, and real system constraints.

## 4. Stage 0: Engineering Environment and Experiment Standards

### Learning Objectives

- Be able to independently configure Linux, Python, CUDA, and PyTorch environments.
- Be able to write training programs that can be resumed, recorded, and compared.
- Be able to diagnose issues related to data, gradients, memory, speed, and numerical stability.
- Be able to design reliable data and interface layers for training platforms, inference services, and robot terminals.

### Essential Content

- Python, NumPy, PyTorch, Git, Shell, Basic Docker.
- Dataset/DataLoader, automatic differentiation, optimizers, learning rate scheduling, mixed precision.
- Configuration management, random seeds, checkpointing, logging, metrics, and experiment version management.
- Unit testing, data validation, gradient checking, profiling, and anomaly sample localization.
- Interface contracts, versioning, timeouts, retries, idempotence, authentication, and observability of RESTful API/RPC.
- Data models, indexing, caching, and large-scale multimodal metadata queries of MySQL/PostgreSQL, MongoDB/Redis.
- Docker/Kubernetes, microservice boundaries, task scheduling, health checks, and fault recovery.

### Practical Tasks

1. Complete an image classification or sequence prediction task using PyTorch.
2. Support configuration files, mixed precision, checkpointing, training logs, and independent evaluation.
3. Deliberately create issues such as empty data, out-of-bound labels, gradient explosion, and insufficient memory, and document the diagnosis process.
4. Implement a model inference RESTful API using FastAPI, and simulate robot terminal calls using RPC; add timeouts, retries, idempotence keys, and link logs.
5. Design relational tables and Redis/MongoDB query layers for trajectory metadata, experiment records, and task states, and compare the latency before and after indexing and caching.

### Deliverables

- A clean training template repository.
- A detailed experiment reproducibility guide.
- A failure diagnosis manual.
- API contracts, database schema, load testing, and fault injection reports.

### Acceptance Criteria

- Be able to complete training and evaluation on a different machine following the documentation.
- The same random seed should produce explainable result variations.
- Be able to explain the specific reasons for slow training, high memory usage, or abnormal loss.
- Be able to prove that the interface does not produce duplicate actions under repeated requests, timeouts, and service restarts, and explain the selection of data tables, document libraries, and caches.

### Job Technical Extensions: Programming, Training Frameworks, and Development Environments

- **Learning Positioning:** Mastery Level: Be able to independently write, debug, test, and reproduce training code.
- **Minimum Practice:** Implement the same training task in single-card, mixed precision, checkpointing, and containerized versions, and document the speed, memory usage, and reproducibility error.
- **Achievement Standard:** Be able to build maintainable training and evaluation projects from data reading onwards without relying on pre-existing Notebooks.
- **Original Technologies to Cover in This Stage:**
- `c++`, `CUDA`, `Docker`, `FastAPI`, `git`, `Java`, `JAX`, `Kubernetes`, `linux`
- `MongoDB`, `MySQL`, `PostgreSQL`, `python`, `pytorch`, `Redis`, `RESTful API`, `RPC`, `TensorFlow`
- `code`, `engineering`, `microservices`, `frameworks`, `programming`

## 5. Stage 1: Deep Learning, Transformer, and Generative Modeling

### Learning Objectives

- Understand the common modeling foundations for vision, language, and action sequences.
- Be able to read and modify code for Transformers, Diffusion models, and common vision encoders.
- Be able to explain model design choices through ablation experiments.
### Essential Learning Content

- Linear algebra, probability, optimization, cross-entropy, contrastive learning, and sequence modeling.
- CNN, ViT, Attention, Transformer, positional encoding, and normalization.
- Autoregressive modeling, VAE/VQ-VAE, Diffusion, Flow Matching.
- Unified modeling approaches for AR + Generation such as Transfusion, Show-o, Janus-Pro, Cosmos, RynnVLA.
- Graph learning, graph signal processing, and cross-domain transfer learning; understanding their applicability boundaries in topology, relational modeling, and domain generalization.
- Training stability, data distribution shift, overfitting, generalization, and metric design.

### Practical Tasks

1. Implement a small Transformer from scratch and use it for sequence prediction.
2. Train a visual encoder or ViT, comparing different augmentation and pre-training methods.
3. Complete a small-scale Diffusion or Flow Matching generation task.
4. Design at least one ablation variable for each experiment and explain the results.
5. Select a unified generation architecture, compare autoregressive token vs. continuous generation objectives; then use a small graph task to verify generalization differences before and after cross-domain transfer.

### Deliverables

- Transformer and generative model implementations.
- Ablation experiment tables and conclusions.
- Visualizations of model failure cases.
- Notes on unified generation and graph transfer experiments, clearly stating when they are worthwhile for VLA.

### Acceptance Criteria

- Able to explain the relationship between Attention, Token, positional encoding, and Action Chunk.
- Able to distinguish the main trade-offs between autoregressive action generation, Diffusion Policy, and Flow Matching.
- When facing training instability, able to propose a verifiable troubleshooting sequence.
- Able to state the hypothesized benefits that unified generation architectures, graph learning, or cross-domain transfer bring to VLA, and validate them with baselines rather than merely listing model names.

### Role Technical Expansion: Deep Learning, Foundation Models, and Generative Modeling

- **Learning Level:** Mastery: Understand core structures, loss functions, training stability, and major architectural trade-offs.
- **Minimum Practice:** Implement a small Transformer and generative model, complete controlled comparisons of autoregressive, Diffusion, and Flow Matching.
- **Passing Standard:** Able to explain model performance from the three perspectives of data distribution, architecture, and optimization, not just calling APIs.
- **Original Technologies to Cover in This Stage:**
- `AR + Generation`, `BERT`, `Cosmos`, `diffusion`, `DINO`, `DINOv2`, `DiT`, `Flow Matching`, `Gemini`
- `GPT`, `HuggingFace`, `Janus-Pro`, `Llama`, `loss`, `Mamba`, `MoE`, `RWKV`, `RynnVLA`
- `SAM`, `Show-o`, `Sora`, `transformer`, `Transformers`, `Transfusion`, `ViT`, `VQ-GAN`, `VQ-VAE`
- `Optimization`, `Graph Signal Processing`, `Graph Learning`, `Mathematics`, `Machine Learning`, `Probability`, `Model`, `Deep Learning`, `Neural Networks`
- `Linear Algebra`, `Cross-Domain Transfer Learning`

## Six、Stage 2: LLM, VLM, and Multimodal Alignment

### Learning Objectives

- Understand how language, image, video, and state information are integrated into a unified model.
- Able to complete VLM data processing, fine-tuning, evaluation, and failure analysis.
- Able to explain how VLM serves as the vision-language foundation for VLA.

### Essential Learning Content

- LLM/VLM fundamentals, Tokenizer, visual encoder, projection layer, and cross-modal alignment.
- CLIP-style contrastive learning, visual instruction fine-tuning, image/video-language modeling.
- SFT, LoRA/QLoRA, PEFT, data mixture ratios, and multimodal batch construction.
- Hallucination, spatiotemporal understanding, visual grounding, open-vocabulary recognition, and evaluation design.

### Practical Tasks

1. Select an open-source VLM and complete SFT or LoRA fine-tuning on domain-specific data.
2. Build a data pipeline containing images, instructions, and answers.
3. Establish an evaluation set combining automatic metrics and manual error type classification.
4. Analyze cases of visual omission, language misunderstanding, temporal errors, and faulty reasoning.

### Deliverables

- Reproducible VLM fine-tuning scripts.
- Data format and quality rule documentation.
- Evaluation report and bad case classification.

### Acceptance Criteria

- Able to explain the respective roles of the visual encoder, language model, and projection module.
- Able to explain why changes in data mixture ratios affect generalization.
- Able to translate failure cases into improvements for data or training strategies.

### Role Technical Expansion: LLM, VLM, and Multimodal Alignment

- **Learning Level:** Mastery: Able to complete multimodal data processing, fine-tuning, alignment, and evaluation.
- **Minimum Practice:** Fine-tune a VLM, establish an image/video, instruction, and answer data pipeline, and classify hallucinations, grounding, and temporal errors.
- **Passing Standard:** Able to explain the respective roles and failure modes of the visual encoder, language foundation, and projection/fusion modules.
- **Original Technologies to Cover in This Stage:**
- `agent`, `CLIP`, `LLaVA`, `llm`, `QwenVL`, `vlm`, `VLM-Adapter`, `Multimodal`, `Multi-view`
- `LLM`, `Vision`, `Vision-Language`, `Visual Language`

## Seven、Stage 3: Robotics Fundamentals, ROS2, and Simulation

### Learning Objectives

- Understand how VLA outputs actually drive a robot.
- Able to complete the observation, decision-making, action execution, and evaluation loop in simulation.
- Able to handle coordinate systems, calibration, control frequency, and latency issues.
- Able to complete modeling and verification of robot body, physical parameters, and simulation scene assets.
- Able to reconstruct real-world scenes into 3D assets usable for simulation, data synthesis, and policy evaluation.

### Essential Learning Content

- Robot kinematics, dynamics, joint space, Cartesian space, and end-effectors.
- Camera intrinsic/extrinsic parameters, hand-eye calibration, RGB-D, force sensing, tactile sensing, and state estimation.
- ROS/ROS2 Topic, Service, Action, TF, rosbag, and control interfaces.
- Multimodal sensor integration: RGB-D/depth cameras, IMU, force/torque, piezoresistive, capacitive, and visuotactile sensors; time synchronization, spatial calibration, and quality monitoring.
- SLAM, Topological Map, Global/Local Planner, path planning, SMACH/BehaviorTree, and navigation state machines.
- At least one environment among MuJoCo, Isaac Sim/Gym, Habitat, Gazebo.
- Teleoperation, trajectory recording, action normalization, control frequency, and safety constraints.
- URDF/SDF body description, joint limits, inertia, collision bodies, and sensor configuration.
- USD Stage/Prim, Layer, Reference/Payload, transforms, materials, and asset composition; understanding its responsibility differences from URDF/SDF.
- PhysX rigid bodies, Articulation, collision detection, contact, friction, restitution coefficient, and damping, and how parameter distortion affects policies.
- Isaac Sim/Isaac Lab Python API, sensor simulation, parallel environments, synthetic data, and Domain Randomization.
- Multi-view geometry, camera pose, depth/point cloud/mesh, NeRF, 3DGS, and large-scale scene reconstruction pipelines.

### Practical Tasks

1. Set up a robotic arm grasping or pick-and-place task in simulation.
2. Use ROS2 to connect sensor input, policy inference, and action execution.
3. Record observation, language, state, action, and timestamps.
4. Integrate at least two asynchronous sensors, complete hardware/software timestamp alignment, extrinsic calibration, frame drop detection, and data quality alerts.
5. Set up SLAM/topological map, Global/Local Planner, and BehaviorTree state flow in ROS2, verifying re-planning and exception recovery.
6. Describe a robot using URDF/SDF, then convert or reconstruct it as a USD asset, checking coordinates, joints, inertia, and collision bodies item by item.
7. Use COLMAP with NeRF or 3DGS to reconstruct a real desktop scene, import the point cloud, mesh, or rendered assets into Isaac Sim, and supplement with collidable geometry.
8. Perform a controlled sweep of PhysX parameters (friction, restitution coefficient, damping, mass, contact parameters), recording changes in grasp success rate and trajectory error.
9. Deliberately introduce calibration errors, latency, observation noise, and reconstruction errors, and observe policy degradation.
### Deliverables

- A one-click simulation task.
- ROS2 node diagram and data field descriptions.
- Latency, frequency, and calibration error experiment report.
- Multi-sensor time synchronization, calibration, frame dropping, and quality monitoring report, along with navigation/replanning state diagrams.
- A set of reusable URDF/SDF, USD, and scene assets, along with an asset validation checklist.
- NeRF/3DGS reconstruction report, including camera trajectories, reconstruction quality, collision approximation, and the process of importing into simulation.
- PhysX parameter sensitivity experiments and simulation parameter table.

### Acceptance Criteria

- Able to explain how model actions are converted into executable robot commands.
- Able to identify whether policy failures are due to perception, decision-making, control, or system timing issues.
- Able to define task success rate, trajectory error, response latency, and recovery rate.
- Able to distinguish failures caused by synchronization, extrinsic parameters, sensor drift, and planning state machines, and reproduce issues through logs.
- Able to explain what problems URDF/SDF, USD, rendering assets, and physical collision bodies solve.
- Able to demonstrate how reconstruction quality or physical parameter changes affect closed-loop policies, not just showing 3D rendering results.

### Job Technical Expansion: Robot Body, Perception, and Sensors

- **Learning Position:** Practical level: Can integrate model outputs into a real or high-fidelity robot closed-loop.
- **Minimum Practice:** Complete system integration of sensor synchronization, coordinate transformation, action interface, control frequency, and safety limits.
- **Achievement Standard:** Can determine whether failures are due to observation, calibration, policy, control, latency, or actuator issues.
- **Original Technical Terms to Cover in This Stage:**
- `6DoF`, `AGV`, `ALOHA`, `BehaviorTree`, `DDS`, `forward kinematics`, `Franka`, `Global/Local Planner`, `IK`
- `IMU`, `Kuavo`, `locomotion`, `Mobile-ALOHA`, `MoveIt`, `MoveIt 2`, `PLC`, `proprioception`, `retargeting`
- `RGB-D`, `ROS`, `ROS2`, `SDF`, `SDK`, `SLAM`, `SMACH`, `SMPL-X`, `subgoal image`
- `teleoperation`, `Topological Map`, `URDF`, `xArm`, `embodiment`, `torque sensor`, `force sense`, `action`, `dynamics`
- `piezoresistive`, `multimodal sensor`, `navigation`, `perception`, `hand-eye calibration`, `grasping`, `control`, `manipulation`, `robot`
- `robot arm`, `dexterous hand`, `point cloud`, `capacitive`, `planning`, `visuotactile`, `tactile`, `tactile sensor`, `path planning`
- `kinematics`, `teleoperation`

### Job Technical Expansion: 3D Reconstruction, Scene Modeling, and Simulation Assets

- **Learning Position:** Practical level: Can transform real-world scenes into simulation assets that are verifiable, collision-ready, and suitable for policy experiments.
- **Minimum Practice:** Complete camera calibration and NeRF/3DGS reconstruction, import into Isaac Sim, and supplement collision geometry. Compare the impact of reconstruction errors on policy success rates.
- **Achievement Standard:** Can quantify visual, geometric, and collision errors, and explain when to use neural rendering, mesh assets, or manual modeling.
- **Original Technical Terms to Cover in This Stage:**
- `3DGS`, `3D modeling`, `NeRF`, `3D reconstruction`, `scene reconstruction`, `computer graphics`

## Chapter 8: Stage 4: Imitation Learning, Policy Learning, and Action Generation

### Learning Objectives

- Able to train robot policies from demonstration trajectories.
- Understand action representation, Action Chunk, closed-loop error, and distribution shift.
- Able to reproduce at least one mainstream policy model.

### Essential Content

- Behavior Cloning, DAgger, Offline RL, Imitation Learning.
- ACT, Diffusion Policy, autoregressive Policy, Action Tokenizer.
- Observation/action space, action normalization, control frequency, and horizon.
- Teleoperation data, trajectory segmentation, data imbalance, and anomaly action filtering.
- Differences between offline evaluation and closed-loop evaluation.

### Practical Tasks

1. Reproduce ACT or Diffusion Policy on simulation data.
2. Compare single-step actions, Action Chunks, and different horizons.
3. Test generalization under visual perturbations, command changes, and object position changes.
4. Establish failure types: unrecognized, grasping deviation, action oscillation, long-term interruption, and recovery failure.

### Deliverables

- Policy training and evaluation code.
- Comparative experiments on different action representations.
- Closed-loop failure analysis and data improvement plan.

### Acceptance Criteria

- Able to explain why training loss decreases but real-world success rate does not increase.
- Able to explain the data assumptions of BC, DAgger, Offline RL, and online RL.
- Able to select between adding data, modifying the model, or adjusting the control interface based on failure types.

## Chapter 9: Stage 5: Full Chain VLA Model Training

### Learning Objectives

- Connect the complete chain from vision, language, robot state to action output.
- Able to complete data construction, pre-training/fine-tuning, evaluation, inference, and system integration.
- Understand the architectural trade-offs of mainstream VLA approaches.

### Essential Content

- Representative approaches such as RT-1/RT-2, OpenVLA, Octo, ACT, RDT, PI series, GR00T, etc.
- Visual encoder, language backbone, state encoding, Action Head, and action decoding.
- Discrete action tokens, continuous actions, Diffusion/Flow Matching, and autoregressive policy.
- Pre-training, SFT, post-training, LoRA/QLoRA, and policy fine-tuning.
- Multi-task, multi-embodiment, cross-scene generalization, and embodiment differences.

### Practical Tasks

1. Choose an open-source VLA or policy model and run the full data to evaluation pipeline.
2. Convert custom tasks into the required observation/action format for the model.
3. Compare freezing the backbone, partial fine-tuning, and full fine-tuning.
4. Design cross-object, cross-background, cross-command, and cross-task tests.
5. Record success rates, action smoothness, latency, failure recovery, and generalization differences.

### Deliverables

- Complete VLA training and evaluation repository.
- Model architecture diagram and data flow diagram.
- At least three key ablation experiments.
- Repeatable demonstrations and technical reports.

### Acceptance Criteria

- Able to clearly explain where vision, language, state, and actions are integrated.
- Able to explain how the Action Head, action tokens, and control frequency affect the results.
- Able to trace model performance changes back to data, architecture, training, or deployment factors.

### Job Technical Expansion: VLA, Action Representation, and Policy Models

- **Learning Position:** Core mastery level: This is the main thread of the job, at least one policy architecture must be fully reproduced and modified.
- **Minimum Practice:** Compare ACT, Diffusion Policy, and one VLA approach, testing Action Chunks, action normalization, and control frequency.
- **Achievement Standard:** Can clearly explain the complete data flow between observation, language, state, Action Head, and robot control interface.
- **Original Technical Terms to Cover in This Stage:**
- `ACT`, `Action Chunk`, `action chunking`, `Action Head`, `Diffusion Policy`, `FluxVLA`, `GR00T`, `GR00T N1.7`, `GROOT`
- `Helix`, `LingBot`, `LoRA`, `MT-ACT`, `Octo`, `OpenPI`, `OpenVLA`, `PI0`, `policy`
- `prompt-to-action`, `QLoRA`, `Qwen-VLA`, `RDT`, `RoboBrain`, `RT-2`, `RT-X`, `SARM`, `SARM2`
- `StarVLA`, `Vision-Language-Action`, `vla`, `VTLA`, `wam`, `World-Action Model`, `world action model`, `action chunking`, `vision-language-action`
- `cross-embodiment`
## Ten, Stage 6: World Model, RL, and Long-Term Decision Making

### Learning Objectives

- Understand how environment dynamics, action consequences, and long-term evolution can be modeled.
- Be able to connect World Model, Planning, RL, and VLA Policy.
- Be able to design experiments for long-term, sparse reward, and error accumulation.

### Essential Content

- Latent Dynamics, Video Prediction, Action-Conditioned Model.
- Dreamer, MuZero, JEPA, TD-MPC, Model-Based RL.
- PPO, SAC, Offline RL, Reward Model, Curriculum, and Replay Buffer.
- Planning, MPC, Skill-Level Planning, long horizon, and recovery policy.
- Application of SFT, DPO, RLHF/RLAIF, GRPO, and other post-training ideas in policy models.

### Practical Tasks

1. Train an action-conditioned model to predict future states or video frames.
2. Use the predictive model to assist planning or policy selection, and compare it with the baseline without a World Model.
3. Design long-term tasks, measure error accumulation and task interruption points.
4. Study the impact of reward sparsity, reset distribution, and curriculum on training.

### Deliverables

- World Model or Model-Based Policy experiment.
- Long-term task evaluation protocol.
- Analysis of the relationship between model prediction error and task success rate.

### Acceptance Criteria

- Be able to explain that a World Model is not equal to VLA, but how it can assist VLA.
- Be able to distinguish between improvements in prediction accuracy and actual policy improvements.
- Be able to design experiments to verify long-term planning, recovery capabilities, and out-of-distribution generalization.

### Job Technical Extension: World Model, Reinforcement Learning, and Imitation Learning

- **Learning Position:** Mastery Level: Be able to differentiate between the problems solved by offline learning, online interaction, world model prediction, and post-training.
- **Minimum Practice:** Implement a BC baseline, then add one RL or World Model improvement, and analyze reward, horizon, and distribution shift.
- **Achievement Standard:** Be able to prove policy improvement with closed-loop success rate, rather than just showing prediction loss or offline metrics.
- **Original Technical Content to Cover:**
- `BC`, `Cosmos Policy`, `Ctrl-World`, `DAgger`, `DAPO`, `DDPG`, `DPO`, `Dreamer`, `DreamerV2`
- `GRPO`, `HIL-SERL`, `human-in-the-loop learning`, `JEPA`, `long-horizon manipulation`, `Model-Based RL`, `mpc`, `Offline RL`, `offline-to-online`
- `planning`, `PPO`, `real-robot RL`, `reward`, `RFT`, `rl`, `RLAIF`, `RLHF`, `RLINF`
- `RLVR`, `SAC`, `SERL`, `SFT`, `TD-MPC`, `TD-MPC2`, `TD3`, `V-Learning`, `world model`
- `World Model`, `decision making`, `sequential decision making`, `reinforcement learning`, `imitation learning`, `policy`, `behavior cloning`, `long-term`

## Eleven, Stage 7: Data Engineering, Evaluation Loop, and Sim2Real

### Learning Objectives

- Be able to establish a data loop from collection to retraining.
- Be able to convert failure cases into actionable data and model improvements.
- Be able to evaluate the risks of transferring simulation policies to real systems.

### Essential Content

- Teleoperation, UMI, rosbag, LeRobot format, and multi-source trajectory data.
- Time synchronization, spatial calibration, trajectory segmentation, anomaly filtering, quality scoring, and version management.
- Proportions of real robot data, simulation data, internet videos, and synthetic data.
- Domain Randomization, Real-to-Sim-to-Real, calibration, and domain adaptation.
- Real2Sim scene reconstruction, simulation parameter identification, HIL/SiL validation, and Sim-Real discrepancy measurement.
- Benchmark, failure case, task success rate, recovery rate, robustness, and data efficiency.

### Practical Tasks

1. Define a set of robot trajectory data specifications and quality checkers.
2. Establish training, validation, and real closed-loop test sets to avoid task leakage.
3. Set up a "training → deployment → bad case → data repair → retraining" pipeline.
4. Test under different lighting conditions, occlusions, object changes, delays, calibration errors, and execution noise.
5. Build three versions of the same real scene: coarse grid, NeRF/3DGS reconstruction, and high-fidelity manual assets, and compare visual differences, contact differences, and policy success rates.
6. Calibrate quality, friction, delay, and sensor noise using HIL/SiL and a small amount of real robot playback, and record whether each calibration narrows the Sim-Real metric gap.

### Deliverables

- Data specifications and automatic check scripts.
- Benchmark and evaluation dashboard.
- Bad case data loop report.
- Sim2Real risk list and mitigation strategies.
- Real2Sim asset versions, parameter identification records, and a "reconstruction quality → policy performance" comparison table.

### Acceptance Criteria

- Be able to explain why each piece of data is included in the training set, deleted, or downweighted.
- Be able to compare two versions of the policy using stable metrics, not just demonstration videos.
- Be able to determine whether failures are due to simulation differences, sensors, action interfaces, or the model itself.
- Be able to quantify visual reconstruction errors, geometric/collision errors, and physical parameter errors, and choose reconstruction, randomization, or real data feedback solutions based on these metrics.

### Job Technical Extension: Trajectory Data, Datasets, and Evaluation Loop

- **Learning Position:** Core Practice Level: Data and evaluation determine whether the policy truly improves.
- **Minimum Practice:** Establish trajectory formats, quality checks, version management, benchmark, and bad case retraining pipeline.
- **Achievement Standard:** Each model iteration can be traced back to data changes, training changes, and closed-loop metric changes.
- **Original Technical Content to Cover:**
- `AGIBot World`, `AGIBot-World`, `benchmark`, `Bridge`, `DexGraspNet`, `DROID`, `Ego4D`, `EgoDex`, `Epic-Kitchen`
- `GO-1`, `LeRobot`, `Open X-Embodiment`, `OXE`, `ROBOCOIN`, `ROBOMIND`, `RoboNet`, `rosbag`, `rosbag2`
- `UMI`, `post-training`, `fine-tuning`, `data`, `data processing`, `data annotation`, `data cleaning`, `datasets`, `annotation`
- `generalization`, `training`, `evaluation`, `assessment`, `pre-training`

### Job Technical Extension: Simulation, Sim2Real, and Digital Twin

- **Learning Position:** Practice Level: Be able to stably train and evaluate in simulation, and know where the transfer to the real system will fail.
- **Minimum Practice:** Set up simulation training, perturbation evaluation, and controlled real validation for the same task, and quantify domain differences.
- **Achievement Standard:** Be able to propose and validate calibration, randomization, domain adaptation, and real data feedback solutions.
- **Original Technical Content to Cover:**
- `AI2-THOR`, `Blender`, `CARLA`, `Domain Randomization`, `Gazebo`, `Genesis`, `Habitat`, `HIL`, `isaac`
- `Isaac Gym`, `Isaac Lab`, `Isaac Sim`, `IsaacGym`, `IsaacLab`, `ManiSkill`, `MuJoCo`, `Newton`, `NVIDIA Isaac`
- `Omniverse`, `Orbit`, `PhysX`, `PyBullet`, `Real-Sim-Real`, `Real2Sim`, `RLBench`, `RoboCasa`, `SAPIEN`
- `SiL`, `sim-to-real`, `sim2real`, `Unity`, `Unreal Engine`, `USD`, `V-Rep`, `simulation`, `domain randomization`
- `digital twin`, `real robot`
## Twelve: Stage 8: Distributed Training, Inference, and Deployment Optimization

### Learning Objectives

- Be able to train larger models and explain throughput, GPU memory, and communication bottlenecks.
- Be able to deploy models in an inference pipeline that meets real-time constraints for robots.
- Be able to quantify the accuracy and system cost before and after optimization.

### Essential Content

- DDP, FSDP, DeepSpeed, Megatron-LM, Colossal-AI, data/tensor/pipeline parallelism.
- Mixed precision, gradient accumulation, checkpointing, data loading, and communication optimization.
- INT8/INT4, AWQ/GPTQ, pruning, distillation, ONNX/ONNX Runtime, TensorRT/TensorRT-LLM, vLLM, and inference engines.
- KV cache, action chunking, batching, asynchronous pipeline, and end-to-end latency.
- Docker/K8s, service interfaces, ROS2 integration, monitoring, and fault recovery; computational, memory, and power constraints of edge hardware such as Jetson/Orin.

### Practical Tasks

1. Compare the GPU memory and throughput of DDP, FSDP, or DeepSpeed in a multi-GPU environment.
2. Conduct a quantization or distillation experiment on a VLM/VLA model.
3. Decompose the visual preprocessing, model inference, action post-processing, and communication latency.
4. Establish safe degradation paths for timeouts, abnormal inputs, and model failures.
5. Export to ONNX, compare the accuracy, GPU memory, throughput, and P99 latency of FP16, INT8, INT4/AWQ/GPTQ, and TensorRT, and retest on target edge hardware.
6. Use a profiler to identify a CUDA hotspot, complete operator fusion, memory access, or custom CUDA operator optimization, and verify numerical consistency and end-to-end benefits.

### Deliverables

- Distributed training configuration and performance report.
- Comparison of inference optimization before and after.
- End-to-end latency analysis and deployment instructions.
- Reproducible model export, quantization, engine building, and target hardware benchmark scripts.
- CUDA profiling, operator optimization before and after benchmarks, and correctness tests.

### Acceptance Criteria

- Be able to explain OOM, low GPU utilization, and data loading bottlenecks.
- Be able to explain the trade-offs between training parallel strategies, quantization formats, inference engines, and real-time budgets for robots.
- Be able to explain the trade-offs in accuracy, throughput, GPU memory, and latency brought by optimization.
- The deployment pipeline can run stably, with monitoring and recovery strategies for anomalies.

### Job-Specific Technical Expansion: Distributed Training, Inference Optimization, and Deployment

- **Learning Positioning:** Engineering Mastery Level: Be able to quantify the trade-offs between GPU memory, throughput, accuracy, and latency.
- **Minimum Practice:** Complete one multi-GPU training and one edge-side/service inference optimization, and output profiling and comparison reports.
- **Achievement Criteria:** Be able to identify OOM, communication, data loading, and inference latency bottlenecks, and provide verifiable improvements.
- **Technologies to Cover in This Stage:**
- `AWQ`, `Colossal-AI`, `CUDA acceleration`, `CUDA operators`, `CUDA acceleration`, `DDP`, `DeepSpeed`, `FSDP`, `GPTQ`
- `INT4`, `INT8`, `Jetson`, `K8s`, `KV cache`, `llama.cpp`, `Megatron`, `Megatron-LM`, `NanoLLM`
- `ONNX`, `ONNX Runtime`, `Orin`, `TensorRT`, `TensorRT-LLM`, `TorchDeploy`, `vLLM`, `distributed`, `pruning`
- `acceleration`, `engineering`, `parallelism`, `performance`, `inference`, `distillation`, `deployment`, `quantization`, `cluster`

## Thirteen: Stage 9: Paper Reproduction, Research Skills, and Portfolio

### Learning Objectives

- Be able to quickly read and understand papers, identify key assumptions, and independently reproduce core methods.
- Be able to design credible control experiments, ablation studies, and failure analyses.
- Be able to use projects to demonstrate comprehensive skills in data, models, robots, and systems.

### Essential Content

- Relevant directions from conferences such as ICLR, NeurIPS, CVPR, ICRA, IROS, RSS, CoRL.
- Problem definition, method assumptions, experimental protocols, baselines, fair comparisons, and reproduction errors in papers.
- Technical report writing, figures, experimental logs, code quality, and open-source standards.

### Practical Tasks

1. Read one paper in depth every two weeks and output summaries of the problem, method, experiments, and limitations.
2. Complete at least one core module reproduction when the paper does not provide complete code.
3. Conduct baseline, ablation, failure analysis, and reproduction experiments for your own VLA project.
4. Organize the project into a code repository, technical report, and short demonstration.

### Minimum Portfolio Configuration

- A VLM fine-tuning and evaluation project.
- A reproduction of an ACT, Diffusion Policy, or similar strategy.
- A full VLA pipeline project.
- A World Model, RL, or long-term decision-making experiment.
- A data loop or Sim2Real report.
- A training/inference performance optimization report.

### Acceptance Criteria

- Others can reproduce the main results according to the documentation.
- Each result has a baseline, metrics, and failure cases, not just successful demonstrations.
- Be able to clearly explain what work you have completed, what choices you have made, what failures you have encountered, and how you have improved.

### Job-Specific Technical Expansion: Research, Open Source, and Capability Demonstration

- **Learning Positioning:** Proof Level: These terms are not model modules, but they determine whether the learning outcomes can be verified and reused.
- **Minimum Practice:** Organize technical work into a reproduction repository, ablation experiments, failure analysis, technical reports, and runnable demonstrations.
- **Achievement Criteria:** Third parties can reproduce core results based on the documentation and clearly see your specific contributions and technical judgments.
- **Technologies to Cover in This Stage:**
- `ACL`, `corl`, `cvpr`, `ECCV`, `EMNLP`, `ICCV`, `iclr`, `ICML`, `icra`
- `IJRR`, `iros`, `neurips`, `NIPS`, `RAL`, `rss`, `TPAMI`, `TRO`, `patents`
- `cutting-edge`, `reproduction`, `practical experience`, `work experience`, `engineering experience`, `years of`, `years of experience`, `open source`, `R&D experience`
- `research experience`, `scientific research`, `competitions`, `implementation experience`, `papers`, `top conferences`, `project experience`

## Fourteen: Preparation by Job Level

### Engineer and Intern Mainline

Prioritize proving "ability to complete a full experimental loop":

- Be able to handle data and complete training, tuning, and evaluation.
- Be able to reproduce VLA/VLM/Policy models and explain the main modules.
- Be able to perform closed-loop validation in simulation or real robot tasks.
- Be able to identify failure cases and propose data or model improvements.
- Be able to write maintainable and reproducible training code.

### Advanced for Experts, Leads, and Scientists

In addition to mainline capabilities, further prove:

- Be able to define technical roadmaps for VLA, World Model, robot learning, and data loops.
- Be able to compare the trade-offs between different model architectures, training paradigms, and implementation solutions.
- Be able to establish unified benchmarks, data standards, and R&D processes.
- Be able to drive multiple teams to complete model, control, hardware, and system integration.
- Be able to continuously form research results, core technologies, and scalable implementation capabilities.

### Autonomous Driving VLA Branch

Supplement general VLA capabilities with:

- Perception, prediction, planning, and behavior modeling in driving scenarios.
- BEV, occupancy, spatial memory, World Model, and closed-loop simulation.
- Multimodal data including vision, language, driving actions, and vehicle status.
- Closed-loop environments such as CARLA, bad case analysis, and safety evaluation.
- Inference, quantization, latency, and resource constraints on vehicle-end chips.

#### Job-Specific Technical Expansion

- **Learning Positioning:** Branch Practice Level: Supplement general VLA with perception, prediction, planning, and safety evaluation in driving scenarios.
- **Minimum Practice:** Complete trajectory generation, bad case, and vehicle-end latency experiments for VLA/World Model on CARLA or closed-loop data.
- **Achievement Criteria:** Be able to distinguish the differences in action space, data, evaluation, and safety constraints between robot operation VLA and driving VLA.
- **Technologies to Cover in This Stage:**
- `Apollo`, `Autoware`, `BEV`, `Occupancy`, `OpenDriveLab`, `Spatial Memory`, `UniAD`, `VAD`, `autonomous driving`
## Fifteen: Project Selection Recommendations

### Project A: Introduction to Policy Learning

- Task: Simulated robotic arm pick-and-place.
- Model: ACT or Diffusion Policy.
- Must include: Data processing, training, closed-loop evaluation, perturbation testing, and failure analysis.

### Project B: Full VLA Pipeline

- Task: Multi-task operations driven by natural language instructions.
- Model: OpenVLA, PI, RDT, GR00T, or other executable routes.
- Must include: Multimodal data, fine-tuning, cross-task testing, latency measurement, and deployment instructions.

### Project C: World Model and Long Sequences

- Task: Predicting the consequences of actions to assist in planning or policy selection.
- Model: Dreamer, JEPA, video prediction, or Action-Conditioned Model.
- Must include: Prediction metrics, task metrics, error accumulation, and baseline comparison.

### Project D: Data and Sim2Real

- Task: Establish a closed-loop from teleoperation/simulation data to real-world policy verification.
- Must include: Data quality rules, domain randomization, real-world or controlled verification, and bad case retraining.

### Project E: Real2Sim Scene Reconstruction and Isaac Physics Calibration

- Task: Reconstruct a real operational scene using NeRF/3DGS, generate collision assets, and import them into Isaac Sim.
- Must include: Camera calibration, reconstruction quality evaluation, USD asset organization, PhysX parameter identification, and HIL/SiL or controlled real-world comparison.
- Core conclusion: Quantify how visual, geometric, and physical errors respectively affect policy success rates, and provide a domain randomization or real data feedback solution.

When selecting projects, prioritize "small tasks that can form a complete closed loop," and do not start by pursuing large models. The position truly values the ability to clearly handle data, training, evaluation, failure, and implementation.

## Sixteen: Self-Inspection Checklist

### Model

- [ ] Can explain the boundaries and relationships between VLM, VLA, World Model, and Policy.
- [ ] Can explain Action Head, Action Token, Action Chunk, and control frequency.
- [ ] Can independently complete SFT/fine-tuning, evaluation, and failure case analysis.
- [ ] Can compare autoregressive models, Diffusion Policy, and Flow Matching.

### Robotics

- [ ] Can handle coordinate systems, calibration, kinematics, sensors, and control interfaces.
- [ ] Can complete closed-loop tasks in ROS2 and simulation environments.
- [ ] Can define task success, recovery, robustness, and latency metrics.
- [ ] Can validate URDF/SDF and USD assets, and debug PhysX contact, friction, damping, and collision parameters.
- [ ] Can complete NeRF/3DGS scene reconstruction, simulation import, and evaluate the impact of reconstruction errors on policy.

### Data

- [ ] Can design trajectory data formats, synchronization, cleaning, splitting, and quality scoring.
- [ ] Can explain how the distribution of training data affects real-world generalization.
- [ ] Can establish a closed loop from bad cases to retraining.

### System

- [ ] Can identify training throughput, GPU memory, communication, and data loading bottlenecks.
- [ ] Can complete quantization, inference optimization, and end-to-end latency analysis.
- [ ] Can design protection mechanisms for abnormal inputs, timeouts, and model failures.
- [ ] Can compare the accuracy, GPU memory, and P99 latency of ONNX/TensorRT, INT8/INT4, and AWQ/GPTQ on target hardware.

### Research and Communication

- [ ] Can quickly read and reproduce core methods.
- [ ] Can design baselines, ablation studies, and fair evaluations.
- [ ] Can write experimental conclusions into reproducible technical reports.