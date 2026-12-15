---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Inference & Deployment
---
# AI Infra Interview Guide

> AI Infra interviews are not about GPU terminology Q&A. High-quality answers should connect hardware limitations, operator behavior, parallelization strategies, scheduling, service metrics, and costs into a causal chain.

---

## 📌 Section Objectives

- Build a complete layered structure from chips, operators to training / inference platforms.
- Be able to explain performance bottlenecks using bandwidth, compute power, communication, VRAM, and queuing.
- Be able to select strategies for training parallelization, inference serving, and Agent Runtime.
- Use profiling and experiments to answer "where is the bottleneck?" rather than guessing based on experience.

## 💡 Core Concepts

### Six-Layer Technology Map

| Level | Key Objects | Common Questions |
|:---|:---|:---|
| Hardware | GPU / Accelerator, HBM, Interconnect, Network | Compute power, bandwidth, topology, precision |
| Kernel | CUDA, Triton, fused operators, Attention | Occupancy, memory access, synchronization, numerical stability |
| Runtime / Compiler | Computational graph, compilation, memory planning, execution engine | Graph break, dynamic shape, scheduling |
| Distributed | Data / Tensor / Pipeline / Sequence / Expert parallelization | Communication volume, partition boundaries, load balancing |
| Serving | Batching, KV cache, prefill / decode, routing | Time to First Token (TTFT), Time per Output Token (TPOT), throughput, tail latency |
| Platform | Scheduling, fault tolerance, observability, multi-tenancy, cost | Utilization, Service Level Objective (SLO), quotas, fault domains |

For Agent Infra, an additional layer of stateful Runtime is needed: session state, tool execution, sandboxing, permissions, long task recovery, and trace / replay.

### Unified Framework for Performance Diagnosis

First, determine which category the bottleneck belongs to:

```text
Compute-bound: Arithmetic units are busy, increasing bandwidth yields little benefit
Bandwidth-bound: Large data movement, low arithmetic intensity
Communication-bound: Cross-card synchronization or all-to-all communication dominates
Capacity-bound: Model, activations, or KV cache cannot fit
Scheduling-bound: Queuing, bubbles, long tails, and fragmentation reduce utilization
External waiting: Network, storage, tools, or environment respond slowly
```

Then, validate using profilers, timelines, hardware counters, and controlled experiments. Reporting only GPU utilization is often insufficient: it can mask inefficient kernels, frequent small operators, or waiting intervals.

## 🔍 In-Depth Understanding

### 1. How to Choose Training Parallelization Strategies

| Strategy | What to Partition | Main Benefits | Main Costs |
|:---|:---|:---|:---|
| Data Parallel | Batch | Simple, direct scaling | Parameter / gradient synchronization, model must fit on a single card |
| ZeRO / FSDP | Parameters, gradients, optimizer state | Significantly reduces per-card state usage | Communication and parameter aggregation overhead |
| Tensor Parallel | Single-layer tensors | Supports extremely large single-layer models | Frequent cross-card communication, topology sensitivity |
| Pipeline Parallel | Layers | Scales across nodes | Pipeline bubbles, complex scheduling |
| Sequence / Context Parallel | Sequence dimension | Supports long contexts | Attention communication and boundary handling |
| Expert Parallel | MoE experts | Increases parameter count | All-to-all communication, uneven routing, and hotspots |

Selection cannot be made without considering the model architecture, sequence length, batch size, cluster topology, and failure rate. During interviews, it's best to provide a specific configuration, estimate VRAM and communication, and then explain the combined strategy.

### 2. Why Separate Prefill and Decode in Inference

- **Prefill** processes longer inputs in one go, with large matrix multiplications, making it more compute-intensive.
- **Decode** generates tokens one by one, repeatedly reading weights and KV cache, making it more bandwidth and scheduling-bound.

Common optimizations include continuous batching, paged KV cache, prefix cache, quantization, speculative decoding, and separation of prefill / decode. Each optimization should be discussed in terms of its applicable distribution: long prompts vs short prompts, throughput priority vs interactive latency priority, cache hit rates, and quality impact.

Core metrics:

- TTFT: From request entry to the first token.
- TPOT / ITL: Latency between subsequent tokens.
- E2E latency: Total request processing time.
- Tokens/s: Throughput per request or cluster.
- P95 / P99: Tail latency, typically closer to user experience than the average.
- Goodput: Effective throughput meeting SLO.
- Cost per successful task: More meaningful for Agents than just token cost.

### 3. Fault Tolerance and Observability

