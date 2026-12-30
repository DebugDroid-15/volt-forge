import { ChapterContent } from "@/types/learning";

export const DIGITAL_LOGIC_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-adders-subtractors-and-multipl",
    number: 6,
    title: "Adders, Subtractors and Multiplexers",
    readingMinutes: 17,
    badgeTitle: "DATAPATH ARITHMETIC ENGINEER",
    introduction: {
      overview:
        "Arithmetic logic units rely on cascaded Full Adders for binary addition/subtraction and Multiplexers (MUX) for hardware data routing and universal lookup-based function synthesis.",
      whyItMatters:
        "A naive 64-bit Ripple-Carry Adder forces signals sequentially across 64 carry stages, throttling processor clock speed unless Carry-Lookahead prefix networks compute carries in parallel.",
      realWorldConnection:
        "Every FPGA logic fabric (LUT4/LUT6) implements arbitrary Boolean equations internally as SRAM-backed multiplexer trees using Shannon expansion.",
      prerequisites: "Chapter 1 two's-complement subtraction and Chapter 3 XOR/AND gates.",
    },
    prerequisiteBridge:
      "Applies Chapter 1 two's-complement negation and Chapter 5 critical-path timing to fast Carry-Lookahead adders and Shannon MUX synthesis.",
    equationIds: ["DIG-ADD-001"],
    labPredictionPrompt:
      "Calculate how much faster a 16-bit Carry-Lookahead Adder computes its MSB sum compared to chaining 16 ripple-carry Full Adders.",
    learningObjectives: [
      "Derive Half Adder and Full Adder Boolean equations (Sum, Cout) and build unified two's-complement Adder/Subtractor units.",
      "Compare linear O(N) Ripple-Carry Adder delay against logarithmic O(log N) Carry-Lookahead (CLA) prefix generation.",
      "Use Generate (G_i = A_i B_i) and Propagate (P_i = A_i ⊕ B_i) signals to unwrap multi-bit carry recursion.",
      "Apply Shannon Expansion F = S̄ F_0 + S F_1 to synthesize any N-variable logic function on a 2^(N−1):1 Multiplexer.",
    ],
    foundationalConcepts: [
      "Full Adder Equations: S_i = A_i ⊕ B_i ⊕ C_i;  C_(i+1) = A_i B_i + (A_i ⊕ B_i) C_i = G_i + P_i C_i.",
      "Unified Adder/Subtractor: feeding B_i ⊕ SUB alongside C_0 = SUB computes A + B when SUB = 0 and A + (~B + 1) = A − B when SUB = 1.",
      "Shannon Expansion: factoring any control variable out partitions a truth table cleanly across the data inputs of a multiplexer.",
    ],
    detailedTheory: [
      {
        heading: "Ripple-Carry Delay Bottleneck vs. Carry-Lookahead",
        body: "Chaining N Full Adders forces worst-case carry C_0 → C_N to ripple through N stages, yielding linear delay T_RCA = (N − 1) t_carry + max(t_carry, t_sum). Carry-Lookahead eliminates waiting by rewriting C_(i+1) = G_i + P_i C_i and expanding recursively: C_1 = G_0 + P_0 C_0, C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0, etc. Hierarchical 4-bit CLA blocks achieve logarithmic delay scaling.",
        assumptions: "Static combinational CMOS gates with bounded fan-in (typically 4-bit group CLA blocks cascaded hierarchically).",
      },
      {
        heading: "Multiplexers as Universal Logic Generators",
        body: "An M:1 MUX selects 1 of M inputs using log2(M) select lines: Y = ∑ S_k D_k. Because an 8:1 MUX naturally enumerates all 8 minterms of 3 select bits, tying each D_k directly to '0' or '1' executes any 3-variable function. Applying Shannon decomposition to a 4-variable function F(A,B,C,D) lets the 4th variable D (or D̄, 0, 1) drive the 8 inputs of an 8:1 MUX, cutting MUX size in half.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 6.1 — 4-bit Carry-Lookahead Generate/Propagate network and Shannon 4:1 MUX function realization.",
    },
    equations: [
      {
        label: "CLA Carry Recursion & Ripple Worst-Case Delay",
        latex: "G_i = A_i B_i, \\quad P_i = A_i \\oplus B_i, \\quad C_{i+1} = G_i + P_i C_i, \\qquad T_{RCA} = (N-1)t_{carry} + t_{sum}",
        variables: [
          { symbol: "G_i, P_i", meaning: "Bitwise carry generate and propagate signals", unit: "logic {0,1}" },
          { symbol: "t_{carry}", meaning: "Carry-in to carry-out delay per Full Adder", unit: "ps" },
          { symbol: "N", meaning: "Adder operand bit width", unit: "bits" },
        ],
      },
    ],
    derivationSteps: [
      "Factor Full Adder carry-out C_(i+1) = A_i B_i + (A_i ⊕ B_i)C_i into generate G_i and propagate P_i.",
      "Substitute C_1 = G_0 + P_0 C_0 into C_2 = G_1 + P_1 C_1 to express every bit carry solely from primary inputs A, B, and C_0 in two logic levels.",
      "For an N-bit RCA, sum (N − 1) carry hops plus final stage sum delay t_sum (or final carry hop if t_carry > t_sum).",
    ],
    workedExample: {
      title: "16-Bit Ripple-Carry Delay vs. 2-Level CLA Speedup",
      given: "Full Adder stage has t_carry = 180 ps, t_sum = 220 ps; a 16-bit hierarchical CLA achieves total delay T_CLA = 640 ps.",
      required: "16-bit Ripple-Carry Adder worst-case delay T_RCA and speedup factor achieved by the CLA.",
      formulaLatex: "T_{RCA} = (16 - 1)\\cdot t_{carry} + t_{sum}, \\qquad \\text{Speedup} = \\frac{T_{RCA}}{T_{CLA}}",
      substitution: "T_RCA = 15 × 180 ps + 220 ps",
      calculation: "T_RCA = 2700 + 220 = 2920 ps (2.92 ns);  Speedup = 2920 / 640 = 4.56×",
      finalAnswer: "T_RCA = 2.92 ns,  CLA Speedup = 4.56×",
      interpretation:
        "Even at 16 bits, parallel Generate/Propagate prefix trees boost maximum ALU clock speed by over 4.5×.",
    },
    applications: [
      "Carry-Select Adders precompute both C_in = 0 and C_in = 1 upper sums in parallel and pick the valid branch via fast MUX.",
      "FPGAs map every 4-input Boolean logic cone onto a 16:1 MUX backed by 16 configuration SRAM bits.",
    ],
    commonMistakes: [
      "Confusing P_i = A_i + B_i (used inside fast carry circuits where G_i covers A=B=1) vs. P_i = A_i ⊕ B_i needed cleanly for S_i = P_i ⊕ C_i.",
      "Using N · t_sum instead of (N − 1) t_carry + t_sum for RCA critical path.",
    ],
    summary: [
      "Two's-complement Adder/Subtractors need only XOR gates on B and C_0 = SUB to unify addition and subtraction.",
      "Carry-Lookahead Generate/Propagate logic breaks the linear carry ripple bottleneck, while Shannon expansion turns MUXs into universal logic fabrics.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch6-q1",
        type: "numerical",
        prompt: "What is the worst-case delay of an 8-bit Ripple-Carry Adder if t_carry = 150 ps and t_sum = 200 ps?",
        options: ["1250 ps", "1600 ps", "1200 ps"],
        correctIndex: 0,
        explanation: "T_RCA = (8 − 1) × 150 + 200 = 1050 + 200 = 1250 ps.",
        wrongReason: "Only the final MSB stage needs t_sum; intermediate 7 stages propagate via t_carry.",
        chapterRef: "ch-06-adders-subtractors-and-multipl",
      },
      {
        id: "dig-ch6-q2",
        type: "conceptual",
        prompt: "In a Carry-Lookahead Adder, what does G_i = 1 signify physically at bit position i?",
        options: [
          "Both A_i and B_i are 1, guaranteeing a carry-out regardless of incoming C_i",
          "Incoming carry C_i passes straight through when A_i ≠ B_i",
          "No carry can ever exit bit i",
        ],
        correctIndex: 0,
        explanation: "Generate G_i = A_i · B_i creates a brand new carry-out unconditionally when both inputs are 1.",
        wrongReason: "Passing an incoming carry forward when A_i ≠ B_i is Propagate P_i, not Generate G_i.",
        chapterRef: "ch-06-adders-subtractors-and-multipl",
      },
      {
        id: "dig-ch6-q3",
        type: "mcq",
        prompt: "How does a unified Adder/Subtractor compute A − B using a standard Ripple-Carry Adder?",
        options: [
          "Invert every B bit with B_i ⊕ 1 and set initial carry-in C_0 = 1",
          "Invert every A bit and set C_0 = 0",
          "Drop the carry-out bit into the MSB",
        ],
        correctIndex: 0,
        explanation: "Adding A + (~B) + 1 executes exact two's-complement A + (−B).",
        wrongReason: "Remember −B = (~B) + 1 requires both bitwise inversion and C_0 = 1.",
        chapterRef: "ch-06-adders-subtractors-and-multipl",
      },
      {
        id: "dig-ch6-q4",
        type: "numerical",
        prompt: "What is the minimum standard Multiplexer size needed to realize ANY 4-variable Boolean function F(A,B,C,D) when A, B, C drive the select lines?",
        options: ["8:1 MUX (using D, D̄, 0, or 1 on data pins)", "4:1 MUX", "16:1 MUX"],
        correctIndex: 0,
        explanation: "Three select pins (2³ = 8 data lines) allow every pair of rows sharing (A,B,C) to be fed directly by 0, 1, D, or D̄.",
        wrongReason: "A 16:1 MUX works without D on data pins, while an 8:1 MUX is strictly smaller yet universal for 4 variables.",
        chapterRef: "ch-06-adders-subtractors-and-multipl",
      },
      {
        id: "dig-ch6-q5",
        type: "application",
        prompt: "If a 2:1 MUX has D_0 = 1, D_1 = B, and select S = A, which Boolean function does output Y compute?",
        options: ["Ā + A·B (= Ā + B)", "A · B", "A ⊕ B"],
        correctIndex: 0,
        explanation: "Y = Ā·D_0 + A·D_1 = Ā·1 + A·B = Ā + B (logical implication A → B).",
        wrongReason: "Evaluate Y at A = 0 (gets D_0 = 1) and A = 1 (gets D_1 = B).",
        chapterRef: "ch-06-adders-subtractors-and-multipl",
      },
    ],
    references: [
      "Harris, D. M., & Harris, S. L. Digital Design and Computer Architecture.",
      "Wakerly, J. F. Digital Design: Principles and Practices.",
    ],
    furtherExploration: "Proceed to Chapter 7 to cover decoders, memory address mapping, and priority encoders.",
  },
  {
    id: "ch-07-encoders-and-decoders",
    number: 7,
    title: "Encoders and Decoders",
    readingMinutes: 14,
    badgeTitle: "ADDRESS DECODING SPECIALIST",
    introduction: {
      overview:
        "Decoders expand compact N-bit binary codes into one-hot activation across 2^N lines for memory row selection and opcode dispatch, while priority encoders compress sparse interrupt requests back into compact binary indices.",
      whyItMatters:
        "Every SRAM row driver, SoC memory map, and interrupt controller relies on glitch-free binary decoders and strict priority arbitration.",
      realWorldConnection:
        "In embedded microcontrollers, upper CPU address bits feed a combinational address decoder generating chip-select (/CS) strobes for Flash, SRAM, and UART peripherals.",
      prerequisites: "Chapter 2 minterm representation and Chapter 3 universal gates.",
    },
    prerequisiteBridge:
      "Builds on Chapter 2 minterms (each decoder output equals one exact minterm or maxterm) and prepares for Chapter 6/7 memory wordline decoding in LAB-07.",
    equationIds: ["DIG-DEC-001"],
    labPredictionPrompt:
      "Determine which high-order CPU address bits must be decoded to place a 4 KB SRAM uniquely at hexadecimal addresses 0xB000–0xBFFF.",
    learningObjectives: [
      "Design active-high and active-low N-to-2^N binary decoders with enable inputs and cascade larger decoders hierarchically.",
      "Implement arbitrary multi-output Boolean functions by ORing active-high decoder minterm outputs.",
      "Decode microprocessor address buses cleanly into non-overlapping peripheral chip-select (/CS) ranges.",
      "Resolve simultaneous input assertions deterministically using Priority Encoders and Valid (V) flags.",
    ],
    foundationalConcepts: [
      "One-Hot Expansion: an N-to-2^N decoder asserts exactly one output line Y_k = m_k matching the binary value on its inputs whenever Enable = 1.",
      "Address Space Partitioning: an SRAM of size 2^M bytes consumes the bottom M address bits (A_(M−1)..A_0), leaving upper bits (A_(W−1)..A_M) to select the chip.",
      "Priority Arbitration: unlike plain encoders (which fail if two inputs are high), priority encoders assign deterministic rank (e.g., I_7 > I_6 > ... > I_0) and assert a Valid bit.",
    ],
    detailedTheory: [
      {
        heading: "Decoders as Minterm Generators and Memory Selectors",
        body: "Each output Y_i of an enabled N-to-2^N decoder implements minterm m_i (or inverted maxterm M_i in active-low 74x138 chips). Therefore, any Boolean SOP expression ∑m(...) builds immediately by feeding matching decoder pins into a multi-input OR (or NAND for active-low outputs). For large address spaces, an enable pin lets smaller 2-to-4 or 3-to-8 blocks build wide hierarchical trees.",
        assumptions: "Binary-weighted address map with full address decoding (zero aliased mirror images).",
      },
      {
        heading: "Priority Encoders and Valid Signaling",
        body: "When 8 hardware interrupt lines feed a CPU, multiple peripherals can assert IRQs simultaneously. A plain 8-to-3 encoder gives corrupted wired-OR codes whenever >1 input is active. A priority encoder masks lower-priority bits whenever a higher index is active—for example, 4-to-2 priority truth rows use don't-cares on lower inputs (I_3 = 1 → Y_1 Y_0 = 11 regardless of I_2..I_0)—and outputs a separate Valid flag V = I_3 + I_2 + I_1 + I_0 distinguishing input 0001 (index 0) from idle 0000.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 7.1 — 3-to-8 active-low decoder mapping 16-bit CPU addresses onto 4 KB memory banks.",
    },
    equations: [
      {
        label: "Memory Address Decode & 4:2 Priority Logic",
        latex: "N_{\\text{block}} = 2^{A_{\\text{local}}}, \\qquad Y_1 = I_3 + I_2, \\quad Y_0 = I_3 + \\bar{I}_2 I_1, \\quad V = \\sum_{k=0}^{3} I_k",
        variables: [
          { symbol: "A_{local}", meaning: "Address lines wired directly to internal memory cells", unit: "bits" },
          { symbol: "I_3..I_0", meaning: "Encoder request inputs (I_3 highest priority)", unit: "logic {0,1}" },
          { symbol: "V", meaning: "Valid request indicator", unit: "logic {0,1}" },
        ],
      },
    ],
    derivationSteps: [
      "Identify internal byte address lines needed for a 4 KB memory: 4 KB = 4096 = 2¹² bytes → A11..A0 enter the SRAM directly.",
      "Assign remaining upper address lines A15..A12 of a 16-bit bus to a 4-to-16 decoder (or 3-to-8 with A15 enable).",
      "Match hex nibble 0xB = 1011₂ on A15..A12 to assert /CS strictly across 0xB000–0xBFFF.",
    ],
    workedExample: {
      title: "16-Bit Bus Address Decoder for 4 KB SRAM & Priority Output",
      given: "16-bit byte-addressable CPU bus (A15..A0) interfacing to a 4 KB SRAM mapped at base address 0xB000; separately, a 4:2 priority encoder receives I3=0, I2=1, I1=1, I0=1.",
      required: "Exact decoded upper bits and end address of the SRAM, plus priority encoder output (Y1 Y0, V).",
      formulaLatex: "2^{12} = 4096\\text{ bytes} \\implies A_{11}..A_0\\text{ local}, \\qquad (Y_1, Y_0) = (I_3+I_2,\\; I_3+\\bar{I}_2 I_1)",
      substitution: "Base 0xB000 = 1011_0000_0000_0000₂;  max local offset = 1111_1111_1111₂ = 0x0FFF;  Priority: I3=0, I2=1",
      calculation: "End address = 0xB000 + 0x0FFF = 0xBFFF (requires A15·Ā14·A13·A12 = 1);  Y1 = 0+1 = 1, Y0 = 0 + 0·1 = 0, V = 1",
      finalAnswer: "Range 0xB000–0xBFFF (A15..A12 = 1011₂),  Encoder = 10₂, V = 1",
      interpretation:
        "Even though I1 and I0 are also asserted, priority arbitration masks them and cleanly reports highest active requestor index 2 (10₂).",
    },
    applications: [
      "Instruction opcode decoders inside RISC CPUs decode 7-bit opcode fields into ALU, Load/Store, and Branch control lines.",
      "Pre-decoding rows in two hierarchical decoder stages slashes SRAM wordline transistor load and dynamic energy.",
    ],
    commonMistakes: [
      "Leaving upper address bits unconnected ('partial decoding'), which causes duplicate mirror aliases across memory space.",
      "Omitting the Valid (V) flag on a priority encoder, making idle (no inputs active) indistinguishable from I_0 active.",
    ],
    summary: [
      "Decoders expand N binary bits into 2^N one-hot minterms ideal for memory chip-selects and SOP realization.",
      "Priority encoders guarantee deterministic single-index encoding plus a Valid bit whenever multiple requestors compete.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch7-q1",
        type: "numerical",
        prompt: "A 16 KB SRAM is attached to a 16-bit byte-addressable bus (A15..A0). How many upper address bits remain for the bank address decoder?",
        options: ["2 bits (A15, A14)", "4 bits (A15..A12)", "14 bits"],
        correctIndex: 0,
        explanation: "16 KB = 2¹⁴ bytes, consuming A13..A0 inside the chip and leaving A15..A14 (2 bits) for the bank decoder.",
        wrongReason: "Compute log2(16 × 1024) = 14 local address lines first.",
        chapterRef: "ch-07-encoders-and-decoders",
      },
      {
        id: "dig-ch7-q2",
        type: "conceptual",
        prompt: "Why does a priority encoder require an extra 'Valid' (V) output bit?",
        options: [
          "To distinguish when input I0 is active (code 00, V=1) from when zero inputs are active (code 00, V=0)",
          "To double the maximum clock speed",
          "To convert binary into two's complement",
        ],
        correctIndex: 0,
        explanation: "Both idle (0000) and active-zero (0001) otherwise share binary index 00.",
        wrongReason: "Check what output code corresponds to I0 = 1.",
        chapterRef: "ch-07-encoders-and-decoders",
      },
      {
        id: "dig-ch7-q3",
        type: "mcq",
        prompt: "Using an active-high 3-to-8 decoder with outputs Y0..Y7, which gate combines outputs to implement 3-bit majority F = ∑m(3,5,6,7)?",
        options: [
          "A 4-input OR gate wired to Y3, Y5, Y6, Y7",
          "A 4-input AND gate wired to Y3, Y5, Y6, Y7",
          "A single inverter on Y7",
        ],
        correctIndex: 0,
        explanation: "Since active-high decoder outputs equal individual minterms, ORing them directly creates the SOP sum.",
        wrongReason: "ANDing two disjoint minterms always equals zero.",
        chapterRef: "ch-07-encoders-and-decoders",
      },
      {
        id: "dig-ch7-q4",
        type: "numerical",
        prompt: "How many 2-to-4 decoders (with Enable inputs) are needed to construct one 4-to-16 decoder without extra gates?",
        options: ["5 (one driver + four leaf decoders)", "4", "8"],
        correctIndex: 0,
        explanation: "One 2-to-4 decoder decodes the upper 2 bits into 4 enables, feeding four leaf 2-to-4 decoders (4×4 = 16 outputs).",
        wrongReason: "Include the top-level enable splitter decoder.",
        chapterRef: "ch-07-encoders-and-decoders",
      },
      {
        id: "dig-ch7-q5",
        type: "application",
        prompt: "For a 4:2 priority encoder (I3 highest priority), what is (Y1, Y0) when inputs I3..I0 = 0101₂?",
        options: ["10₂ (index 2)", "00₂ (index 0)", "11₂ (index 3)"],
        correctIndex: 0,
        explanation: "I2 is the highest asserted bit (index 2 = 10₂), overriding I0.",
        wrongReason: "Ignore lower-priority I0 whenever I2 = 1.",
        chapterRef: "ch-07-encoders-and-decoders",
      },
    ],
    references: [
      "Mano, M. M., & Ciletti, M. D. Digital Design.",
      "Wakerly, J. F. Digital Design: Principles and Practices.",
    ],
    furtherExploration: "Proceed to Chapter 8 to introduce bistable feedback memory elements: latches, flip-flops, and synchronous setup/hold rules.",
  },
  {
    id: "ch-08-sequential-logic-and-flip-flop",
    number: 8,
    title: "Sequential Logic and Flip-Flops",
    readingMinutes: 18,
    badgeTitle: "SYNCHRONOUS TIMING ARCHITECT",
    introduction: {
      overview:
        "Feedback transforms memoryless logic gates into bistable storage elements capable of retaining system history across clock cycles. Distinguishing level-sensitive latches from edge-triggered flip-flops prevents catastrophic race-through failures.",
      whyItMatters:
        "Every synchronous pipeline must satisfy strict register-to-register setup and hold timing constraints; violating either freezes or corrupts processor state.",
      realWorldConnection:
        "High-speed CPUs perform Static Timing Analysis (STA) across billions of flip-flop paths at slow-corner (setup) and fast-corner (hold) process-voltage-temperature extremes.",
      prerequisites: "Chapter 5 propagation/contamination delays and Chapter 3 cross-coupled NAND/NOR feedback.",
    },
    prerequisiteBridge:
      "Links Chapter 5 combinational t_pd/t_cd delays into sequential clocked storage; establishes canonical setup/hold inequalities referenced in Course 04 (VLSI STA).",
    equationIds: ["DIG-SEQ-001"],
    labPredictionPrompt:
      "Predict what happens if combinational delay t_comb drops to nearly zero between two flip-flops when clock skew delays the receiving FF clock by +0.4 ns.",
    learningObjectives: [
      "Trace bistable feedback in cross-coupled NOR/NAND SR latches and identify the forbidden S = R = 1 state.",
      "Contrast level-sensitive D latches (transparent when CLK = 1) with master-slave edge-triggered D flip-flops.",
      "Apply characteristic equations for D (Q+ = D), JK (Q+ = JQ̄ + K̄Q), and T (Q+ = T ⊕ Q) flip-flops.",
      "Verify both setup slack (max-delay constraint) and hold slack (min-delay constraint) including clock skew.",
    ],
    foundationalConcepts: [
      "Master-Slave Edge Triggering: cascading two opposite-phase D latches isolates input D from output Q so data transfers cleanly on one clock edge.",
      "Setup Constraint (T_clk + t_skew ≥ t_cq,max + t_comb,max + t_su): slowest data path must arrive at D at least t_su before the capturing clock edge.",
      "Hold Constraint (t_cq,min + t_comb,min ≥ t_h + t_skew): fastest data path must not overwrite the capturing FF before its t_h window closes.",
    ],
    detailedTheory: [
      {
        heading: "From SR Latches to Edge-Triggered Flip-Flops",
        body: "Cross-coupling two NOR gates stores 1 bit whenever S = R = 0; driving S = R = 1 forces both Q and Q̄ to 0 simultaneously, risking oscillation if dropped back together. Wrapping steering gates onto a transparent D latch eliminates invalid states, while placing Master (active CLK = 0) before Slave (active CLK = 1) creates a positive-edge-triggered D flip-flop immune to mid-cycle combinational glitches.",
        assumptions: "Rising-edge synchronous clocking with ideal edge transitions and lumped positive skew t_skew = t_clk,capture − t_clk,launch.",
      },
      {
        heading: "Setup and Hold Timing Inequalities with Clock Skew",
        body: "Launch FF1 launches new data at t_cq after the rising clock. It reaches capture FF2 after combinational delay t_comb. Meanwhile, the next clock reaches FF2 at T_clk + t_skew (where positive skew means capture clock arrives slightly later). Setup requires T_clk + t_skew ≥ t_cq,max + t_comb,max + t_su. Hold requires the SAME cycle's new data NOT to race into FF2 before FF2 finishes holding the OLD data: t_cq,min + t_comb,min ≥ t_h + t_skew. Notice that positive skew helps setup but hurts hold!",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 8.1 — Master-slave D flip-flop waveforms showing setup (t_su), hold (t_h), and clock-to-Q (t_cq) windows.",
    },
    equations: [
      {
        label: "Sequential Setup & Hold Constraints",
        latex: "T_{clk} + t_{\\text{skew}} \\ge t_{cq,\\max} + t_{comb,\\max} + t_{su}, \\qquad t_{cq,\\min} + t_{comb,\\min} \\ge t_h + t_{\\text{skew}}",
        variables: [
          { symbol: "T_{clk}", meaning: "Clock period (1 / f_clk)", unit: "ns" },
          { symbol: "t_{cq}", meaning: "Flip-flop clock-to-Q propagation/contamination delay", unit: "ns" },
          { symbol: "t_{su}, t_h", meaning: "Capture flip-flop setup and hold times", unit: "ns" },
          { symbol: "t_{\\text{skew}}", meaning: "Capture minus launch clock arrival skew", unit: "ns" },
        ],
      },
    ],
    derivationSteps: [
      "Sum worst-case launch arrival at capture FF2: t_arr,max = t_cq,max + t_comb,max.",
      "Require t_arr,max ≤ T_clk + t_skew − t_su to yield minimum clock period T_min.",
      "Check same-edge race: earliest arrival t_arr,min = t_cq,min + t_comb,min must stay ≥ t_h + t_skew independent of T_clk.",
    ],
    workedExample: {
      title: "Register-to-Register Setup and Hold Slack Verification",
      given: "Datapath parameters: T_clk = 4.00 ns, t_cq,max = 0.45 ns, t_cq,min = 0.25 ns, t_comb,max = 2.90 ns, t_comb,min = 0.40 ns, t_su = 0.35 ns, t_h = 0.30 ns, positive clock skew t_skew = +0.20 ns.",
      required: "Compute both Setup Slack and Hold Slack and determine timing closure.",
      formulaLatex: "\\text{Setup Slack} = (T_{clk}+t_{\\text{skew}}) - (t_{cq,\\max}+t_{comb,\\max}+t_{su}), \\qquad \\text{Hold Slack} = (t_{cq,\\min}+t_{comb,\\min}) - (t_h+t_{\\text{skew}})",
      substitution: "Setup = (4.00 + 0.20) − (0.45 + 2.90 + 0.35);  Hold = (0.25 + 0.40) − (0.30 + 0.20)",
      calculation: "Setup = 4.20 − 3.70 = +0.50 ns;  Hold = 0.65 − 0.50 = +0.15 ns",
      finalAnswer: "Setup Slack = +0.50 ns (Pass),  Hold Slack = +0.15 ns (Pass)",
      interpretation:
        "Both slacks are positive; however, notice that if t_skew grew past +0.35 ns, hold slack would turn negative—requiring delay buffer insertion regardless of clock frequency!",
    },
    applications: [
      "Holding down hold failures is top priority in silicon bring-up because slowing down the clock frequency T_clk CANNOT fix a hold violation.",
      "Time-borrowing pulsed latches intentionally replace flip-flops in ultra-high-frequency CPU pipelines.",
    ],
    commonMistakes: [
      "Trying to cure a hold-time failure by lowering the chip clock frequency (hold depends on same-edge t_skew, not T_clk!).",
      "Adding positive t_skew to BOTH setup and hold margins blindly without noticing positive skew helps setup and hurts hold.",
    ],
    summary: [
      "Edge-triggered flip-flops isolate input transitions outside narrow setup/hold aperture windows around the active clock edge.",
      "Setup bounds maximum clock frequency F_max; hold bounds minimum path contamination delay independently of clock period.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch8-q1",
        type: "numerical",
        prompt: "With zero skew, t_cq,max = 0.5 ns, t_comb,max = 1.8 ns, and t_su = 0.2 ns, what is maximum synchronous clock frequency F_max?",
        options: ["400 MHz", "500 MHz", "250 MHz"],
        correctIndex: 0,
        explanation: "T_min = 0.5 + 1.8 + 0.2 = 2.5 ns → F_max = 1 / 2.5 ns = 400 MHz.",
        wrongReason: "Include all three terms: t_cq + t_comb + t_su.",
        chapterRef: "ch-08-sequential-logic-and-flip-flop",
      },
      {
        id: "dig-ch8-q2",
        type: "conceptual",
        prompt: "If a fabricated chip fails a flip-flop HOLD violation at 100 MHz, what happens if you test it slower at 10 MHz?",
        options: [
          "It still fails identically because hold violations occur on the same clock edge, independent of T_clk",
          "It passes immediately because 10 MHz gives 10× more time",
          "It converts into a setup violation",
        ],
        correctIndex: 0,
        explanation: "Notice T_clk does not appear anywhere in the hold inequality t_cq,min + t_comb,min ≥ t_h + t_skew.",
        wrongReason: "Slowing the clock fixes setup failures, never hold failures.",
        chapterRef: "ch-08-sequential-logic-and-flip-flop",
      },
      {
        id: "dig-ch8-q3",
        type: "mcq",
        prompt: "In a JK flip-flop, what state transition occurs at the active clock edge when J = 1 and K = 1?",
        options: [
          "Output toggles (Q+ = Q̄)",
          "Output resets unconditionally to 0",
          "Invalid ambiguous state",
        ],
        correctIndex: 0,
        explanation: "Unlike an SR latch where S=R=1 is forbidden, J=K=1 cleanly complements Q using feedback.",
        wrongReason: "Check Q+ = J·Q̄ + K̄·Q at J = K = 1.",
        chapterRef: "ch-08-sequential-logic-and-flip-flop",
      },
      {
        id: "dig-ch8-q4",
        type: "conceptual",
        prompt: "Why are transparent D latches risky inside single-clock multi-stage feedback loops compared to edge-triggered D flip-flops?",
        options: [
          "Signals can race straight through multiple active latches while CLK = 1 ('race-around')",
          "D latches draw continuous short-circuit power when idle",
          "D latches invert data unconditionally",
        ],
        correctIndex: 0,
        explanation: "A single-phase transparent latch stays wide open for the entire high half-cycle.",
        wrongReason: "Edge triggering breaks transparency so data advances strictly one stage per clock cycle.",
        chapterRef: "ch-08-sequential-logic-and-flip-flop",
      },
      {
        id: "dig-ch8-q5",
        type: "application",
        prompt: "Suppose FF2's clock arrives 0.30 ns AFTER FF1's clock (t_skew = +0.30 ns). What is the effect?",
        options: [
          "Increases setup margin by +0.30 ns, but worsens (reduces) hold margin by 0.30 ns",
          "Improves both setup and hold margins",
          "Worsens setup margin",
        ],
        correctIndex: 0,
        explanation: "Delaying capture gives combinational data 0.30 ns more time to arrive (helping setup), while exposing FF2 to fast data from the new launch (hurting hold).",
        wrongReason: "Check the opposite signs of t_skew in setup vs. hold equations.",
        chapterRef: "ch-08-sequential-logic-and-flip-flop",
      },
    ],
    references: [
      "Harris, D. M., & Harris, S. L. Digital Design and Computer Architecture.",
      "Wakerly, J. F. Digital Design: Principles and Practices.",
    ],
    furtherExploration: "Proceed to Chapter 9 to organize flip-flops into registers, counters, and Moore/Mealy Finite State Machines.",
  },
  {
    id: "ch-09-counters-registers-and-state-m",
    number: 9,
    title: "Counters, Registers and State Machines",
    readingMinutes: 17,
    badgeTitle: "FSM & COUNTER ARCHITECT",
    introduction: {
      overview:
        "Combining D flip-flops with next-state combinational logic produces shift registers, synchronous modulo counters, and Moore/Mealy Finite State Machines (FSMs)—the control brains orchestrating every microprocessor and protocol controller.",
      whyItMatters:
        "Choosing between ripple vs. synchronous counters or Moore vs. Mealy FSM timing determines both maximum operating clock frequency and cycle latency.",
      realWorldConnection:
        "Every SPI, PCIe, and DDR memory controller executes as a deterministic Finite State Machine sequencing command, wait, and transfer cycles.",
      prerequisites: "Chapter 8 flip-flops and Chapter 4 K-map excitation synthesis.",
    },
    prerequisiteBridge:
      "Expands Chapter 8 single flip-flops into multi-bit state vectors, synchronous vs. ripple counting delay, and Moore/Mealy state-transition synthesis.",
    equationIds: ["DIG-FSM-001"],
    labPredictionPrompt:
      "Compare how fast a 4-bit synchronous counter can run versus a 4-bit asynchronous ripple counter built from identical flip-flops.",
    learningObjectives: [
      "Distinguish asynchronous ripple counters (cumulative n · t_cq delay) from synchronous parallel counters.",
      "Select minimum flip-flops K = ⌈log2 M⌉ for a Modulo-M counter and verify unused-state recovery.",
      "Synthesize Universal Shift Registers (hold, shift-left, shift-right, parallel load).",
      "Contrast Moore FSMs (outputs depend strictly on present state) with Mealy FSMs (outputs respond immediately to inputs).",
    ],
    foundationalConcepts: [
      "Ripple vs. Synchronous Counting: ripple counters chain each Q output to the next stage's clock (simple hardware, cumulative N·t_cq delay + decoding glitches); synchronous counters share one global clock.",
      "Moore FSM: output depends ONLY on current state register Q (one cycle latency, zero input-induced combinational glitches).",
      "Mealy FSM: output depends on current state Q AND current input X (reacts immediately in the same cycle, often needs fewer states, but passes input glitches).",
    ],
    detailedTheory: [
      {
        heading: "Asynchronous Ripple vs. Synchronous Counters",
        body: "In a 4-bit asynchronous ripple counter built from toggling T-FFs, CLK drives FF0 while Q0 clocks FF1, Q1 clocks FF2, and Q2 clocks FF3. Each toggle edge ripples sequentially across all 4 flip-flops, imposing worst-case settling delay N·t_cq (plus transient false intermediate codes). Synchronous counters wire all flip-flops to a common clock and compute D_i = Q_i ⊕ (Q_(i−1)·...·Q_0), cutting period down to single-stage t_cq + t_gate + t_su.",
        assumptions: "Identical positive-edge-triggered flip-flops with constant t_cq, t_su.",
      },
      {
        heading: "Finite State Machine Design Procedure",
        body: "Formal FSM synthesis proceeds in five disciplined steps: (1) construct state transition diagram (Moore bubbles show state/output; Mealy arcs show X/Y); (2) encode states using binary, Gray, or one-hot bits (one-hot trades extra FFs for tiny next-state decoding); (3) build excitation K-maps for next-state bits D_k; (4) check unused 'orphan' state codes so cosmic-ray upsets self-recover instead of hanging in a lockup loop; (5) evaluate timing.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 9.1 — General synchronous FSM architecture showing State Register, Next-State Logic, and Moore vs. Mealy Output Logic.",
    },
    equations: [
      {
        label: "Ripple vs. Synchronous Counter Maximum Frequency",
        latex: "F_{\\max,\\text{ripple}} = \\frac{1}{N\\,t_{cq} + t_{su}}, \\qquad F_{\\max,\\text{sync}} = \\frac{1}{t_{cq} + t_{\\text{gate}} + t_{su}}",
        variables: [
          { symbol: "N", meaning: "Number of cascaded counter bits", unit: "bits" },
          { symbol: "t_{cq}", meaning: "Flip-flop clock-to-Q delay", unit: "ns" },
          { symbol: "t_{\\text{gate}}", meaning: "Synchronous next-state combinational delay", unit: "ns" },
        ],
      },
    ],
    derivationSteps: [
      "For an N-bit ripple counter sampled synchronously, wait for all N flip-flop transitions N·t_cq plus capture setup t_su before next clock.",
      "For a synchronous counter, all FFs switch concurrently in t_cq, leaving only one combinational gate delay t_gate + t_su.",
      "Invert both minimum periods to compare F_max directly.",
    ],
    workedExample: {
      title: "4-Bit Ripple vs. Synchronous Counter Speed Comparison",
      given: "Flip-flop t_cq = 1.20 ns, setup t_su = 0.50 ns, synchronous next-state AND/XOR tree t_gate = 0.80 ns, N = 4 bits.",
      required: "Maximum operating frequencies F_max,ripple and F_max,sync.",
      formulaLatex: "T_{\\min,\\text{ripple}} = 4\\,t_{cq} + t_{su}, \\qquad T_{\\min,\\text{sync}} = t_{cq} + t_{\\text{gate}} + t_{su}",
      substitution: "T_min,ripple = 4(1.20) + 0.50 = 5.30 ns;  T_min,sync = 1.20 + 0.80 + 0.50 = 2.50 ns",
      calculation: "F_max,ripple = 1 / 5.30 ns = 188.7 MHz;  F_max,sync = 1 / 2.50 ns = 400.0 MHz",
      finalAnswer: "Ripple: 188.7 MHz,  Synchronous: 400.0 MHz (+112% faster)",
      interpretation:
        "Sharing one synchronous clock eliminates cumulative ripple lag, more than doubling operating frequency while preventing transient glitch states.",
    },
    applications: [
      "Linear Feedback Shift Registers (LFSRs) generate pseudo-random test patterns for Built-In Self-Test (BIST) and CRC checksums.",
      "One-hot FSM encoding assigns 1 FF per state in FPGAs where flip-flops are abundant and fast wide-AND decoders are scarce.",
    ],
    commonMistakes: [
      "Feeding asynchronous ripple counter bits directly into a combinational decoder without registering—producing false glitches during transitions like 0111→1000.",
      "Leaving unused states of a Mod-6 counter unchecked, risking an endless 6↔7 lockup loop upon startup.",
    ],
    summary: [
      "Synchronous counters eliminate cumulative ripple propagation delay and decoding glitches via a single shared clock.",
      "Moore FSMs guarantee synchronous glitch-free outputs, whereas Mealy FSMs trade synchronous isolation for immediate zero-cycle input response.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch9-q1",
        type: "numerical",
        prompt: "What is the minimum number of D flip-flops needed to build a binary-encoded Modulo-12 counter?",
        options: ["4 flip-flops", "3 flip-flops", "12 flip-flops"],
        correctIndex: 0,
        explanation: "2³ = 8 < 12 ≤ 16 = 2⁴, so 4 flip-flops are required (with 4 unused codes).",
        wrongReason: "Take ⌈log2(12)⌉ = 4.",
        chapterRef: "ch-09-counters-registers-and-state-m",
      },
      {
        id: "dig-ch9-q2",
        type: "conceptual",
        prompt: "How does a Moore Finite State Machine differ from a Mealy Finite State Machine?",
        options: [
          "Moore outputs depend solely on the current state register Q; Mealy outputs depend on both Q and current inputs X",
          "Mealy machines have zero flip-flops",
          "Moore machines cannot detect bit sequences",
        ],
        correctIndex: 0,
        explanation: "Because Moore outputs depend only on Q, input changes affect output only after the next clock edge.",
        wrongReason: "Recall Mealy = f(Q, X) vs. Moore = f(Q).",
        chapterRef: "ch-09-counters-registers-and-state-m",
      },
      {
        id: "dig-ch9-q3",
        type: "mcq",
        prompt: "Why does a 4-bit Johnson (twisted-ring) counter require 4 flip-flops yet achieve only Modulo-8 states?",
        options: [
          "Its fed-back Q̄_3 creates 2N distinct shift patterns instead of 2^N binary states, with glitch-free decoding",
          "Two flip-flops are disabled",
          "Shift registers cannot feed back inverted bits",
        ],
        correctIndex: 0,
        explanation: "An N-bit Johnson counter cycles through 2N states using only 1-bit changes per clock, decoding each state with one 2-input AND.",
        wrongReason: "Ring/Johnson encodings sacrifice state density (2N vs. 2^N) for speed and glitch-free decoding.",
        chapterRef: "ch-09-counters-registers-and-state-m",
      },
      {
        id: "dig-ch9-q4",
        type: "conceptual",
        prompt: "What must be verified for unused binary codes (e.g., states 6 and 7) in a Modulo-6 counter?",
        options: [
          "Ensure their next-state transitions lead back into the valid 0..5 loop within one or two clocks",
          "Tie their outputs directly to VDD",
          "Leave them oscillating infinitely",
        ],
        correctIndex: 0,
        explanation: "Noise or uninitialized power-up could drop the FF register into state 6 or 7; self-recovery guarantees reliable operation.",
        wrongReason: "Unused states treated as don't-cares during synthesis must still be checked afterward for trap loops.",
        chapterRef: "ch-09-counters-registers-and-state-m",
      },
      {
        id: "dig-ch9-q5",
        type: "application",
        prompt: "In a 4-bit bidirectional shift register shifting right on CLK, which bit receives the serial-in pin SI?",
        options: ["The MSB (Q3)", "The LSB (Q0)", "All bits simultaneously"],
        correctIndex: 0,
        explanation: "Right-shifting moves Q3 → Q2 → Q1 → Q0, so new serial data enters at Q3.",
        wrongReason: "Trace the direction from most-significant bit toward least-significant bit.",
        chapterRef: "ch-09-counters-registers-and-state-m",
      },
    ],
    references: [
      "Wakerly, J. F. Digital Design: Principles and Practices.",
      "Harris, D. M., & Harris, S. L. Digital Design and Computer Architecture.",
    ],
    furtherExploration: "Proceed to Chapter 10 to bridge RTL hardware architectures with physical timing hazards, asynchronous metastability, and programmable FPGAs.",
  },
  {
    id: "ch-10-digital-timing-and-logic-imp",
    number: 10,
    title: "Digital Timing and Logic Implementation",
    readingMinutes: 17,
    badgeTitle: "SYSTEM INTEGRATION ARCHITECT",
    introduction: {
      overview:
        "Real-world digital designs interact with asynchronous buttons, external sensors, and multiple independent clock domains. When an asynchronous edge violates a flip-flop's setup/hold aperture, the bistable latch enters a metastable balance point whose resolution time obeys exponential statistics.",
      whyItMatters:
        "Ignoring clock-domain crossing (CDC) synchronization causes rare, unreproducible crashes in shipped electronics; quantifying Mean Time Between Failures (MTBF) makes timing reliability mathematically verifiable.",
      realWorldConnection:
        "Every multi-clock SoC—from smartphone GPUs to network switches—inserts 2-flop or 3-flop synchronizers on single control bits and Gray-coded async FIFOs on multi-bit buses.",
      prerequisites: "Chapter 8 setup/hold apertures and Chapter 9 shift registers.",
    },
    prerequisiteBridge:
      "Concludes Course 03 by unifying combinational logic implementation targets (PLAs/FPGAs) with statistical metastability MTBF across asynchronous boundaries; bridges straight into LAB-04 (VLSI).",
    equationIds: ["DIG-META-001"],
    labPredictionPrompt:
      "Estimate how dramatically adding just 1.2 ns of metastability resolution window changes Mean Time Between Failures when τ = 40 ps.",
    learningObjectives: [
      "Compare implementation fabrics: fixed ROMs, sum-of-products PLAs/PALs, LUT-based FPGAs, and Standard-Cell ASICs.",
      "Explain the inverted-pendulum physics of flip-flop metastability when asynchronous data hits the setup/hold aperture.",
      "Calculate Mean Time Between Failures (MTBF) using the exponential resolution time constant τ.",
      "Design dual-flip-flop synchronizers for single control signals and explain why multi-bit binary buses cannot use independent 2-FF synchronizers.",
    ],
    foundationalConcepts: [
      "Metastable State: when D transitions right inside [t_su, t_h], cross-coupled inverter nodes hover briefly halfway near VDD/2 before thermal noise pushes Q randomly to 0 or 1.",
      "Exponential MTBF Law: probability of lingering unresolved past time T_res drops as exp(−T_res / τ), making MTBF exponentially sensitive to extra slack.",
      "2-FF Synchronizer: FF1 absorbs metastability and gets nearly one full clock period T_res ≈ T_clk − t_su to settle cleanly before FF2 samples it.",
    ],
    detailedTheory: [
      {
        heading: "Metastability Physics and MTBF Calculation",
        body: "Like balancing a ball on top of a knife edge, a flip-flop caught mid-transition lingers at VDD/2 with small-signal gain bandwidth setting a characteristic regeneration time constant τ (~20–60 ps in modern CMOS). Over long operating runs, failure rate scales with clock rate f_clk, asynchronous edge rate f_data, aperture window T_0, and settling decay: MTBF = exp(T_res / τ) / (T_0 · f_clk · f_data). Adding a dedicated second synchronizer flip-flop buys almost an entire clock cycle of T_res, jumping MTBF from days to billions of years.",
        assumptions: "Uncorrelated asynchronous input transitions uniformly distributed across the clock period.",
      },
      {
        heading: "Implementation Fabrics: FPGA LUTs vs. ASIC Standard Cells",
        body: "Combinational networks map physically onto different silicon substrates depending on volume and NRE cost. FPGAs embed millions of configurable 4- or 6-input Lookup Tables (LUTs paired with D-FFs) routed through programmable pass switches—delivering instant turn-around at moderate area/power overhead. Custom Standard-Cell ASICs synthesize gates down to bare minimum-sized NAND/NOR layouts (covered in Course 04) for peak GHz frequency and minimum power.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 10.1 — Dual-FF Clock-Domain Crossing (CDC) synchronizer suppressing metastable propagation.",
    },
    equations: [
      {
        label: "Flip-Flop Metastability Mean Time Between Failures (MTBF)",
        latex: "\\text{MTBF} = \\frac{\\exp(T_{\\text{res}} / \\tau)}{T_0 \\cdot f_{\\text{clk}} \\cdot f_{\\text{data}}}",
        variables: [
          { symbol: "T_{\\text{res}}", meaning: "Available settling resolution time before downstream capture", unit: "s" },
          { symbol: "τ", meaning: "Flip-flop internal regenerative resolution time constant", unit: "s" },
          { symbol: "T_0", meaning: "Effective metastability aperture window constant", unit: "s" },
          { symbol: "f_{\\text{clk}}, f_{\\text{data}}", meaning: "Capture clock frequency and asynchronous toggle rate", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Compute expected hazard hits per second inside window T_0: rate_hit = f_clk · f_data · T_0.",
      "Multiply by probability that an unstable hover fails to resolve within T_res: P_fail = exp(−T_res / τ).",
      "Invert total failure rate to obtain Mean Time Between Failures MTBF = 1 / (rate_hit · P_fail).",
    ],
    workedExample: {
      title: "Metastability MTBF: 1-FF Direct Capture vs. 2-FF Synchronizer",
      given: "f_clk = 100 MHz (10⁸ Hz), asynchronous data rate f_data = 1 MHz (10⁶ Hz), FF aperture T_0 = 10 ps (10⁻¹¹ s), resolution constant τ = 40 ps. Case A (crowded logic): T_res = 0.80 ns; Case B (dedicated 2-FF synchronizer): T_res = 2.00 ns.",
      required: "Compare MTBF between Case A and Case B.",
      formulaLatex: "\\text{MTBF} = \\frac{\\exp(T_{\\text{res}}/\\tau)}{T_0 f_{\\text{clk}} f_{\\text{data}}}",
      substitution: "Denominator = 10⁻¹¹ × 10⁸ × 10⁶ = 1000 s⁻¹;  Case A: T_res/τ = 800/40 = 20;  Case B: T_res/τ = 2000/40 = 50",
      calculation: "Case A: exp(20)/1000 = 4.85×10⁸ / 1000 = 4.85×10⁵ s (~5.6 days);  Case B: exp(50)/1000 = 5.185×10²¹ / 1000 = 5.18×10¹⁸ s (~1.64×10¹¹ years)",
      finalAnswer: "Case A: 5.6 days (Unsafe),  Case B: 1.64 × 10¹¹ years (Robust)",
      interpretation:
        "Just 1.2 ns of additional settling time inside a dedicated synchronizer transforms a weekly system crash into cosmological reliability.",
    },
    applications: [
      "Dual-clock FIFOs pair Gray-coded write/read pointers with 2-FF synchronizers to stream multi-bit packets across unrelated clock frequencies safely.",
      "Modern FPGA tools automatically pack high-gain low-τ synchronizer flip-flops physically side-by-side (`ASYNC_REG`) to maximize T_res.",
    ],
    commonMistakes: [
      "Synchronizing a multi-bit binary bus using parallel 2-FFs (skew causes torn mixed words like sampling 0111→1000 as 1111).",
      "Putting combinational logic gates between the first and second flip-flop of a 2-FF synchronizer (steals precious T_res).",
    ],
    summary: [
      "Asynchronous signal crossings can trigger metastability whose failure rate shrinks exponentially with resolution time T_res.",
      "Keep zero combinational logic inside 2-FF synchronizers for single bits, and use Gray code or handshake protocols for multi-bit buses.",
    ],
    knowledgeCheck: [
      {
        id: "dig-ch10-q1",
        type: "conceptual",
        prompt: "Why should zero combinational gates ever be placed between FF1 and FF2 inside a 2-FF synchronizer?",
        options: [
          "Any gate delay subtracts directly from available settling time T_res, exponentially slashing MTBF",
          "Gates invert the clock signal",
          "2-FF synchronizers require analog resistors instead",
        ],
        correctIndex: 0,
        explanation: "Every 40 ps stolen from T_res reduces MTBF by a factor of e ≈ 2.718.",
        wrongReason: "Maximize T_res = T_clk − t_su − t_wire between FF1 and FF2.",
        chapterRef: "ch-10-digital-timing-and-logic-imp",
      },
      {
        id: "dig-ch10-q2",
        type: "numerical",
        prompt: "If available resolution time T_res increases by 2τ, by what factor does metastability MTBF multiply?",
        options: ["e² ≈ 7.39×", "2×", "20×"],
        correctIndex: 0,
        explanation: "MTBF ∝ exp(T_res/τ), so adding 2τ multiplies MTBF by exp(2) ≈ 7.39.",
        wrongReason: "MTBF grows exponentially, not linearly, with T_res.",
        chapterRef: "ch-10-digital-timing-and-logic-imp",
      },
      {
        id: "dig-ch10-q3",
        type: "mcq",
        prompt: "Why is it unsafe to pass an 8-bit binary counter directly through eight parallel 2-FF synchronizers?",
        options: [
          "Wire skew and independent random resolution can sample some old bits and some new bits ('data tearing')",
          "Flip-flops refuse to clock 8 bits at once",
          "Binary numbers exceed VDD",
        ],
        correctIndex: 0,
        explanation: "For example, 0111→1000 can be sampled randomly as 1111 or 0000; convert to Gray code or use a handshake/MUX first.",
        wrongReason: "Single-bit synchronizers guarantee metastability safety per wire, NOT multi-bit coherence across wires.",
        chapterRef: "ch-10-digital-timing-and-logic-imp",
      },
      {
        id: "dig-ch10-q4",
        type: "conceptual",
        prompt: "How does a 4-input FPGA Lookup Table (LUT4) implement arbitrary 4-variable Boolean logic?",
        options: [
          "By storing the 16-row truth table in SRAM configuration cells selected by a 16:1 multiplexer",
          "By etching custom aluminum wires in real time",
          "By running C code sequentially",
        ],
        correctIndex: 0,
        explanation: "A LUT acts as a tiny hardware truth-table memory indexed by the 4 logic inputs.",
        wrongReason: "FPGAs reprogram LUT SRAM bits rather than physically altering silicon masks.",
        chapterRef: "ch-10-digital-timing-and-logic-imp",
      },
      {
        id: "dig-ch10-q5",
        type: "application",
        prompt: "Between a Standard-Cell ASIC and an FPGA executing the same RTL, which typically achieves lower unit cost at 10 million chips and lower standby power?",
        options: ["Standard-Cell ASIC", "FPGA", "Both are identical"],
        correctIndex: 0,
        explanation: "ASICs avoid programmable routing switches and configuration SRAM overhead, slashing silicon area, unit cost at high volume, and power.",
        wrongReason: "FPGAs win on zero mask NRE and fast prototyping at low volumes, not at 10M-unit production.",
        chapterRef: "ch-10-digital-timing-and-logic-imp",
      },
    ],
    references: [
      "Harris, D. M., & Harris, S. L. Digital Design and Computer Architecture.",
      "Wakerly, J. F. Digital Design: Principles and Practices.",
    ],
    furtherExploration:
      "Continue to LAB-03 Digital Logic Foundry to construct and probe combinational and sequential gates in 2D/3D, or advance to Course 04 (VLSI Design).",
  },
];
