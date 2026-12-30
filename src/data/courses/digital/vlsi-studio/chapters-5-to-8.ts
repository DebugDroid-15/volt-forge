import { ChapterContent } from "@/types/learning";

export const VLSI_CHAPTERS_5_TO_8: ChapterContent[] = [
  {
    id: "ch-05-rtl-design-and-coding-practice",
    number: 5,
    title: "RTL Design and Coding Practices",
    readingMinutes: 16,
    badgeTitle: "PIPELINED RTL ARCHITECT",
    introduction: {
      overview:
        "Register-Transfer Level (RTL) design explicitly partitions synchronous logic into combinational transformation clouds separated by clocked register boundaries, enforcing strict blocking vs. non-blocking assignment rules to avoid simulation/synthesis mismatches.",
      whyItMatters:
        "Using blocking assignments (`=`) inside sequential `always @(posedge clk)` chains causes race conditions in simulation and collapses shift registers in hardware; meanwhile, balanced pipelining breaks long combinational bottlenecks.",
      realWorldConnection:
        "Superscalar microprocessors split single-cycle fetch-decode-execute-writeback paths into 12+ balanced pipeline stages specifically to push clock speeds from tens of MHz into multi-GHz operation.",
      prerequisites: "Chapter 4 Verilog constructs and Course 03 flip-flop setup timing.",
    },
    prerequisiteBridge:
      "Builds on Chapter 4 syntax and Course 03 Chapter 8 synchronous timing to enforce Cummings RTL coding rules and quantify pipeline throughput vs. latency.",
    equationIds: ["VLSI-PIPE-001"],
    labPredictionPrompt:
      "Calculate why splitting a 12 ns combinational datapath into 3 balanced pipeline stages gives ~2.7× throughput rather than an exact 3.0× speedup.",
    learningObjectives: [
      "Enforce the golden assignment rule: non-blocking (`<=`) for sequential `@(posedge clk)` blocks, blocking (`=`) for combinational `@(*)` blocks.",
      "Diagnose zero-time simulation race hazards when two sequential blocks read/write shared state with blocking `=`.",
      "Quantify throughput, latency, and register overhead when pipelining a long combinational block into K stages.",
      "Structure clean 3-process or 2-process Moore/Mealy RTL state machines with explicit reset defaults.",
    ],
    foundationalConcepts: [
      "Non-Blocking Evaluation (`<=`): schedules right-hand expressions concurrently at the clock edge and commits all left-hand outputs together at the end of the active timestep—matching physical master-slave D-FF hardware.",
      "Blocking Evaluation (`=`): updates variables immediately sequentially inside the block—matching combinational ripple flow inside `always @(*)`.",
      "Pipeline Latency vs. Throughput: K balanced stages add K − 1 register setup/clock-to-Q overheads (slightly raising latency), while shrinking period T_stage = T_comb/K + t_reg boosts throughput toward K×.",
    ],
    detailedTheory: [
      {
        heading: "Blocking vs. Non-Blocking Assignment Mechanics",
        body: "Consider two cascaded flip-flops `q1` and `q2` updating on `posedge clk`: writing `q1 = d; q2 = q1;` with blocking `=` forces `q2` to receive the brand-new `d` on the SAME clock cycle in software simulation—behaving like one flip-flop instead of a 2-stage shift register! Worse, split across two separate `always` blocks, the simulator order becomes nondeterministic. Writing `q1 <= d; q2 <= q1;` guarantees `q2` reads `q1`'s pre-clock value deterministically.",
        assumptions: "Single synchronous clock domain using IEEE event-scheduling queue.",
      },
      {
        heading: "Datapath Pipelining Performance Laws",
        body: "An unpipelined datapath of combinational delay T_comb plus one output register overhead t_reg (= t_cq + t_su) runs at maximum rate 1 / (T_comb + t_reg). Dividing T_comb cleanly into K equal slices inserts registers at every cut, yielding stage period T_pipe = T_comb/K + t_reg. Throughput rises to F_pipe = 1/T_pipe, while end-to-end latency for one input becomes K · T_pipe = T_comb + K · t_reg.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 5.1 — Unpipelined 1-stage datapath vs. 3-stage pipelined architecture trading small latency overhead for 2.7× clock frequency.",
    },
    equations: [
      {
        label: "K-Stage Pipeline Stage Period, Throughput & Latency",
        latex: "T_{\\text{pipe}} = \\frac{T_{\\text{comb}}}{K} + t_{\\text{reg}}, \\qquad \\text{Throughput} = \\frac{1}{T_{\\text{pipe}}}, \\qquad L_{\\text{total}} = K \\cdot T_{\\text{pipe}}",
        variables: [
          { symbol: "T_{\\text{comb}}", meaning: "Total unpipelined combinational logic delay", unit: "ns" },
          { symbol: "K", meaning: "Number of balanced pipeline stages", unit: "stages" },
          { symbol: "t_{\\text{reg}}", meaning: "Register sequencing overhead (t_cq + t_su)", unit: "ns" },
          { symbol: "L_{\\text{total}}", meaning: "End-to-end pipeline latency", unit: "ns" },
        ],
      },
    ],
    derivationSteps: [
      "Divide combinational critical path equally among K stages: T_comb / K per stage.",
      "Add flip-flop launch-plus-setup sequencing overhead t_reg = t_cq + t_su to find minimum clock period T_pipe.",
      "Compute throughput speedup = T_unpiped / T_pipe and total latency K · T_pipe.",
    ],
    workedExample: {
      title: "3-Stage MAC Pipeline Throughput and Latency Trade-Off",
      given: "Unpipelined combinational multiplier-adder has T_comb = 12.0 ns and register overhead t_reg = t_cq + t_su = 0.40 ns (unpipelined T_0 = 12.40 ns). Target K = 3 equal stages.",
      required: "Pipelined clock frequency F_pipe, speedup over unpipelined, and total end-to-end latency L_total.",
      formulaLatex: "T_{\\text{pipe}} = \\frac{12.0}{3} + 0.40, \\qquad F_{\\text{pipe}} = \\frac{1}{T_{\\text{pipe}}}",
      substitution: "T_pipe = 4.00 + 0.40 = 4.40 ns;  L_total = 3 × 4.40 ns",
      calculation: "F_pipe = 1 / 4.40 ns = 227.3 MHz (vs. 1 / 12.40 ns = 80.6 MHz);  Speedup = 12.40 / 4.40 = 2.82×;  L_total = 13.20 ns",
      finalAnswer: "F_pipe = 227.3 MHz (2.82× throughput),  Latency = 13.20 ns",
      interpretation:
        "Register overhead caps speedup below the ideal 3.0× ceiling and lengthens single-transaction latency by 0.80 ns while nearly tripling sustained data bandwidth.",
    },
    applications: [
      "Retiming automatically slides registers forward/backward across combinational gates during synthesis to balance stage delays without altering cycle behavior.",
      "Axi-Stream / valid-ready handshake wrappers isolate pipeline bubbles cleanly when downstream consumers stall.",
    ],
    commonMistakes: [
      "Mixing blocking (`=`) and non-blocking (`<=`) assignments to the same signal across different blocks.",
      "Expecting pipelining to reduce latency of a single isolated operation (it actually increases latency slightly due to extra flip-flop setup/t_cq overhead).",
    ],
    summary: [
      "Use `<=` strictly in sequential `@(posedge clk)` blocks and `=` strictly in combinational `@(*)` blocks.",
      "Pipelining divides critical combinational delay by K at the cost of per-stage flip-flop sequencing overhead.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch5-q1",
        type: "conceptual",
        prompt: "Which Verilog assignment style should be used inside `always @(posedge clk)` for sequential state registers?",
        options: [
          "Non-blocking assignments (`<=`)",
          "Blocking assignments (`=`)",
          "Continuous `assign` statements",
        ],
        correctIndex: 0,
        explanation: "Non-blocking `<=` updates all sequential flip-flop outputs simultaneously after evaluating all right-hand expressions.",
        wrongReason: "Blocking `=` inside sequential blocks creates simulator execution-order race conditions.",
        chapterRef: "ch-05-rtl-design-and-coding-practice",
      },
      {
        id: "vlsi-ch5-q2",
        type: "numerical",
        prompt: "A 20 ns combinational block is split into 4 equal pipeline stages with register overhead t_reg = 0.5 ns per stage. What is maximum clock frequency F_pipe?",
        options: ["181.8 MHz", "200.0 MHz", "50.0 MHz"],
        correctIndex: 0,
        explanation: "T_pipe = 20/4 + 0.5 = 5.5 ns → F_pipe = 1 / 5.5 ns = 181.8 MHz.",
        wrongReason: "Remember to include register overhead t_reg = 0.5 ns on top of the 5.0 ns stage delay.",
        chapterRef: "ch-05-rtl-design-and-coding-practice",
      },
      {
        id: "vlsi-ch5-q3",
        type: "mcq",
        prompt: "What happens if an RTL block executes `always @(posedge clk) begin a = b; c = a; end`?",
        options: [
          "`c` receives the NEW value of `b` on the very first clock edge instead of behaving as a 2-cycle shift register",
          "`c` receives `a` two cycles later",
          "Verilog converts `=` automatically to `<=`",
        ],
        correctIndex: 0,
        explanation: "Blocking `=` mutates `a` immediately before evaluating `c = a`, collapsing two registers into one.",
        wrongReason: "Only non-blocking `<=` preserves the old pre-clock value of `a` for `c`.",
        chapterRef: "ch-05-rtl-design-and-coding-practice",
      },
      {
        id: "vlsi-ch5-q4",
        type: "conceptual",
        prompt: "If you keep splitting a fixed combinational path into more and more tiny pipeline stages (K → ∞), what prevents infinite clock frequency?",
        options: [
          "Fixed flip-flop overhead t_cq + t_su + clock jitter imposes an upper floor T_pipe > t_reg",
          "Verilog caps clock rates at 100 MHz",
          "Silicon wires turn inductive above 5 stages",
        ],
        correctIndex: 0,
        explanation: "Even if T_comb/K → 0, each cycle still must pay flip-flop delay and clock skew/jitter.",
        wrongReason: "As stages approach flip-flop delay overhead, area/power explode for diminishing frequency returns.",
        chapterRef: "ch-05-rtl-design-and-coding-practice",
      },
      {
        id: "vlsi-ch5-q5",
        type: "application",
        prompt: "Why do synthesizable FSM modules assign default next-state and output values at the top of the combinational `always @(*)` block?",
        options: [
          "To guarantee every branch assigns every signal, preventing accidental latch inference and reducing verbose `else` boilerplate",
          "To force synchronous reset",
          "To double FSM operating frequency",
        ],
        correctIndex: 0,
        explanation: "Pre-assigning defaults ensures no path leaves a combinational output unassigned.",
        wrongReason: "Default pre-assignment is the cleanest defense against missing-branch latches.",
        chapterRef: "ch-05-rtl-design-and-coding-practice",
      },
    ],
    references: [
      "Cummings, C. E. Nonblocking Assignments in Verilog Synthesis, Coding Styles That Kill.",
      "Palnitkar, S. Verilog HDL: A Guide to Digital Design and Synthesis.",
    ],
    furtherExploration: "Proceed to Chapter 6 to verify RTL modules thoroughly via self-checking testbenches, assertions, and statistical coverage.",
  },
  {
    id: "ch-06-functional-verification-and-test",
    number: 6,
    title: "Functional Verification and Testbenches",
    readingMinutes: 15,
    badgeTitle: "VERIFICATION & ASSERTION ENGINEER",
    introduction: {
      overview:
        "A single functional bug escaping into an ASIC mask set costs millions in respins and months of delay. Functional verification harnesses self-checking testbenches, golden reference scoreboards, assertions, and coverage metrics to validate RTL before synthesis.",
      whyItMatters:
        "Verification typically consumes 60%–70% of modern SoC engineering effort; directed hand-written vectors alone miss subtle corner-case interactions across async protocols and pipeline hazards.",
      realWorldConnection:
        "SoC teams combine constrained-random stimulus (UVM), SystemVerilog Assertions (SVA), and formal equivalence checking so post-synthesis gate netlists match golden RTL 100%.",
      prerequisites: "Chapter 5 RTL design and combinational/sequential hardware behavior.",
    },
    prerequisiteBridge:
      "Validates Chapter 5 RTL modules before Chapter 7 synthesis, introducing quantitative probabilistic bug detection and code vs. functional coverage.",
    equationIds: ["VLSI-VERIF-001"],
    labPredictionPrompt:
      "Calculate how many independent random test cycles are needed to guarantee 99% detection confidence for a rare corner bug hitting on 0.2% of vectors.",
    learningObjectives: [
      "Structure self-checking Verilog testbenches with clock generators, reset tasks, stimulus drivers, and reference-model scoreboards.",
      "Distinguish code coverage (line, branch, toggle, FSM state) from functional coverage (protocol scenarios).",
      "Write temporal SystemVerilog Assertions (SVA) catching invalid handshakes or overflow states immediately in simulation.",
      "Calculate random test vector count K needed to hit target fault/bug detection confidence C = 1 − (1 − p)^K.",
    ],
    foundationalConcepts: [
      "Self-Checking Scoreboard: predicts expected outputs dynamically using a behavioral golden model instead of relying on manual waveform eyeballing.",
      "Code Coverage ≠ Verification Completeness: achieving 100% line coverage only proves every line ran—not that FIFO-full + simultaneous-read corner cases were exercised (Functional Coverage tracks those).",
      "Probabilistic Detection Confidence: if each random vector activates a corner defect with probability p, testing K independent vectors fails with probability (1 − p)^K.",
    ],
    detailedTheory: [
      {
        heading: "Anatomy of a Self-Checking Testbench",
        body: "Non-synthesizable testbench constructs (`initial`, `#delay`, `forever #5 clk = ~clk`, `$display`, `$finish`, `$fatal`) wrap the Device Under Test (DUT). Rather than forcing engineers to inspect thousands of waveform transitions visually, a reference predictor models expected behavior and compares against DUT pins on every clock edge. Any mismatch logs exact cycle timestamps and halts immediately.",
        assumptions: "Independent random test stimulus trials without stuck-loop bias.",
      },
      {
        heading: "Coverage Closure and Quantitative Vector Sizing",
        body: "Verification closes only when both structural code coverage and architectural functional coverpoints reach sign-off targets. If a rare state-machine bug triggers with single-vector probability p, probability of missing it across K independent trials is (1 − p)^K. Setting detection confidence C = 1 − (1 − p)^K yields K = ln(1 − C) / ln(1 − p). Meanwhile, Formal Equivalence Checking (LEC) mathematically proves a synthesized gate netlist equals its source RTL across ALL 2^N inputs without simulation.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 6.1 — Constrained-random stimulus, golden reference model, scoreboard, and assertion monitor loop.",
    },
    equations: [
      {
        label: "Probabilistic Detection Confidence & Required Vector Count",
        latex: "C = 1 - (1 - p)^K \\implies K = \\frac{\\ln(1 - C)}{\\ln(1 - p)}",
        variables: [
          { symbol: "C", meaning: "Target confidence of detecting bug/fault (e.g. 0.99)", unit: "probability" },
          { symbol: "p", meaning: "Single-vector detection probability", unit: "probability" },
          { symbol: "K", meaning: "Required independent random test vectors", unit: "vectors" },
        ],
      },
    ],
    derivationSteps: [
      "Compute probability of failing to expose the defect in one vector: 1 − p.",
      "Raise to power K for K independent trials: P(miss all) = (1 − p)^K.",
      "Solve 1 − (1 − p)^K = C by taking natural logarithms on both sides.",
    ],
    workedExample: {
      title: "Random Stimulus Vector Sizing for 99% Corner-Bug Confidence",
      given: "A constrained-random testbench exercises a corner-case FIFO wrap bug with single-vector hit probability p = 0.002 (0.2%). Target detection confidence C = 0.99 (99%).",
      required: "Minimum number of independent random test vectors K.",
      formulaLatex: "K = \\frac{\\ln(1 - 0.99)}{\\ln(1 - 0.002)}",
      substitution: "K = ln(0.01) / ln(0.998)",
      calculation: "ln(0.01) = −4.60517;  ln(0.998) = −0.0020020;  K = −4.60517 / −0.0020020 = 2300.3",
      finalAnswer: "K = 2,301 random test vectors",
      interpretation:
        "Even for a 0.2% event, simple 1/p = 500 vectors only achieves ~63% confidence; hitting 99% requires 4.6/p ≈ 2,301 vectors.",
    },
    applications: [
      "Formal Equivalence Checking (LEC) replaces billion-cycle gate-level regressions by proving RTL ≡ synthesized netlist mathematically via SAT/BDD solvers.",
      "SystemVerilog Assertions (`assert property (@(posedge clk) !(full && wr_en));`) catch protocol breaches at the exact offending cycle.",
    ],
    commonMistakes: [
      "Declaring verification 'done' based on 100% code line coverage while unexercised combinations (functional coverage) still contain bugs.",
      "Driving testbench stimulus changes right ON `posedge clk` instead of slightly offset or via `@(negedge clk)`/`<=`, creating delta-cycle testbench races.",
    ],
    summary: [
      "Self-checking scoreboards and temporal assertions automate regression testing far beyond manual waveform inspection.",
      "Reaching high detection confidence C for rare probability-p events demands K ≈ −ln(1 − C)/p vectors.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch6-q1",
        type: "numerical",
        prompt: "Using the approximation K ≈ 3/p for 95% confidence (ln(0.05) ≈ −3.0), roughly how many random vectors cover a bug of probability p = 0.001?",
        options: ["~3,000 vectors", "~1,000 vectors", "~95 vectors"],
        correctIndex: 0,
        explanation: "K = ln(0.05)/ln(0.999) ≈ 2995 ≈ 3,000 vectors.",
        wrongReason: "1/p gives only 1 − 1/e ≈ 63% detection probability.",
        chapterRef: "ch-06-functional-verification-and-test",
      },
      {
        id: "vlsi-ch6-q2",
        type: "conceptual",
        prompt: "Why can an RTL design have 100% line and toggle code coverage yet still ship with major functional bugs?",
        options: [
          "Line coverage shows every statement executed at least once, not that simultaneous edge-case combinations occurred together",
          "Line coverage ignores `wire` declarations",
          "Toggle coverage turns off assertions",
        ],
        correctIndex: 0,
        explanation: "Cross-product scenarios (e.g., FIFO empty + reset + burst write simultaneously) require explicit functional coverage models.",
        wrongReason: "Code coverage tracks structure exercised, whereas functional coverage tracks specification intent.",
        chapterRef: "ch-06-functional-verification-and-test",
      },
      {
        id: "vlsi-ch6-q3",
        type: "mcq",
        prompt: "What does Logic Equivalence Checking (LEC) verify cleanly without running millions of dynamic simulation cycles?",
        options: [
          "That two circuit netlists (e.g. RTL vs. post-synthesis gate netlist) implement identical Boolean functions at every register/output boundary",
          "Maximum GHz clock frequency on silicon",
          "Copper electromigration lifetime",
        ],
        correctIndex: 0,
        explanation: "LEC compares Boolean cones between matching cutpoints using formal mathematical SAT/BDD engines.",
        wrongReason: "Timing and electromigration are checked by STA and reliability tools, not Boolean LEC.",
        chapterRef: "ch-06-functional-verification-and-test",
      },
      {
        id: "vlsi-ch6-q4",
        type: "conceptual",
        prompt: "Why should testbench stimulus signals be driven away from the active `posedge clk` (e.g., at `negedge clk` or via non-blocking `<=`)?",
        options: [
          "To prevent zero-time delta-cycle race conditions between stimulus updating and DUT sampling",
          "Flip-flops only sample on negative edges",
          "Verilog forbids `@(posedge clk)` inside testbenches",
        ],
        correctIndex: 0,
        explanation: "Driving stimulus asynchronously away from the sampling edge gives clean deterministic pre-edge setup timing.",
        wrongReason: "Avoid competing zero-delay procedural updates on the exact sampling timestamp.",
        chapterRef: "ch-06-functional-verification-and-test",
      },
      {
        id: "vlsi-ch6-q5",
        type: "application",
        prompt: "Which tool executes inside a testbench to flag an illegal bus condition (e.g., `grant0 && grant1` both high) the instant it occurs?",
        options: ["Immediate/Concurrent Assertion", "DRC antenna checker", "Solder bump router"],
        correctIndex: 0,
        explanation: "Assertions continuously monitor design invariants every cycle during simulation or formal proof.",
        wrongReason: "DRC checks physical mask geometry rules, not RTL signal invariants.",
        chapterRef: "ch-06-functional-verification-and-test",
      },
    ],
    references: [
      "Bergeron, J. Writing Testbenches: Functional Verification of HDL Models.",
      "Palnitkar, S. Verilog HDL: A Guide to Digital Design and Synthesis.",
    ],
    furtherExploration: "Proceed to Chapter 7 to synthesize verified Verilog RTL into area- and delay-optimized standard-cell netlists.",
  },
  {
    id: "ch-07-logic-synthesis-and-technology-m",
    number: 7,
    title: "Logic Synthesis and Technology Mapping",
    readingMinutes: 16,
    badgeTitle: "SYNTHESIS & MAPPING ENGINEER",
    introduction: {
      overview:
        "Logic synthesis translates verified behavioral Verilog RTL into a structural gate-level netlist mapped onto a foundry's physical standard-cell `.lib` library under user timing constraints (`.sdc`).",
      whyItMatters:
        "Synthesis determines cell drive strengths, Boolean sharing across modules, and whether timing budgets close cleanly before physical floorplanning even begins.",
      realWorldConnection:
        "Foundry `.lib` files store pre-characterized 2D Non-Linear Delay Model (NLDM) lookup tables indexed by input transition slew and output load capacitance C_load.",
      prerequisites: "Chapter 5 RTL design and Chapter 3 Logical Effort / drive strength.",
    },
    prerequisiteBridge:
      "Connects Chapter 5 RTL and Chapter 6 verified modules into foundry `.lib` NLDM delay lookup, SDC timing constraints, and cell drive-strength selection.",
    equationIds: ["VLSI-SYN-001"],
    labPredictionPrompt:
      "Determine when upgrading a driving standard cell from `X1` to `X4` speeds up a stage vs. when it slows down the preceding driver.",
    learningObjectives: [
      "Trace the three synthesis stages: Elaboration/Translation, Technology-Independent Optimization, and Technology Mapping.",
      "Interpret foundry `.lib` 2D NLDM lookup tables (input slew × output capacitive load) and linear slew-load approximations.",
      "Specify Synopsys Design Constraints (`.sdc`): `create_clock`, `set_input_delay`, `set_output_delay`, and `set_false_path`.",
      "Evaluate the area/capacitance/delay trade-off when upsizing cells from `X1` to `X4`.",
    ],
    foundationalConcepts: [
      "Technology-Independent Optimization: factors shared sub-expressions and flattens/structures Boolean trees cleanly before committing to specific gates.",
      "NLDM Delay Lookup: each cell timing arc reports delay = f(input_slew, C_load) and output_slew = g(input_slew, C_load).",
      "Drive-Strength Trade-off: an `X4` cell cuts output drive slope k by ~4× (speeding heavy loads), while quadrupling its own input pin capacitance C_in seen by the previous stage.",
    ],
    detailedTheory: [
      {
        heading: "From Generic GTECH Logic to Standard-Cell Libraries",
        body: "First, elaboration parses parameterized RTL, infers registers/MUXes/adders, and removes dead unreachable branches. Next, Boolean optimizers restructure AND-Inverter Graphs (AIGs) to minimize literal count or logic depth. Finally, technology mapping covers the AIG using actual standard cells (`NAND2_X1`, `AOI21_X2`, `SDFF_X1`) constrained by `.sdc` clock definitions so every critical path clears its target cycle time.",
        assumptions: "Simplified linear NLDM pin-to-pin delay model t_gate = d_0 + R_drive · C_load at fixed input slew.",
      },
      {
        heading: "Constraint-Driven Sizing and SDC Accuracy",
        body: "Missing or wrong `.sdc` constraints mislead synthesis horribly: omitting `set_input_delay` makes the tool assume primary inputs arrive at t = 0 ns, while failing to mark false paths (`set_false_path`) forces synthesis to burn huge upsized `X8` gates optimizing static configuration bits that never toggle at speed.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 7.1 — Logic synthesis pipeline: RTL + `.lib` + `.sdc` feeding AIG optimization and technology-mapped gate netlist.",
    },
    equations: [
      {
        label: "Linearized Cell Delay Model Across Drive Strengths",
        latex: "t_{\\text{cell}} = d_0 + k_{\\text{drive}} \\cdot C_{\\text{load}}, \\qquad C_{in,\\text{X}m} \\approx m \\cdot C_{in,\\text{X1}}",
        variables: [
          { symbol: "d_0", meaning: "Intrinsic unloaded cell delay", unit: "ps" },
          { symbol: "k_{\\text{drive}}", meaning: "Output load resistance slope (∝ 1/drive)", unit: "ps/fF" },
          { symbol: "C_{\\text{load}}", meaning: "Total fan-out plus wire capacitance", unit: "fF" },
          { symbol: "m", meaning: "Standard-cell drive multiplier (X1, X2, X4)", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate linearized cell delay for candidate drive strength X1: t_X1 = d_0,1 + k_1 · C_load.",
      "Evaluate candidate X4: t_X4 = d_0,4 + k_4 · C_load.",
      "Compute net speedup and compare against added input capacitance load ΔC_in = C_in,X4 − C_in,X1 imposed upstream.",
    ],
    workedExample: {
      title: "Standard-Cell Drive-Strength Selection (`NAND2_X1` vs `NAND2_X4`)",
      given: "From `.lib`: `NAND2_X1` has C_in = 2.0 fF, d_0 = 28 ps, k = 4.0 ps/fF; `NAND2_X4` has C_in = 8.0 fF, d_0 = 32 ps, k = 1.0 ps/fF. Driven load C_load = 40 fF.",
      required: "Stage delays t_X1 and t_X4, speedup factor, and crossover load C_cross above which X4 beats X1.",
      formulaLatex: "t_{\\text{X1}} = 28 + 4.0\\,C_{\\text{load}}, \\qquad t_{\\text{X4}} = 32 + 1.0\\,C_{\\text{load}}",
      substitution: "At 40 fF: t_X1 = 28 + 4.0(40);  t_X4 = 32 + 1.0(40);  Crossover: 28 + 4 C = 32 + 1 C",
      calculation: "t_X1 = 188 ps;  t_X4 = 72 ps (2.61× faster);  3 C_cross = 4 → C_cross = 1.33 fF",
      finalAnswer: "X1: 188 ps,  X4: 72 ps (2.61× faster),  Crossover = 1.33 fF",
      interpretation:
        "On a heavy 40 fF load, `NAND2_X4` slashes delay by 116 ps; however, synthesis avoids using X4 on tiny local fanouts because its 8 fF input pin slows down the preceding gate.",
    },
    applications: [
      "Physically-aware synthesis estimates wire capacitance from rough placement floorplans rather than optimistic zero-wireload tables.",
      "Scan-chain insertion swaps plain DFFs into muxed Scan-FFs (`SDFF`) during synthesis for manufacturing ATPG testing.",
    ],
    commonMistakes: [
      "Upsizing every gate to X8 globally—inflating total chip area, leakage power, and upstream pin loading without faster critical paths.",
      "Using unphysical wire-load models in deep-submicron nodes without physical placement guidance.",
    ],
    summary: [
      "Synthesis turns RTL, `.lib` cell characterization, and `.sdc` timing targets into a physically sized standard-cell netlist.",
      "Upsizing a cell lowers output drive delay k·C_load at the cost of higher area, leakage, and upstream pin capacitance.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch7-q1",
        type: "numerical",
        prompt: "Using `INV_X2` with d_0 = 20 ps and k = 2.5 ps/fF driving C_load = 24 fF, what is the linearized cell delay?",
        options: ["80 ps", "60 ps", "44 ps"],
        correctIndex: 0,
        explanation: "t = 20 + 2.5 × 24 = 20 + 60 = 80 ps.",
        wrongReason: "Sum both intrinsic delay d_0 and capacitive ramp k·C_load.",
        chapterRef: "ch-07-logic-synthesis-and-technology-m",
      },
      {
        id: "vlsi-ch7-q2",
        type: "conceptual",
        prompt: "What two axes index a standard foundry `.lib` Non-Linear Delay Model (NLDM) lookup table?",
        options: [
          "Input transition time (slew) and total output capacitive load",
          "Die width and wafer diameter",
          "Copper thickness and clock frequency",
        ],
        correctIndex: 0,
        explanation: "Slow rising input waveforms trigger later switching thresholds, so delay depends strongly on both input slew and output load.",
        wrongReason: "NLDM characterizes cell timing purely from electrical boundary waveforms (input slew, C_load).",
        chapterRef: "ch-07-logic-synthesis-and-technology-m",
      },
      {
        id: "vlsi-ch7-q3",
        type: "mcq",
        prompt: "Which `.sdc` command instructs synthesis/STA NOT to waste area optimizing a static configuration signal crossing clock domains?",
        options: ["`set_false_path`", "`create_clock`", "`set_max_delay 0`"],
        correctIndex: 0,
        explanation: "`set_false_path` marks timing arcs that are functionally inactive or safely asynchronous.",
        wrongReason: "`set_max_delay 0` would actually force the optimizer to work maximally hard!",
        chapterRef: "ch-07-logic-synthesis-and-technology-m",
      },
      {
        id: "vlsi-ch7-q4",
        type: "conceptual",
        prompt: "Why does replacing a small `X1` gate on a lightly loaded node (C_load = 1 fF) with an `X8` cell harm overall path delay?",
        options: [
          "Upstream stages slow down heavily driving the 8× larger input capacitance while the `X8` gains almost nothing on 1 fF",
          "`X8` cells always invert logic",
          "`X8` cells cannot connect to Metal 1",
        ],
        correctIndex: 0,
        explanation: "Higher intrinsic parasitic C_in and upstream loading overwhelm negligible fanout savings.",
        wrongReason: "Cell drive strength must match downstream load capacitance rather than blindly maxing out.",
        chapterRef: "ch-07-logic-synthesis-and-technology-m",
      },
      {
        id: "vlsi-ch7-q5",
        type: "application",
        prompt: "Why do synthesis tools replace normal flip-flops with muxed Scan Flip-Flops (`SDFF`) late in synthesis?",
        options: [
          "To link all registers into a serial shift chain for post-silicon wafer fault testing (ATPG)",
          "To double the clock frequency",
          "To remove reset pins",
        ],
        correctIndex: 0,
        explanation: "Scan chains allow external testers to shift arbitrary internal chip states in and out for manufacturing defect screening.",
        wrongReason: "Scan insertion improves test observability/controllability (covered in LAB-20).",
        chapterRef: "ch-07-logic-synthesis-and-technology-m",
      },
    ],
    references: [
      "Bhatnagar, H. Advanced ASIC Chip Synthesis.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design: A Circuits and Systems Perspective.",
    ],
    furtherExploration: "Proceed to Chapter 8 to enter Physical Design: die floorplanning, core utilization, macro placement, and IR-drop power meshes.",
  },
  {
    id: "ch-08-floorplanning-and-power-planning",
    number: 8,
    title: "Floorplanning and Power Planning",
    readingMinutes: 16,
    badgeTitle: "PHYSICAL FLOORPLAN ARCHITECT",
    introduction: {
      overview:
        "Floorplanning transforms an unplaced gate netlist into physical silicon geometry: setting die size, placing large SRAM/analog hard macros, locating I/O pads, and engineering low-resistance VDD/GND power meshes.",
      whyItMatters:
        "A flawed floorplan causes severe routing congestion or excessive IR voltage droop, forcing full physical design restarts weeks later; good utilization headroom leaves room for clock buffers and timing closure.",
      realWorldConnection:
        "Multi-ampere SoC cores rely on stacked power rings and dense upper-metal VDD/VSS grids (PDN) to hold transient IR drop below ~5% of supply voltage.",
      prerequisites: "Chapter 7 synthesized cell area and Course 01 BEOL metal resistance.",
    },
    prerequisiteBridge:
      "Takes Chapter 7's synthesized gate area into physical chip planning, balancing utilization headroom against Chapter 9 routing congestion and PDN IR-drop.",
    equationIds: ["VLSI-FP-001"],
    labPredictionPrompt:
      "Calculate how much total core area must be budgeted for 3.2 mm² of standard cells if target initial utilization must stay at 72%.",
    learningObjectives: [
      "Determine core area from total standard-cell area, macro areas, and target utilization headroom u.",
      "Follow macro placement best practices: peripheral anchoring, keepout halos, and pin-facing alignment.",
      "Design Power Distribution Networks (PDN) using core rings, power stripes, and stacked via arrays.",
      "Calculate static supply IR voltage drop ΔV_IR = I · R_grid and understand its slow-down effect on gate delay.",
    ],
    foundationalConcepts: [
      "Core Utilization (u = A_std / A_core_avail): starting around 65%–75% reserves empty space for clock-tree synthesis (CTS) buffers, scan reordering, and hold-fix delay cells.",
      "Macro Keepout Halos: empty channels around SRAMs prevent standard cells from crowding right against macro pins and blocking routing tracks.",
      "Supply IR Droop: current I drawn through finite grid resistance R_PDN drops local gate supply to VDD − ΔV_IR, degrading transistor overdrive and violating setup timing.",
    ],
    detailedTheory: [
      {
        heading: "Die Sizing, Aspect Ratio, and Macro Anchoring",
        body: "Core area equals (A_std / u_target) + A_macros + A_halos. Setting aspect ratio W/H (1.0 square minimizes average Manhattan wirelength unless rectangular bus interfaces dictate otherwise) defines the core boundary, wrapped by power rings and an outer I/O pad ring. Large hard macros (SRAM banks, PLLs, PHYs) should sit neatly along die edges with pins facing inward toward the standard-cell ocean, leaving one wide central uninterrupted cell area rather than tiny pinched channels.",
        assumptions: "Uniform lumped power grid resistance R_grid for static IR drop estimation.",
      },
      {
        heading: "Power Grid Design and IR-Drop Timing Impact",
        body: "Because standard-cell M1 rails are narrow and resistive, wide upper-metal vertical and horizontal stripes drop down through stacked via pillars every few dozen micrometers to feed M1 continuously. Static IR drop ΔV_IR = I_avg · R_grid reduces effective supply rail on both VDD and GND ('ground bounce'), eroding timing margins and forcing tighter clock periods.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 8.1 — Floorplan layout showing outer I/O pad ring, VDD/VSS power rings/stripes, anchored SRAM macros, and standard-cell core.",
    },
    equations: [
      {
        label: "Core Area Utilization & Static Power Grid IR Drop",
        latex: "A_{\\text{core}} = \\frac{A_{\\text{std}}}{u} + A_{\\text{macros}}, \\qquad \\Delta V_{IR} = I_{\\text{core}} \\cdot R_{\\text{grid}}",
        variables: [
          { symbol: "A_{\\text{std}}", meaning: "Summed area of all synthesized standard cells", unit: "mm²" },
          { symbol: "u", meaning: "Target standard-cell core utilization (0.65–0.75)", unit: "fraction" },
          { symbol: "I_{\\text{core}}", meaning: "Active core supply current", unit: "A" },
          { symbol: "R_{\\text{grid}}", meaning: "Effective power distribution network resistance", unit: "Ω" },
        ],
      },
    ],
    derivationSteps: [
      "Divide netlist standard-cell area A_std by allowable initial utilization u to reserve ~25–35% whitespace for CTS and ECO timing fixes.",
      "Add area of hard SRAM/analog macros and perimeter keepout halos.",
      "Multiply peak/effective current draw I_core by equivalent PDN resistance R_grid to verify ΔV_IR / VDD meets power-integrity specs (≤ 5%).",
    ],
    workedExample: {
      title: "Core Die Sizing and Supply IR-Drop Verification",
      given: "Synthesized netlist has A_std = 3.20 mm², SRAM macros occupy A_macros = 1.15 mm², target utilization u = 0.72. Core rail VDD = 1.00 V draws I_core = 2.50 A across effective mesh resistance R_grid = 14 mΩ.",
      required: "Required core area A_core and percentage IR voltage drop ΔV_IR / VDD.",
      formulaLatex: "A_{\\text{core}} = \\frac{3.20}{0.72} + 1.15, \\qquad \\Delta V_{IR} = 2.50 \\times 0.014",
      substitution: "A_std_region = 3.20 / 0.72 = 4.444 mm²;  ΔV_IR = 2.50 × 0.014 V",
      calculation: "A_core = 4.444 + 1.15 = 5.594 mm² (≈ 2.37 mm × 2.37 mm);  ΔV_IR = 0.035 V = 35 mV (3.5% of 1.00 V)",
      finalAnswer: "A_core = 5.59 mm²,  ΔV_IR = 35 mV (3.5% drop, passes ≤ 5% target)",
      interpretation:
        "Reserving 1.24 mm² of whitespace accommodates clock trees and buffers without congestion, while 3.5% IR drop leaves healthy transistor overdrive.",
    },
    applications: [
      "Flip-chip C4 solder bump arrays distribute power directly across the center of high-power GPUs rather than feeding solely from perimeter bond wires.",
      "Decoupling capacitor ('decap') filler cells tucked into spare core whitespace suppress dynamic L·(dI/dt) voltage droop spikes.",
    ],
    commonMistakes: [
      "Floorplanning at 95% initial utilization—leaving zero space for clock buffers, hold buffers, or routing detours.",
      "Placing two large SRAM blocks close enough to create a narrow standard-cell notch with inaccessible pins.",
    ],
    summary: [
      "Sound floorplans budget 65–75% initial utilization and anchor macros cleanly along the perimeter with wide pin corridors.",
      "Dense multi-layer power grids and decoupling capacitors keep IR droop well below 5% of VDD.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch8-q1",
        type: "numerical",
        prompt: "If standard cells total 1.40 mm² and target initial utilization is 0.70 (no macros), how large should the standard-cell core box be?",
        options: ["2.00 mm²", "0.98 mm²", "1.40 mm²"],
        correctIndex: 0,
        explanation: "A_core = A_std / u = 1.40 / 0.70 = 2.00 mm².",
        wrongReason: "Divide cell area by utilization (not multiply).",
        chapterRef: "ch-08-floorplanning-and-power-planning",
      },
      {
        id: "vlsi-ch8-q2",
        type: "conceptual",
        prompt: "Why do physical designers intentionally leave 25%–35% empty whitespace in the core floorplan before placement?",
        options: [
          "To reserve room for clock-tree synthesis (CTS) buffers, upsized timing cells, hold-fix buffers, and routing tracks",
          "To reduce wafer diameter",
          "Silicon oxide grows only in whitespace",
        ],
        correctIndex: 0,
        explanation: "CTS and post-route timing closure routinely add 10%–20% extra cell area after synthesis.",
        wrongReason: "Zero whitespace causes impossible routing congestion and unclosable timing.",
        chapterRef: "ch-08-floorplanning-and-power-planning",
      },
      {
        id: "vlsi-ch8-q3",
        type: "mcq",
        prompt: "Where should large hard SRAM macros typically be placed during chip floorplanning?",
        options: [
          "Anchored along core boundaries with pin edges facing inward toward the main standard-cell region",
          "Scattered randomly in the exact center breaking the core into small islands",
          "Stacked directly atop Metal 10",
        ],
        correctIndex: 0,
        explanation: "Edge-anchored macros preserve one large, contiguous, congestion-free core ocean for standard cells.",
        wrongReason: "Center-scattered macros fragment global routing paths and starve internal corners of power.",
        chapterRef: "ch-08-floorplanning-and-power-planning",
      },
      {
        id: "vlsi-ch8-q4",
        type: "conceptual",
        prompt: "How does excessive VDD IR drop hurt chip maximum operating frequency?",
        options: [
          "Lower local supply voltage cuts transistor overdrive (VGS − Vth), slowing gate switching and causing setup failures",
          "IR drop reduces clock period magically",
          "IR drop increases copper conductivity",
        ],
        correctIndex: 0,
        explanation: "Gate delay scales roughly as VDD / (VDD − Vth)²; sagging supply slows critical combinational paths.",
        wrongReason: "Always account for worst-case IR supply droop inside STA signoff corners.",
        chapterRef: "ch-08-floorplanning-and-power-planning",
      },
      {
        id: "vlsi-ch8-q5",
        type: "application",
        prompt: "What is the role of 'decap' filler cells inserted into unused floorplan gaps?",
        options: [
          "Act as local on-die charge reservoirs supplying high-frequency switching current spikes to limit dynamic droop",
          "Connect clock pins to GND",
          "Act as optical alignment marks",
        ],
        correctIndex: 0,
        explanation: "On-chip MOS decoupling capacitors supply rapid instantaneous dI/dt charge before package inductance responds.",
        wrongReason: "Static IR drop depends on R_grid; dynamic L(dI/dt) droop requires nearby decap capacitance.",
        chapterRef: "ch-08-floorplanning-and-power-planning",
      },
    ],
    references: [
      "Kahng, A. B., Lienig, J., Markov, I. L., & Hu, J. VLSI Physical Design: From Graph Partitioning to Timing Closure.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design.",
    ],
    furtherExploration: "Proceed to Chapter 9 to place millions of standard cells onto legal rows, synthesize balanced clock trees, and route multi-layer copper tracks.",
  },
];