Training focuses on checkpoints, node failures, network jitter, and long task recovery; online services focus on overload protection, circuit breaking, degradation, rolling releases, and multi-model routing; Agent Runtime also handles tool side effects, idempotence, session recovery, and manual approval.

A useful trace should at least link: request, model version, prompt / cache hit, each tool call, retries, tokens and costs, error codes, and final business results.

## 🎯 How to Test in Interviews

### Common Must-Answer Questions

1. **How do you determine if an operator is compute-bound or memory-bound?**
   - Answer axis: Arithmetic intensity, hardware compute / bandwidth limits, profiler, and sensitivity to input size.

2. **Why does operator fusion speed up execution? When can it slow down?**
   - Answer axis: Reduces launch overhead and intermediate memory access; but register pressure, parallelism, and compilation complexity may increase.

3. **How do you choose between DDP, FSDP / ZeRO, TP, and PP?**
   - Answer axis: Whether the model fits on a single card, communication frequency, topology, sequence and batch size, fault domains.

4. **In what scenarios do AllReduce and All-to-All become bottlenecks?**
   - Answer axis: Gradient synchronization / tensor parallelization vs MoE routing, data volume, topology, and load balancing.

5. **What components make up the training VRAM usage?**
   - Answer axis: Parameters, gradients, optimizer state, activations, temporary buffers, communication and fragmentation.

6. **Why is the decode stage often harder to run at full GPU capacity compared to prefill?**
   - Answer axis: Small batches per token, weight / KV cache movement, dynamic requests, and tail scheduling.

7. **What does continuous batching solve, and what does it introduce?**
   - Answer axis: Dynamic batching improves utilization; scheduling fairness, memory management, and tail latency become more complex.

8. **How does quantization affect throughput, VRAM usage, and quality?**
   - Answer axis: Hardware support, dequantization overhead, outliers, calibration data, and task slicing.

9. **Why does KV cache easily become a capacity bottleneck?**
   - Answer axis: Number of layers, KV heads, head dimension, sequence length, batch size, precision, and concurrency.

10. **Does high GPU utilization indicate an efficient system?**
    - Answer axis: Not necessarily; it needs to be combined with SM efficiency, bandwidth, kernel time, throughput, and goodput.

### Deep Dive and Design Questions

11. If training throughput suddenly drops by 30%, in what order would you troubleshoot?
12. If certain MoE experts are consistently overloaded, how would you identify and address the issue?
13. How would you design a scheduler for an online service with mixed short and long requests?
14. If prefix cache hit rate is high but P99 gets worse, what could be the reasons?
15. How can you increase goodput meeting SLO without increasing costs?
16. Design a GPU platform that supports multi-tenancy, quotas, preemption, and fault recovery.
17. When an Agent executes a large number of external tools, why does the GPU idle? How can you decouple this?
18. How do you prove that an optimization does not come at the cost of output quality or stability?
## 💻 Estimation and Whiteboard Questions

### GPU Memory Estimation Template

```text
Total GPU Memory ≈ Parameters + Gradients + Optimizer State + Activations
                  + KV Cache / Temporary Tensors + Communication Buffer + Fragmentation Margin
```

During the interview, explain the dtype, whether sharding is used, whether activation checkpointing is applied, and the sequence and micro-batch sizes. The results do not need to be precise to MB, but the order of magnitude and the direction of change with different configurations should be correct.

### Performance Experiment Template

1. Fix the model, hardware, input distribution, and random seed.
2. Measure the end-to-end baseline first, then use a profiler to identify the largest items.
3. Change only one key variable at a time.
4. Report throughput, P50 / P95 / P99, GPU memory, quality, and cost simultaneously.
5. Warm up and repeat multiple rounds, labeling the mean, variance, and outliers.

## ✅ Project Evidence and Self-Check

- [ ] I can back-calculate batch size, concurrency, GPU memory, and number of replicas from business SLOs.
- [ ] I can draw the critical communication paths for training or inference.
- [ ] I have profiler evidence, not just conclusions based on GPU utilization.
- [ ] I can explain the input distribution and testing environment before and after optimization.
- [ ] I report performance, quality, stability, and cost simultaneously.
- [ ] I have prepared a case where optimization was ineffective or caused a regression.

## 📚 Further Reading

- [Development Specialized Questions](../06-development-specialized.md)
- [Algorithm and AI Coding Question Bank](../22-algorithm-ai-coding-question-bank.md)
- [Agent Harness Engineering](../../02-tech-stack/27-agent-harness-engineering.md)
- [Production-Level Agent Design](../../03-practice/05-ship-agent-project.md)