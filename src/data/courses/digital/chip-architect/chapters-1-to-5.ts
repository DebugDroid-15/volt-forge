import { ChapterContent } from "@/types/learning";

export const CHIP_ARCHITECT_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-integrated-syste",
    number: 1,
    title: "Introduction to Integrated System Architecture",
    readingMinutes: 15,
    badgeTitle: "SYSTEM ARCHITECTURE ANALYST",
    introduction: {
      overview:
        "Modern System-on-Chip (SoC) integration packs general-purpose CPU clusters, GPUs, neural accelerators, DSPs, caches, memory controllers, and high-speed SerDes PHYs onto one silicon substrate (or multi-chiplet interposer) governed by Amdahl's Law.",
      whyItMatters:
        "Throwing extra CPU cores or 100× faster hardware accelerators onto a die yields disappointing speedups whenever un-accelerated serial software fractions or system I/O bottlenecks dominate execution time.",
      realWorldConnection:
        "Every flagship mobile SoC balances Big/Little heterogeneous CPU cores alongside specialized ISP, video, and NPU engines specifically because Amdahl's Law limits homogeneous core scaling.",
      prerequisites: "Course 04 VLSI SoC physical flow and Course 07 cache hierarchy.",
    },
    prerequisiteBridge:
      "Elevates Course 04's single-block RTL physical implementation and Course 07's memory subsystems into system-wide heterogeneous SoC partitioning and Amdahl bottleneck analysis.",
    equationIds: ["SOC-AMDAHL-001"],
    labPredictionPrompt:
      "Calculate maximum overall speedup if an accelerator runs 16× faster on 80% of an application while the remaining 20% stays on a host CPU.",
    learningObjectives: [
      "Identify major SoC subsystems: Host Compute (CPU), Domain Accelerators (GPU/NPU/ISP), Coherent Memory Fabric, and Peripheral I/O.",
      "Apply Amdahl's Law to bound system-level speedup S_overall = 1 / [(1 − f_acc) + f_acc / S_acc].",
      "Contrast homogeneous symmetric multicore scaling against heterogeneous dark-silicon specialization.",
      "Distinguish fixed-time latency tasks (Amdahl) from scaled workload size throughput tasks (Gustafson's Law).",
    ],
    foundationalConcepts: [
      "Heterogeneous Specialization: matching each computational kernel to dedicated hardware (CPU for branchy OS control, GPU/NPU for dense parallel math) maximizes GOPS/W.",
      "Amdahl's Bottleneck: even an infinitely fast accelerator (S_acc → ∞) leaves un-accelerated serial fraction (1 − f_acc) running unchanged, capping max speedup at 1 / (1 − f_acc).",
      "SoC Reuse via IP Cores: verified third-party hard/soft IPs (USB4, PCIe, LPDDR5 controllers) assemble over standardized AMBA AXI/CHI interfaces.",
    ],
    detailedTheory: [
      {
        heading: "From Monolithic CPUs to Heterogeneous SoCs",
        body: "Because post-Dennard power density prohibits scaling single-thread clock speeds indefinitely or powering entire dies uniformly at peak voltage, modern architectures specialize silicon area: compact out-of-order CPUs handle latency-critical control threads, while wide SIMD NPUs execute matrix arithmetic at 10×–50× higher energy efficiency per operation.",
        assumptions: "Fixed-problem-size workload execution split cleanly between host CPU and dedicated accelerator.",
      },
      {
        heading: "Quantifying System Speedup with Amdahl's Law",
        body: "Normalize original host-only execution time to T_old = 1. Splitting runtime into serial fraction (1 − f_acc) and accelerable fraction f_acc sped up by S_acc yields new execution time T_new = (1 − f_acc) + f_acc / S_acc. Overall speedup S_overall = T_old / T_new = 1 / [(1 − f_acc) + f_acc / S_acc]. Notice that accelerating 80% of runtime by 100× only increases overall speedup to 4.8× unless the remaining 20% overhead is tackled!",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 1.1 — Heterogeneous SoC functional block architecture connecting CPU cluster, NPU, SLC cache, and DDR/SerDes I/O.",
    },
    equations: [
      {
        label: "Amdahl's System Speedup Law",
        latex: "S_{\\text{overall}} = \\frac{1}{(1 - f_{\\text{acc}}) + \\frac{f_{\\text{acc}}}{S_{\\text{acc}}}}, \\qquad \\lim_{S_{\\text{acc}}\\to\\infty} S_{\\text{overall}} = \\frac{1}{1 - f_{\\text{acc}}}",
        variables: [
          { symbol: "f_{\\text{acc}}", meaning: "Fraction of original runtime offloaded to accelerator", unit: "fraction (0–1)" },
          { symbol: "S_{\\text{acc}}", meaning: "Local speedup factor of accelerator on offloaded task", unit: "ratio" },
          { symbol: "S_{\\text{overall}}", meaning: "Net end-to-end SoC application speedup", unit: "ratio" },
        ],
      },
    ],
    derivationSteps: [
      "Partition normalized base runtime 1.0 into un-accelerated host time (1 − f_acc) plus accelerated time f_acc / S_acc.",
      "Invert new total normalized time to compute S_overall = 1 / [(1 − f_acc) + f_acc / S_acc].",
      "Take limit S_acc → ∞ to expose the hard serial asymptote 1 / (1 − f_acc).",
    ],
    workedExample: {
      title: "Heterogeneous SoC Accelerator Speedup Ceiling (Amdahl Analysis)",
      given: "A vision pipeline executes 80% of its CPU runtime inside matrix convolutions (f_acc = 0.80), offloaded onto an on-die NPU delivering S_acc = 16× local speedup.",
      required: "Overall end-to-end SoC speedup S_overall and absolute theoretical ceiling even with an infinitely fast NPU.",
      formulaLatex: "S_{\\text{overall}} = \\frac{1}{(1 - 0.80) + 0.80 / 16}",
      substitution: "Serial time = 0.20;  Accelerated time = 0.80 / 16 = 0.05;  T_new = 0.20 + 0.05",
      calculation: "S_overall = 1 / 0.25 = 4.00×;  Theoretical limit (S_acc → ∞) = 1 / 0.20 = 5.00×",
      finalAnswer: "S_overall = 4.00× (Absolute ceiling = 5.00×)",
      interpretation:
        "At 16× acceleration, the NPU already reaches 80% of the absolute theoretical 5× ceiling; doubling NPU area for 32× would only lift total speed from 4.00× to 4.44×!",
    },
    applications: [
      "SoC architects profile software pipelines first so DMA engines and hardware pre/post-processors shrink the serial (1 − f_acc) driver overhead alongside the core accelerator.",
      "Zero-copy unified memory avoids CPU memcpy serialization overhead when passing camera frames to GPUs/NPUs.",
    ],
    commonMistakes: [
      "Quoting local accelerator kernel speedup (16×) as end-to-end system speedup without accounting for host driver/serial runtime.",
      "Adding extra hardware budget onto an already-fast block when 90% of time sits waiting in serial synchronization or I/O.",
    ],
    summary: [
      "Heterogeneous SoCs optimize silicon area and power by matching compute kernels to specialized IP blocks.",
      "Amdahl's Law shows that optimizing the remaining un-accelerated serial fraction matters just as much as speeding up the main kernel.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch1-q1",
        type: "numerical",
        prompt: "If 75% of an application runs 10× faster on a GPU while 25% stays single-threaded on CPU, what is overall speedup?",
        options: ["3.08×", "7.50×", "4.00×"],
        correctIndex: 0,
        explanation: "S_overall = 1 / (0.25 + 0.75/10) = 1 / (0.25 + 0.075) = 1 / 0.325 = 3.08×.",
        wrongReason: "Sum new normalized times (serial + parallel/speedup) before inverting.",
        chapterRef: "ch-01-introduction-to-integrated-syste",
      },
      {
        id: "soc-ch1-q2",
        type: "conceptual",
        prompt: "If 10% of an application CANNOT be parallelized or offloaded, what is the absolute theoretical maximum speedup with 10,000 cores?",
        options: ["10×", "1,000×", "10,000×"],
        correctIndex: 0,
        explanation: "1 / (1 − 0.90) = 1 / 0.10 = 10× hard asymptote regardless of core count.",
        wrongReason: "Even zero-second parallel time still leaves 10% serial duration.",
        chapterRef: "ch-01-introduction-to-integrated-syste",
      },
      {
        id: "soc-ch1-q3",
        type: "mcq",
        prompt: "Why do mobile smartphone SoCs integrate separate ISP, Video Codec, Audio DSP, and NPU blocks instead of one giant symmetric multicore CPU?",
        options: [
          "Fixed-function and domain-specific hardware eliminates instruction fetch/decode/branch overhead, hitting 10×–100× higher GOPS/Watt",
          "Mobile OS software prohibits multi-core CPUs",
          "CPUs cannot run floating-point multiplication",
        ],
        correctIndex: 0,
        explanation: "General-purpose CPU out-of-order superscalar pipelines spend most energy on instruction control/caches rather than pure arithmetic.",
        wrongReason: "Domain specialization minimizes energy per operation within tight mobile thermal envelopes.",
        chapterRef: "ch-01-introduction-to-integrated-syste",
      },
      {
        id: "soc-ch1-q4",
        type: "conceptual",
        prompt: "How does Gustafson's Law differ in perspective from Amdahl's Law?",
        options: [
          "Gustafson fixes elapsed wall-clock runtime and scales problem size/resolution upward with parallel resources",
          "Gustafson ignores serial code completely",
          "Gustafson assumes zero communication delay",
        ],
        correctIndex: 0,
        explanation: "While Amdahl fixes total workload size, Gustafson recognizes that larger GPUs/clusters process higher-resolution grids/batches in the same target frame time.",
        wrongReason: "Both laws are algebraically true under different workload scaling assumptions.",
        chapterRef: "ch-01-introduction-to-integrated-syste",
      },
      {
        id: "soc-ch1-q5",
        type: "application",
        prompt: "In an SoC camera pipeline, why does enabling 'zero-copy unified shared memory' boost end-to-end Amdahl speedup?",
        options: [
          "Eliminates slow serial CPU buffer copying between ISP and GPU/NPU domains, shrinking (1 − f_acc)",
          "Doubles DRAM refresh rate",
          "Removes all cache coherence tags",
        ],
        correctIndex: 0,
        explanation: "Removing CPU driver copy steps directly trims the serial bottleneck (1 − f_acc).",
        wrongReason: "Zero-copy shrinks serial interface overhead between IP blocks.",
        chapterRef: "ch-01-introduction-to-integrated-syste",
      },
    ],
    references: [
      "Hennessy, J. L., & Patterson, D. A. Computer Architecture: A Quantitative Approach.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 2 to design reusable SoC IP functional blocks, DMA streaming interfaces, and Little's Law latency buffers.",
  },
  {
    id: "ch-02-functional-block-design",
    number: 2,
    title: "Functional Block Design",
    readingMinutes: 15,
    badgeTitle: "IP INTERFACE & DMA ENGINEER",
    introduction: {
      overview:
        "Modern SoCs integrate dozens of complex Intellectual Property (IP) blocks cleanly via standardized split-transaction bus protocols (AMBA AXI/ACE/CHI), decoupling request/response phases and sizing Elastic/DMA FIFO buffers using queuing theory.",
      whyItMatters:
        "Even a fast compute block stalls idle if its DMA engine lacks enough outstanding read transactions to keep the memory pipeline saturated across off-chip round-trip latency.",
      realWorldConnection:
        "PCIe controllers, Ethernet NICs, and AI DMAs apply Little's Law (L = λ · W) directly to size internal reorder buffers and outstanding transaction queues.",
      prerequisites: "Chapter 1 SoC architecture and Course 03 FIFO handshakes.",
    },
    prerequisiteBridge:
      "Specifies how Chapter 1's heterogeneous IP engines exchange decoupled data streams cleanly across latency-buffered AMBA/DMA buses.",
    equationIds: ["SOC-LITTLE-001"],
    labPredictionPrompt:
      "Calculate the minimum outstanding byte buffer depth required by a 10.88 GB/s DMA engine to stay 100% utilized across a 120 ns memory round-trip latency.",
    learningObjectives: [
      "Contrast Valid/Ready backpressure handshakes against Credit-Based flow control across split-transaction buses.",
      "Explain why AXI separates Read Address (AR), Read Data (R), Write Address (AW), Write Data (W), and Write Response (B) channels.",
      "Compute sustained bus throughput BW = W_bus · f_bus · η_proto.",
      "Apply Little's Law (Buffer Depth L = Arrival Bandwidth λ × Round-Trip Latency W) to hide memory latency cleanly.",
    ],
    foundationalConcepts: [
      "Valid/Ready Handshake: beat transfer occurs strictly on clock cycles when BOTH `valid` (producer) and `ready` (consumer) assert high simultaneously—enabling zero-loss backpressure.",
      "Split-Transaction Pipelining: master issues multiple read addresses back-to-back without waiting for the first data word to return, overlapping memory latency across in-flight bursts.",
      "Little's Law (L = λ · W): in any steady queue/pipeline, average in-flight items L equals sustained throughput λ multiplied by average round-trip latency W.",
    ],
    detailedTheory: [
      {
        heading: "Standardized IP Wrappers and AXI Channels",
        body: "Hard-wiring custom ad-hoc control pins between 40 SoC IPs guarantees integration bugs. Standardized buses like ARM AMBA AXI4 define independent unidirectional channels: AR (read request), R (read burst return), AW (write address), W (write burst payload), and B (write completion). Separating address from data permits out-of-order burst completion tagged by `ID` fields and full-duplex simultaneous reads + writes.",
        assumptions: "Steady-state streaming burst transfers with no zero-cycle combinational valid→ready deadlocks.",
      },
      {
        heading: "Sizing Outstanding Buffers via Little's Law",
        body: "Suppose a 128-bit (16-byte) DMA channel clocks at f_bus = 800 MHz with protocol efficiency η = 0.85, sustaining throughput λ = 10.88 GB/s. If DRAM takes W = 120 ns to return data, the DMA must keep λ · W = 10.88×10⁹ B/s × 120×10⁻⁹ s = 1,305.6 bytes continuously in-flight just to keep the pipe full! If the DMA FIFO holds fewer entries, it stalls waiting for data and utilization collapses.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 2.1 — Split-transaction 5-channel AXI IP wrapper showing decoupled AR/R and AW/W/B pipelined queues.",
    },
    equations: [
      {
        label: "Sustained Bus Bandwidth & Little's Law Buffer Sizing",
        latex: "\\text{BW} = \\frac{W_{\\text{bus}}}{8} \\cdot f_{\\text{bus}} \\cdot \\eta, \\qquad L_{\\text{buf}} = \\text{BW} \\cdot T_{\\text{RTT}}",
        variables: [
          { symbol: "W_{\\text{bus}}", meaning: "Data bus bit width", unit: "bits" },
          { symbol: "f_{\\text{bus}}", meaning: "Bus clock frequency", unit: "Hz" },
          { symbol: "\\eta", meaning: "Burst protocol efficiency (0–1)", unit: "fraction" },
          { symbol: "L_{\\text{buf}}", meaning: "Minimum outstanding in-flight buffer capacity", unit: "Bytes" },
        ],
      },
    ],
    derivationSteps: [
      "Convert bus width in bits to bytes per beat (128 bits / 8 = 16 B/beat) and multiply by clock rate and burst efficiency.",
      "Multiply sustained byte rate BW (Bytes/s) by round-trip latency T_RTT (s) via Little's Law.",
      "Divide byte depth by cache-line or burst size (64 B) to size outstanding request table entries.",
    ],
    workedExample: {
      title: "AXI DMA Sustained Bandwidth & Outstanding Queue Sizing",
      given: "A 128-bit AXI4 DMA engine runs at f_bus = 800 MHz with 85% burst efficiency (η = 0.85) over a memory fabric with round-trip latency T_RTT = 120 ns.",
      required: "Sustained streaming throughput BW (GB/s) and minimum in-flight buffer depth L_buf (Bytes and 64 B transactions).",
      formulaLatex: "\\text{BW} = 16\\,\\text{B} \\times 800\\times 10^6 \\times 0.85, \\qquad L_{\\text{buf}} = \\text{BW} \\times 120\\times 10^{-9}",
      substitution: "BW = 16 × 0.80×10⁹ × 0.85 = 10.88 × 10⁹ B/s;  L_buf = 10.88×10⁹ × 120×10⁻⁹",
      calculation: "BW = 10.88 GB/s;  L_buf = 1,305.6 Bytes → 1,305.6 / 64 = 20.4 → ≥ 21 in-flight 64 B bursts",
      finalAnswer: "BW = 10.88 GB/s,  Min Buffer = 1,306 B (≥ 21 outstanding 64 B transactions)",
      interpretation:
        "If an engineer configures the DMA with only 4 outstanding transaction slots (256 B), Little's Law proves it achieves barely 2.13 GB/s (under 20% of bus peak!).",
    },
    applications: [
      "Credit-based virtual channels prevent Head-of-Line (HoL) blocking between independent traffic classes sharing one physical NoC wire.",
      "Axi `valid` signals must NEVER depend combinationally on downstream `ready` to avoid deadlock loops and long multi-IP combinational paths.",
    ],
    commonMistakes: [
      "Holding `valid` asserted only for one cycle when `ready` is 0 (violating AXI rule: once `valid` rises, producer MUST hold `valid` and payload unchanged until `ready` samples high!).",
      "Sizing DMA request IDs using 1 or 2 slots across high-latency DDR5/PCIe paths.",
    ],
    summary: [
      "Standardized split-transaction valid/ready interfaces enable clean plug-and-play IP assembly across complex SoCs.",
      "Little's Law L = BW · T_RTT determines exact buffer and outstanding-transaction depth needed to hide memory latency.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch2-q1",
        type: "numerical",
        prompt: "Using Little's Law, how many bytes must be continuously in-flight to keep a 20 GB/s memory channel 100% saturated across a 100 ns latency loop?",
        options: ["2,000 Bytes", "200 Bytes", "20,000 Bytes"],
        correctIndex: 0,
        explanation: "L = (20 × 10⁹ B/s) × (100 × 10⁻⁹ s) = 2,000 Bytes.",
        wrongReason: "Cancel 10⁹ × 10⁻⁹ cleanly to 1.",
        chapterRef: "ch-02-functional-block-design",
      },
      {
        id: "soc-ch2-q2",
        type: "conceptual",
        prompt: "In an AXI Valid/Ready handshake, what is the producer STRICTLY forbidden from doing while `valid = 1` and `ready = 0`?",
        options: [
          "Dropping `valid` back to 0 or mutating the data payload before `ready` goes high",
          "Waiting patiently on the clock edge",
          "Asserting `valid` independently of `ready`",
        ],
        correctIndex: 0,
        explanation: "AXI protocol mandates stable payload + `valid` persistence until the consumer accepts the beat (`valid && ready`).",
        wrongReason: "Abruptly aborting an unaccepted `valid` drops data and corrupts downstream FIFOs.",
        chapterRef: "ch-02-functional-block-design",
      },
      {
        id: "soc-ch2-q3",
        type: "mcq",
        prompt: "Why do AXI buses never allow `valid` to depend combinationally on `ready` inside the same IP block?",
        options: [
          "If producer's `valid` waits on `ready` while consumer's `ready` waits on `valid`, a zero-cycle combinational deadlock loop hangs both IPs!",
          "Because `ready` runs on a different power rail",
          "To eliminate clock trees",
        ],
        correctIndex: 0,
        explanation: "Breaking combinational cycles preserves deadlock-free modularity and cuts inter-block timing paths cleanly.",
        wrongReason: "Consumer `ready` may depend on `valid`, NEVER the reverse (`valid` depending combinationally on `ready`).",
        chapterRef: "ch-02-functional-block-design",
      },
      {
        id: "soc-ch2-q4",
        type: "numerical",
        prompt: "What is the peak raw unidirectional bandwidth of a 256-bit internal bus running at 1.0 GHz (assuming η = 1.0)?",
        options: ["32 GB/s", "256 GB/s", "64 GB/s"],
        correctIndex: 0,
        explanation: "(256 bits / 8 bits/Byte) × 1.0 GHz = 32 B × 10⁹ / s = 32 GB/s.",
        wrongReason: "Convert bus bits to bytes by dividing by 8.",
        chapterRef: "ch-02-functional-block-design",
      },
      {
        id: "soc-ch2-q5",
        type: "application",
        prompt: "Why does burst-mode memory DMA outperform issuing individual 4-byte single-beat transfers over AXI?",
        options: [
          "Amortizes one address-phase header across 16–256 data beats while hitting open DRAM rows sequentially",
          "Doubles clock frequency per beat",
          "Disables error checking",
        ],
        correctIndex: 0,
        explanation: "Long bursts maximize bus utilization η and exploit DRAM page-buffer spatial locality.",
        wrongReason: "Single-beat transfers waste cycle overhead on address arbitration and DRAM row turns.",
        chapterRef: "ch-02-functional-block-design",
      },
    ],
    references: [
      "ARM Holdings. AMBA AXI and ACE Protocol Specification.",
      "Dally, W. J., & Towles, B. Principles and Practices of Interconnection Networks.",
    ],
    furtherExploration: "Proceed to Chapter 3 to step inside CPU superscalar pipelines, vector SIMD cores, and systolic NPU matrix accelerators.",
  },
  {
    id: "ch-03-processor-and-accelerator-architec",
    number: 3,
    title: "Processor and Accelerator Architecture",
    readingMinutes: 17,
    badgeTitle: "COMPUTE ENGINE ARCHITECT",
    introduction: {
      overview:
        "Different compute paradigms sit along a flexibility-vs.-efficiency spectrum: deeply pipelined scalar CPUs execute unpredictable control loops, SIMT GPUs amortize control across warp threads, and systolic-array NPUs reuse weights/activations directly from neighbor PEs for trillion-ops-per-second AI inference.",
      whyItMatters:
        "Fetching two operands from SRAM for every single 8-bit multiply-accumulate burns ~20× more energy in memory traffic than in arithmetic itself—systolic spatial dataflows slash that overhead dramatically.",
      realWorldConnection:
        "Apple Neural Engine, Google TPU, and Qualcomm Hexagon NPUs implement 2D MAC systolic arrays paired with weight-stationary or output-stationary dataflows delivering >1–5 TOPS/Watt.",
      prerequisites: "Chapter 1 heterogeneous specialization and Course 04 Chapter 5 pipelining.",
    },
    prerequisiteBridge:
      "Expands Chapter 1's heterogeneous IP taxonomy into scalar CPU IPC limits, SIMD vector lanes, and 2D systolic NPU arithmetic throughput/Watt.",
    equationIds: ["SOC-NPU-001"],
    labPredictionPrompt:
      "Compute peak INT8 throughput (GOPS) and energy efficiency (GOPS/W) of a 16 × 16 systolic MAC array running at 1.0 GHz while drawing 0.40 W.",
    learningObjectives: [
      "Compare Von Neumann scalar CPU execution (IPC = Instructions/Cycle) against SIMD/SIMT vector execution.",
      "Trace weight-stationary and output-stationary 2D systolic array dataflow eliminating register-file fetch overhead.",
      "Calculate peak accelerator throughput GOPS = 2 · N_MAC · f_clk · 10⁻⁹ (counting 1 multiply + 1 add = 2 operations).",
      "Evaluate compute energy efficiency η_comp = GOPS / P_total across numeric precisions (FP32 vs. BF16 vs. INT8).",
    ],
    foundationalConcepts: [
      "CPU Instruction Energy Overhead: a scalar out-of-order CPU spends >90% of instruction energy on I-cache fetch, branch prediction, register renaming, and reorder buffers rather than the ALU add/multiply itself.",
      "Systolic Dataflow Reuse: Processing Elements (PEs) pass weights/activations directly neighbor-to-neighbor on local registers across N columns/rows, achieving N-fold memory bandwidth reduction.",
      "2 Ops per MAC Convention: AI/DSP benchmarks count each y ← y + w·x step as 2 mathematical operations (1 multiply + 1 accumulate).",
    ],
    detailedTheory: [
      {
        heading: "Control-Dominated CPUs vs. Throughput-Dominated GPUs/NPUs",
        body: "CPUs maximize single-thread latency via large branch predictors, speculative execution, and multi-level coherent caches—excelling when IPC stays ~2–5 on branching OS code. GPUs strip away large per-thread branch/cache overhead, sharing one instruction fetch unit across 32–64 SIMT lanes. Systolic NPUs push specialization further: a hardwired M × N array of simple MAC units streams inputs cleanly across wave-fronts without general instruction decoding every cycle.",
        assumptions: "100% systolic PE utilization with standard 2 ops/MAC convention.",
      },
      {
        heading: "Quantifying Peak GOPS and Precision Scaling",
        body: "With N_MAC = M × N parallel MAC units clocked at f_clk, peak operation rate equals 2 · N_MAC · f_clk ops/s. Meanwhile, hardware multiplier area and dynamic power scale quadratically with mantissa bit width (O(b²)): shrinking arithmetic from 32-bit float down to 8-bit integer (INT8) cuts multiplier energy and area roughly 8×–16×—unlocking massive dense MAC arrays inside mobile thermal envelopes.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 3.1 — 2D systolic MAC array passing staggered activations horizontally and partial sums vertically.",
    },
    equations: [
      {
        label: "Systolic Array Peak Compute & Energy Efficiency",
        latex: "\\text{Throughput (GOPS)} = \\frac{2\\,N_{\\text{MAC}}\\,f_{\\text{clk}}}{10^9}, \\qquad \\eta_{\\text{comp}} = \\frac{\\text{GOPS}}{P_{\\text{total}}}",
        variables: [
          { symbol: "N_{\\text{MAC}}", meaning: "Total active Multiply-Accumulate units (M × N)", unit: "units" },
          { symbol: "f_{\\text{clk}}", meaning: "Array operating clock frequency", unit: "Hz" },
          { symbol: "P_{\\text{total}}", meaning: "Total accelerator power consumption", unit: "W" },
          { symbol: "\\eta_{\\text{comp}}", meaning: "Compute energy efficiency", unit: "GOPS/W" },
        ],
      },
    ],
    derivationSteps: [
      "Compute total MAC count N_MAC = 16 × 16 = 256 PEs.",
      "Multiply by 2 operations per MAC (multiply + add) and clock frequency 1.0 × 10⁹ Hz, then divide by 10⁹ for GOPS.",
      "Divide achieved GOPS by power consumption P_total = 0.40 W to get GOPS/W.",
    ],
    workedExample: {
      title: "16 × 16 Systolic NPU Throughput & Compute Efficiency",
      given: "An embedded NPU houses a 16 × 16 grid of INT8 MAC Processing Elements clocked at f_clk = 1.00 GHz while dissipating P_total = 0.40 W.",
      required: "Peak compute throughput (GOPS / TOPS) and compute efficiency η_comp (GOPS/W).",
      formulaLatex: "\\text{GOPS} = \\frac{2 \\times (16\\times 16) \\times 1.0\\times 10^9}{10^9}, \\qquad \\eta_{\\text{comp}} = \\frac{\\text{GOPS}}{0.40}",
      substitution: "N_MAC = 256;  GOPS = 2 × 256 × 1.0;  η_comp = 512 / 0.40",
      calculation: "GOPS = 512 GOPS (0.512 TOPS);  η_comp = 1,280 GOPS/W (1.28 TOPS/W)",
      finalAnswer: "Peak = 512 GOPS (0.512 TOPS),  Efficiency = 1,280 GOPS/W",
      interpretation:
        "By feeding weights/inputs neighbor-to-neighbor across 256 MACs instead of hitting a central register file 512 billion times per second, the array achieves >1.2 TOPS/W.",
    },
    applications: [
      "CPU Performance Equation: Execution Time = (Instruction Count × CPI) / f_clk highlights why reducing CPI via superscalar issue vs. raising f_clk trades pipeline depth against power.",
      "Structured 2:4 sparsity skips zero-weight multiplies in modern tensor cores to double effective dense TOPS.",
    ],
    commonMistakes: [
      "Forgetting the factor of 2 (1 multiply + 1 add) when converting MAC/s into GOPS/TOPS.",
      "Assuming peak theoretical GOPS equals real sustained inference speed without checking Roofline memory bandwidth limits (Chapter 9).",
    ],
    summary: [
      "CPUs optimize serial control latency; GPUs maximize programmable SIMT throughput; systolic NPUs maximize spatial MAC reuse per Watt.",
      "Lower numerical bit width (INT8/FP16) cuts arithmetic area/energy quadratically to scale parallel compute efficiency.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch3-q1",
        type: "numerical",
        prompt: "A 32 × 32 systolic MAC array runs at 800 MHz. Counting 2 operations per MAC, what is its peak throughput?",
        options: ["1.638 TOPS (1,638.4 GOPS)", "819.2 GOPS", "3.277 TOPS"],
        correctIndex: 0,
        explanation: "N_MAC = 1024; 2 × 1024 × 0.80 GHz = 1,638.4 GOPS = 1.638 TOPS.",
        wrongReason: "Include both the 2 ops/MAC multiplier and 1024 = 32² array size.",
        chapterRef: "ch-03-processor-and-accelerator-architec",
      },
      {
        id: "soc-ch3-q2",
        type: "conceptual",
        prompt: "How does a 2D systolic array achieve vastly higher energy efficiency than a scalar CPU executing the same matrix multiply?",
        options: [
          "Passes loaded operands directly between neighboring PEs on local wires, avoiding repeated SRAM/cache reads and instruction decode overhead",
          "Replaces transistors with inductors",
          "Runs at 10× higher supply voltage",
        ],
        correctIndex: 0,
        explanation: "Local systolic neighbor forwarding amortizes each memory fetch across N MAC operations.",
        wrongReason: "Memory movement energy dominates raw ALU energy in von Neumann cores.",
        chapterRef: "ch-03-processor-and-accelerator-architec",
      },
      {
        id: "soc-ch3-q3",
        type: "mcq",
        prompt: "Using the CPU Iron Law (Time = IC · CPI / f_clk), why did modern CPUs stop chasing 10 GHz single-core clock speeds?",
        options: [
          "Deeper pipelines raise branch-misprediction CPI penalties while P ∝ V² f blows up thermal limits",
          "Verilog fails above 4 GHz",
          "RAM cannot store instructions above 4 GHz",
        ],
        correctIndex: 0,
        explanation: "Aggressive frequency scaling incurs diminishing CPI returns and cubic/quadratic power walls.",
        wrongReason: "Multicore + specialization delivers higher throughput per Watt cleanly.",
        chapterRef: "ch-03-processor-and-accelerator-architec",
      },
      {
        id: "soc-ch3-q4",
        type: "conceptual",
        prompt: "Why does switching a neural accelerator from FP32 to INT8 arithmetic boost TOPS/Watt by nearly an order of magnitude?",
        options: [
          "Multiplier hardware complexity and SRAM weight-transfer energy shrink dramatically with narrower 8-bit operands",
          "INT8 eliminates clock trees",
          "INT8 violates Shannon's sampling theorem",
        ],
        correctIndex: 0,
        explanation: "4× fewer bits cut both off-chip memory fetch energy (~4×) and multiplier logic area/switching (~8–16×).",
        wrongReason: "Narrow quantization trades dynamic numerical range cleanly for massive hardware density.",
        chapterRef: "ch-03-processor-and-accelerator-architec",
      },
      {
        id: "soc-ch3-q5",
        type: "application",
        prompt: "In a GPU SIMT 'warp' (32 threads sharing one Program Counter), what happens if half the threads take an `if` branch and the other half take `else`?",
        options: [
          "Branch divergence serializes execution: the warp executes `if` with half masked off, then `else`, halving active lane efficiency",
          "The GPU splits physically into two chips",
          "Both halves finish in half the time",
        ],
        correctIndex: 0,
        explanation: "Masked execution serializes divergent control paths inside lockstep SIMT units.",
        wrongReason: "Branchy irregular code belongs on scalar CPUs rather than lockstep GPU/NPU lanes.",
        chapterRef: "ch-03-processor-and-accelerator-architec",
      },
    ],
    references: [
      "Hennessy, J. L., & Patterson, D. A. Computer Architecture: A Quantitative Approach.",
      "Sze, V., Chen, Y.-H., Yang, T.-J., & Emer, J. S. Efficient Processing of Deep Neural Networks.",
    ],
    furtherExploration: "Proceed to Chapter 4 to architect system-level coherent caches, System-Level Caches (SLC), and off-chip DRAM energy filtering.",
  },
  {
    id: "ch-04-memory-subsystems-and-cache",
    number: 4,
    title: "Memory Subsystems and Cache",
    readingMinutes: 16,
    badgeTitle: "COHERENT MEMORY ARCHITECT",
    introduction: {
      overview:
        "Across an SoC housing CPU clusters, GPUs, and DMA accelerators, the memory subsystem must supply huge shared bandwidth, enforce hardware cache coherence (MESI/MOESI) so processors never read stale data, and deploy a shared System-Level Cache (SLC) to shield off-chip DRAM pins.",
      whyItMatters:
        "Driving a bit across external PCB traces into off-chip LPDDR5 consumes ~10×–20× more picojoules per bit than accessing an on-die SRAM System-Level Cache!",
      realWorldConnection:
        "Modern Apple/Qualcomm SoCs include large 16–48 MB System-Level Caches directly beside the memory controller solely to trap shared GPU/CPU/ISP working sets on-die and save Watts of DRAM I/O power.",
      prerequisites: "Course 07 Chapter 2 AMAT/caches and Chapter 2 AXI/CHI interfaces.",
    },
    prerequisiteBridge:
      "Extends Course 07's single-CPU cache hierarchy into multi-master SoC coherence (MESI/directories) and quantitative off-chip DRAM I/O power savings via a shared System-Level Cache.",
    equationIds: ["SOC-SLC-001"],
    labPredictionPrompt:
      "Calculate how many Watts of external DRAM interface power are saved when an 82%-hit shared System-Level Cache intercepts 100 GB/s of heterogeneous SoC memory traffic.",
    learningObjectives: [
      "Contrast Software-Managed Scratchpad SRAM (DMA-controlled deterministic latency) against Hardware-Managed Caches.",
      "Trace the four states of MESI Cache Coherence (Modified, Exclusive, Shared, Invalid) preventing stale multi-core reads.",
      "Distinguish Snooping Broadcast Coherence vs. Directory-Based Scalable Coherence.",
      "Quantify off-chip I/O energy savings ΔP_IO = BW_filtered · (E_DRAM − E_SLC) delivered by a shared System-Level Cache.",
    ],
    foundationalConcepts: [
      "Energy Hierarchy Per Bit: Local Register (~0.1 pJ/b) < On-Die SRAM (~1.5 pJ/b) < Off-Chip LPDDR5 (~15 pJ/b) — external pins cost orders of magnitude more energy than silicon transistors.",
      "MESI Coherence Invariant: guarantees Single-Writer-Multiple-Reader (SWMR) safety; before any core writes a Shared line, it broadcasts an Invalidate to clear all other cached copies.",
      "Scratchpads vs. Caches: NPUs/DSPs prefer deterministic DMA-fed SRAM scratchpads (no tag overhead, zero conflict misses), whereas CPUs need transparent associative caches.",
    ],
    detailedTheory: [
      {
        heading: "Hardware Cache Coherence and I/O Coherency",
        body: "When Core 0 updates a variable inside its private write-back L1 cache, Core 1's copy becomes stale unless hardware enforces coherence. Under MESI, lines reside cleanly in Invalid (I), Shared (S, read-only across cores), Exclusive (E, clean sole owner), or Modified (M, dirty sole owner responsible for supplying data). Rather than broadcasting every lookup to every cluster (snooping, O(N²) traffic), large SoCs place a central Snoop Filter / Home Node Directory inside the CHI fabric tracking exactly which clusters hold each line. Non-CPU IPs (GPUs/DMAs) join via ACE-Lite I/O-coherent ports so they read latest dirty CPU lines without manual cache flushing.",
        assumptions: "Fixed per-bit transfer energies E_DRAM and E_SLC across steady streaming traffic.",
      },
      {
        heading: "System-Level Cache (SLC) Energy Filtering",
        body: "Acting as a shared last stop directly ahead of external DDR channels, a System-Level Cache serves GPU framebuffers, display scanouts, and CPU misses alike. If total master demand is BW_total and SLC traps fraction f_hit on-die, off-chip DRAM traffic drops by BW_saved = f_hit · BW_total (in bytes/s = 8 · BW_saved bits/s). Subtracting on-die SRAM energy per bit E_SLC (~1.5 pJ/b) from off-chip DDR energy E_DRAM (~15 pJ/b) reveals pure Watt savings on the package pins.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 4.1 — Coherent SoC memory fabric pairing MESI snoop filter with shared System-Level Cache ahead of LPDDR5.",
    },
    equations: [
      {
        label: "System-Level Cache (SLC) Off-Chip Power Savings",
        latex: "\\Delta P_{IO} = f_{\\text{hit}} \\cdot (8\\,\\text{BW}_{\\text{total}}) \\cdot (E_{\\text{DRAM}} - E_{\\text{SLC}})",
        variables: [
          { symbol: "f_{\\text{hit}}", meaning: "Fraction of traffic satisfied on-die by SLC", unit: "fraction" },
          { symbol: "\\text{BW}_{\\text{total}}", meaning: "Aggregate byte traffic reaching SLC/memory tier", unit: "Bytes/s" },
          { symbol: "E_{\\text{DRAM}}, E_{\\text{SLC}}", meaning: "Energy per transferred bit off-chip vs. on-die SRAM", unit: "J/bit (pJ/bit)" },
        ],
      },
    ],
    derivationSteps: [
      "Multiply total memory demand BW_total = 100 GB/s by SLC hit rate f_hit = 0.82 to find filtered bandwidth 82 GB/s.",
      "Convert Bytes/s to bits/s (82 GB/s × 8 = 656 × 10⁹ bits/s).",
      "Multiply filtered bit rate by energy delta (15.0 − 1.5 = 13.5 pJ/bit = 13.5 × 10⁻¹² J/bit) to calculate saved Watts.",
    ],
    workedExample: {
      title: "Shared System-Level Cache Power Filtering Calculation",
      given: "Combined CPU + GPU + Display memory requests reaching the memory tier total BW_total = 100 GB/s. A shared on-die SLC traps f_hit = 82% of traffic on-die. Bit energies: E_DRAM = 15.0 pJ/bit, E_SLC = 1.5 pJ/bit.",
      required: "Remaining external DRAM bandwidth and net power saved ΔP_IO by the SLC.",
      formulaLatex: "\\Delta P_{IO} = 0.82 \\cdot (8 \\times 100\\times 10^9) \\cdot (15.0 - 1.5)\\times 10^{-12}",
      substitution: "Filtered = 82 GB/s = 656 × 10⁹ bits/s;  DRAM remaining = 18 GB/s;  ΔE = 13.5 × 10⁻¹² J/b",
      calculation: "ΔP_IO = 656×10⁹ × 13.5×10⁻¹² = 8.856 W",
      finalAnswer: "Off-Chip DRAM BW cut to 18 GB/s,  Power Saved = 8.86 W",
      interpretation:
        "Without the shared on-die SLC, external DRAM pins alone would burn nearly 9 extra Watts—impossible inside a handheld smartphone chassis!",
    },
    applications: [
      "Virtual Memory MMUs and System MMUs (SMMUs) cache page-table walks inside local TLBs so external accesses never pay 4 extra DRAM pointer hops.",
      "Scratchpad SRAM double-buffering (Ping-Pong buffers) overlaps NPU compute on Bank A while DMA fills Bank B cleanly.",
    ],
    commonMistakes: [
      "Forgetting the factor of 8 bits per Byte when multiplying GB/s bandwidth by pJ/bit energy!",
      "Ignoring DMA-to-CPU coherence—forcing slow software `cache_clean` flushes on every video frame instead of hardware ACE-Lite I/O snooping.",
    ],
    summary: [
      "Hardware coherence protocols (MESI + Directory Snoop Filters) keep multi-master private caches consistent cleanly.",
      "Shared on-die System-Level Caches trap heavy cross-IP working sets on-die, slashing Watts of expensive off-chip DRAM I/O.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch4-q1",
        type: "numerical",
        prompt: "If an on-die SLC saves 10 pJ per bit (E_DRAM − E_SLC) across 50 GB/s (400 Gbit/s) of filtered traffic, how much power is saved?",
        options: ["4.0 W", "0.5 W", "40.0 W"],
        correctIndex: 0,
        explanation: "400 × 10⁹ bits/s × 10 × 10⁻¹² J/bit = 4.0 W.",
        wrongReason: "Remember 50 GB/s = 400 Gbps (× 8 bits/byte).",
        chapterRef: "ch-04-memory-subsystems-and-cache",
      },
      {
        id: "soc-ch4-q2",
        type: "conceptual",
        prompt: "In the MESI protocol, what action MUST Core 0 take before writing to a cache line currently held in the 'Shared (S)' state?",
        options: [
          "Broadcast an Invalidate request to force all other cores' copies to Invalid (I), transitioning Core 0 to Modified (M)",
          "Overwrite silently without telling other cores",
          "Copy the entire RAM array",
        ],
        correctIndex: 0,
        explanation: "Single-Writer-Multiple-Reader invariant forbids writing while sibling caches hold valid stale copies.",
        wrongReason: "If Core 0 owns the line in Exclusive (E), it can upgrade silently to Modified (M) without bus broadcast!",
        chapterRef: "ch-04-memory-subsystems-and-cache",
      },
      {
        id: "soc-ch4-q3",
        type: "mcq",
        prompt: "Why do neural network accelerators (NPUs) typically use software/DMA-managed Scratchpad SRAMs instead of hardware associative caches?",
        options: [
          "Deterministic predictable loop tilings eliminate tag-array silicon overhead, cache conflict misses, and snoop traffic",
          "Scratchpads do not use electricity",
          "SRAM cannot hold neural weights in caches",
        ],
        correctIndex: 0,
        explanation: "Tensor loops have completely known static access patterns ideally suited to double-buffered DMA scratchpads.",
        wrongReason: "Tag comparators and associative MUXing waste area/energy when access addresses are statically known.",
        chapterRef: "ch-04-memory-subsystems-and-cache",
      },
      {
        id: "soc-ch4-q4",
        type: "conceptual",
        prompt: "Why do SoCs with >8 compute clusters migrate from simple broadcast snooping to a Directory / Snoop Filter?",
        options: [
          "Broadcast snoops scale quadratically in fabric energy/bandwidth across every miss, whereas a directory queries ONLY cores actually caching that line",
          "Directories erase DRAM automatically",
          "Broadcast snooping violates Ohm's law",
        ],
        correctIndex: 0,
        explanation: "Filtering unnecessary snoop broadcasts preserves fabric bandwidth and power on multi-cluster SoCs.",
        wrongReason: "Directory coherence trades modest tag tracking memory for scalable low-traffic fabrics.",
        chapterRef: "ch-04-memory-subsystems-and-cache",
      },
      {
        id: "soc-ch4-q5",
        type: "application",
        prompt: "What hardware block translates virtual addresses used by an external DMA/GPU safely into physical DRAM addresses with IOMMU permission protection?",
        options: ["SMMU (System MMU)", "Wien Bridge", "7-Segment Decoder"],
        correctIndex: 0,
        explanation: "An SMMU protects memory isolation and enables scatter-gather virtual DMA buffers without contiguous physical allocation.",
        wrongReason: "Look up System Memory Management Unit (IOMMU/SMMU).",
        chapterRef: "ch-04-memory-subsystems-and-cache",
      },
    ],
    references: [
      "Sorin, D. J., Hill, M. D., & Wood, D. A. A Primer on Memory Consistency and Cache Coherence.",
      "Hennessy, J. L., & Patterson, D. A. Computer Architecture: A Quantitative Approach.",
    ],
    furtherExploration: "Proceed to Chapter 5 to wire all cores, caches, and peripherals together across scalable 2D Mesh Networks-on-Chip (NoCs).",
  },
  {
    id: "ch-05-on-chip-interconnects-and-commun",
    number: 5,
    title: "On-Chip Interconnects and Communication",
    readingMinutes: 16,
    badgeTitle: "NOC FABRIC ARCHITECT",
    introduction: {
      overview:
        "Shared buses saturate quickly once more than 4–8 masters compete for bandwidth, while full all-to-all crossbars explode quadratically in wire area O(N²). Scalable SoCs solve on-die communication with packet-switched 2D Mesh Networks-on-Chip (NoCs).",
      whyItMatters:
        "Interconnect wires already dominate dynamic power and critical-path delays at sub-7 nm; choosing crossbar vs. ring vs. 2D mesh determines bisection bandwidth, tail latency, and deadlock freedom.",
      realWorldConnection:
        "High-core-count server CPUs (Xeon/EPYC) and AI wafer/chiplet engines route coherent CHI cache flits over pipelined 2D Mesh NoCs using X-Y dimension-ordered wormhole routing.",
      prerequisites: "Chapter 2 AXI flow control and Course 04 Chapter 2 repeater wire delay.",
    },
    prerequisiteBridge:
      "Replaces Chapter 2's point-to-point bus links with multi-hop 2D Mesh NoC topology scaling, calculating bisection bandwidth and wormhole packet latency.",
    equationIds: ["SOC-NOC-001"],
    labPredictionPrompt:
      "Compute the bisection bandwidth and 4-hop wormhole latency of a 4 × 4 2D Mesh NoC carrying 256-bit (32 B) flits across 1.0 GHz links.",
    learningObjectives: [
      "Compare Shared Bus, Bi-directional Ring, Full Crossbar, and 2D Mesh topologies by scalability and wire complexity.",
      "Compute Bisection Bandwidth BW_bisect across the minimum link cut splitting a chip cleanly in half.",
      "Calculate Wormhole Packet Switching Latency T_pkt = H · t_router + (L_flits − 1) · t_cycle.",
      "Explain why X-Y Dimension-Ordered Routing guarantees cycle-free Deadlock Freedom in 2D meshes.",
    ],
    foundationalConcepts: [
      "Bisection Bandwidth (BW_bisect): minimum aggregate bandwidth across any cut splitting the network into two equal halves—measures worst-case cross-chip traffic capacity.",
      "Wormhole Flit Pipelining: splits large packets into link-width flits (header flit opens router switches, body/tail flits follow tightly pipelined cycle-by-cycle) without waiting to buffer whole packets per hop.",
      "X-Y Deadlock Avoidance: forcing every packet to route horizontally along X FIRST before turning vertically onto Y removes two cyclic turn combinations cleanly, proving deadlock-free routing.",
    ],
    detailedTheory: [
      {
        heading: "Topology Scaling: Bus, Crossbar, Ring, and 2D Mesh",
        body: "A single shared bus gives O(1) fixed bandwidth regardless of IP count. A full N × N crossbar delivers O(N) non-blocking bandwidth yet grows in area/wires as O(N²), stalling around N ≈ 12–16. A bidirectional ring scales linearly O(N) yet suffers O(N/4) average hops and flat O(1) bisection bandwidth. A k × k 2D Mesh places N = k² routers on regular rectilinear grid tiles matching 2D silicon cleanly: bisection cut crosses 2 k full-duplex links (k East + k West, or 2k unidirectional channels), growing bisection bandwidth gracefully as O(√N) while keeping point-to-point wires uniformly short!",
        assumptions: "Uncongested bidirectional 2D Mesh with pipeline stage delay t_router per hop and 1 flit/cycle link rate.",
      },
      {
        heading: "Wormhole Flit Latency and Deadlock Freedom",
        body: "Unlike store-and-forward routers (latency H · L_flits cycles!), Wormhole routing forwards the Header flit after t_router pipeline cycles at each of the H hops, while the remaining (L_flits − 1) body/tail flits stream directly behind at 1 cycle per flit: T_worm = H · t_router + (L_flits − 1) · t_cycle. To guarantee cyclic buffer dependency deadlocks never freeze the mesh, Turn-Model routing restricts turns—most famously X-Y routing, which forbids Y→X turns completely so no closed cycle can ever form.",
      },
    ],
    diagram: {
      kind: "soc-ppa",
      caption: "Figure 5.1 — 4 × 4 2D Mesh Network-on-Chip highlighting vertical bisection cut (4 bidirectional links) and X-Y wormhole path.",
    },
    equations: [
      {
        label: "2D Mesh Bisection Bandwidth & Wormhole Latency",
        latex: "\\text{BW}_{\\text{bisect}} = 2 k \\cdot \\left(\\frac{W_{\\text{flit}}}{8}\\right) f_{\\text{NoC}}, \\qquad T_{\\text{worm}} = H\\,t_{\\text{router}} + (L_{\\text{flits}} - 1)\\,t_{\\text{cycle}}",
        variables: [
          { symbol: "k", meaning: "Mesh dimension (k × k grid, bisection crosses k East + k West channels)", unit: "nodes" },
          { symbol: "W_{\\text{flit}}", meaning: "Link flit data width", unit: "bits" },
          { symbol: "H", meaning: "Manhattan hop count (|Δx| + |Δy| + 1 local)", unit: "hops" },
          { symbol: "L_{\\text{flits}}", meaning: "Packet length in flits", unit: "flits" },
        ],
      },
    ],
    derivationSteps: [
      "Count links crossing a vertical mid-die cut in a 4 × 4 mesh: 4 bidirectional links = 8 unidirectional 32 B/cycle links.",
      "Multiply 8 channels × 32 B × 1.0 GHz to obtain total cross-chip bisection bandwidth.",
      "Compute wormhole serialization latency for H = 4 router hops (t_router = 2 cycles) and L_flits = 5 flits (1 cycle/flit).",
    ],
    workedExample: {
      title: "4 × 4 2D Mesh NoC Bisection Bandwidth & Wormhole Delay",
      given: "A 4 × 4 (k = 4) 2D Mesh NoC operates at f_NoC = 1.00 GHz (t_cycle = 1.00 ns) with 256-bit (32 B) full-duplex links per edge and 2-cycle router pipeline (t_router = 2.00 ns). A 5-flit packet traverses H = 4 hops.",
      required: "Total cross-bisection bandwidth BW_bisect (GB/s) and uncongested wormhole packet delivery latency T_worm (ns).",
      formulaLatex: "\\text{BW}_{\\text{bisect}} = (2 \\times 4) \\cdot 32\\,\\text{B} \\cdot 1.0\\,\\text{GHz}, \\qquad T_{\\text{worm}} = 4(2.0) + (5 - 1)(1.0)",
      substitution: "Unidirectional cut channels = 4 East + 4 West = 8 channels;  T_worm = 8.0 ns + 4.0 ns",
      calculation: "BW_bisect = 8 × 32 × 1.0 = 256.0 GB/s;  T_worm = 12.0 ns (12 cycles)",
      finalAnswer: "BW_bisect = 256 GB/s,  Wormhole Latency = 12.0 ns (vs. 40 ns store-and-forward)",
      interpretation:
        "Wormhole flit pipelining cuts packet delivery latency over 3× compared to waiting for full 5-flit buffering at every intermediate hop, while keeping every link strictly local between adjacent tiles.",
    },
    applications: [
      "Virtual Channels (VCs) allocate separate coherence classes (Request, Response, Snoop) onto distinct physical buffer lanes over one physical wire to prevent protocol-level fetch-reply deadlocks.",
      "Frequency/Clock-Domain Crossing (CDC) bridges decouple local CPU DVFS clock islands cleanly from the shared NoC mesh clock.",
    ],
    commonMistakes: [
      "Routing Request and Reply cache-coherence messages onto the SAME Virtual Channel without sink guarantees (causes fatal protocol-level cyclic deadlock even under X-Y routing!).",
      "Forgetting both directions (Eastbound + Westbound = 2k unidirectional links) when computing full-duplex bisection bandwidth.",
    ],
    summary: [
      "2D Mesh NoCs align naturally with planar silicon grids, keeping wire hops short and scaling bisection bandwidth as O(√N).",
      "Wormhole switching pipelines flits across routers, while X-Y turn restrictions + separate coherence Virtual Channels guarantee deadlock freedom.",
    ],
    knowledgeCheck: [
      {
        id: "soc-ch5-q1",
        type: "numerical",
        prompt: "Under Store-and-Forward switching (buffers ALL 5 flits at every hop), what would total latency be for H = 4 hops if each flit takes 1 cycle and router arbitration adds 0 extra cycles?",
        options: ["20 cycles (4 × 5)", "9 cycles", "5 cycles"],
        correctIndex: 0,
        explanation: "Store-and-forward multiplies H × L_flits = 4 × 5 = 20 cycles instead of wormhole's additive H + L_flits − 1 = 8 cycles.",
        wrongReason: "Store-and-forward cannot start transmitting flit 0 out until flit 4 finishes arriving.",
        chapterRef: "ch-05-on-chip-interconnects-and-commun",
      },
      {
        id: "soc-ch5-q2",
        type: "conceptual",
        prompt: "Why does enforcing X-Y Dimension-Ordered Routing guarantee topological deadlock freedom inside a 2D mesh?",
        options: [
          "Eliminates Y→X turns completely, making cyclic buffer-dependency loops topologically impossible",
          "Doubles link width on vertical edges",
          "Drops congested packets automatically",
        ],
        correctIndex: 0,
        explanation: "By prohibiting packets from ever turning from Y back onto X, no clockwise or counter-clockwise 4-corner buffer cycle can close.",
        wrongReason: "Deadlock avoidance removes at least one turn from every potential cycle in the Channel Dependency Graph.",
        chapterRef: "ch-05-on-chip-interconnects-and-commun",
      },
      {
        id: "soc-ch5-q3",
        type: "mcq",
        prompt: "Why can an SoC coherent mesh STILL deadlock even when using strict X-Y physical routing if it has only ONE shared buffer queue?",
        options: [
          "Protocol deadlock: incoming Requests fill all buffers waiting for blocked outgoing Responses ahead of them in the same queue",
          "Because X-Y fails on square grids",
          "Because clocks run out of phase",
        ],
        correctIndex: 0,
        explanation: "Separate Virtual Channels (VCs) for Requests vs. Responses are mandatory so replies can always drain independently.",
        wrongReason: "Distinguish routing deadlock (fixed by X-Y) from message-class protocol deadlock (fixed by Virtual Channels).",
        chapterRef: "ch-05-on-chip-interconnects-and-commun",
      },
      {
        id: "soc-ch5-q4",
        type: "numerical",
        prompt: "In a 6 × 6 2D Mesh NoC with 16-byte unidirectional channels (both directions present on every grid edge) clocked at 1.5 GHz, what is total vertical bisection bandwidth?",
        options: ["288 GB/s", "144 GB/s", "48 GB/s"],
        correctIndex: 0,
        explanation: "2 × 6 = 12 unidirectional channels × 16 B × 1.5 GHz = 288 GB/s.",
        wrongReason: "Count 6 Eastbound + 6 Westbound links across the middle vertical cut.",
        chapterRef: "ch-05-on-chip-interconnects-and-commun",
      },
      {
        id: "soc-ch5-q5",
        type: "application",
        prompt: "Between a 16-port Full Crossbar and a 4 × 4 2D Mesh NoC, which handles 64 cores cleanly without unroutable quadratic wire congestion?",
        options: ["2D Mesh NoC (8 × 8)", "64 × 64 Single-Stage Crossbar", "Single 32-bit Shared Tristate Bus"],
        correctIndex: 0,
        explanation: "Crossbar wire area blows up as O(N²) at 64 ports, whereas an 8×8 mesh keeps local point-to-point tracks O(N).",
        wrongReason: "Large core counts mandate distributed mesh fabrics.",
        chapterRef: "ch-05-on-chip-interconnects-and-commun",
      },
    ],
    references: [
      "Dally, W. J., & Towles, B. Principles and Practices of Interconnection Networks.",
      "Jerger, N. E., Krishna, T., & Peh, L.-S. On-Chip Networks.",
    ],
    furtherExploration: "Proceed to Chapter 6 to integrate heterogeneous IP islands, clock/reset domains, and yield-resilient chiplet packaging.",
  },
];
