import { ChapterContent } from "@/types/learning";

export const VLSI_CHAPTERS_1_TO_4: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-vlsi-technology",
    number: 1,
    title: "Introduction to VLSI Technology",
    readingMinutes: 15,
    badgeTitle: "VLSI ARCHITECTURE SPECIALIST",
    introduction: {
      overview:
        "Very Large Scale Integration (VLSI) translates high-level algorithmic architectures into tens of billions of CMOS transistors wired through 10–15 stacked copper metal layers on a single monolithic silicon die.",
      whyItMatters:
        "Understanding the RTL-to-GDSII design abstraction hierarchy prevents local architectural choices from violating physical power density, wire congestion, or tape-out schedule constraints.",
      realWorldConnection:
        "Modern datacenter CPUs and mobile SoCs rely on EDA abstraction layers—Behavioral RTL, Gate Netlist, Floorplan, Placed/Routed GDSII—so engineering teams can sign off billion-gate chips accurately.",
      prerequisites: "Course 01 CMOS manufacturing overview and Course 03 synchronous digital logic.",
    },
    prerequisiteBridge:
      "Bridges Course 01 fabrication constraints and Course 03 RTL building blocks into structured Gajski-Kuhn Y-chart abstraction and technology scaling physics.",
    equationIds: ["VLSI-SCALE-001"],
    labPredictionPrompt:
      "Calculate why shrinking linear feature size by 0.7× without reducing supply voltage VDD proportionally forces chip power density upward.",
    learningObjectives: [
      "Navigate the Gajski-Kuhn Y-chart across Behavioral, Structural, and Physical domains.",
      "Distinguish Full-Custom, Standard-Cell ASIC, Gate-Array, and FPGA design styles by NRE vs. PPA.",
      "Compare classical constant-field Dennard scaling against post-Dennard dark-silicon power scaling.",
      "Quantify power-density impact when node geometry shrinks faster than supply voltage VDD.",
    ],
    foundationalConcepts: [
      "RTL-to-GDSII Flow: transforms synthesizable Verilog RTL into standard-cell netlists, physical floorplans, clock trees, routed metal geometries, and GDSII foundry masks.",
      "Dennard Constant-Field Scaling: shrinking L, W, tox, and VDD together by 1/κ (κ > 1) keeps electric field constant, raising transistor density by κ² while holding power density flat.",
      "Dark Silicon Limit: once Vth stopped scaling to cap leakage, VDD stalled near ~0.7–0.9 V so power density climbed roughly as κ² per node, forcing multicore/accelerator specialization.",
    ],
    detailedTheory: [
      {
        heading: "Abstraction Hierarchy and Standard-Cell Methodology",
        body: "Managing 10+ billion transistors is impossible at individual polygon level except inside SRAM bitcells and analog I/O macros. Digital blocks standardize on fixed-height, variable-width standard cells (INV, NAND, NOR, DFF) aligned in rows sharing continuous VDD/GND power rails. This modularity lets synthesis and place-and-route engines optimize millions of instances automatically.",
        assumptions: "Synchronous static CMOS standard-cell methodology.",
      },
      {
        heading: "Post-Dennard Scaling and Power Density Crisis",
        body: "Under ideal Dennard scaling (κ = 1.43, s = 0.7 per node), node capacitance per gate drops by s, frequency rises by 1/s, and VDD drops by s—leaving per-gate CV²f power reduced by s² while gate density doubles (1/s² ≈ 2×), preserving constant W/mm². After ~90 nm, subthreshold leakage prevented lowering VDD proportionally. When voltage scales only by α_V > s, power per gate scales as s · α_V² / s = α_V² (since f scales ~1/s and C scales ~s), pushing W/mm² up by (α_V / s)²!",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 1.1 — End-to-end VLSI RTL-to-GDSII flow spanning behavioral architecture, logic synthesis, physical P&R, and signoff.",
    },
    equations: [
      {
        label: "Non-Ideal Node Power Density Scaling",
        latex: "\\frac{P_{\\text{density,new}}}{P_{\\text{density,old}}} = \\left(\\frac{V_{DD,\\text{new}}}{V_{DD,\\text{old}}}\\right)^2 \\frac{f_{\\text{new}}}{f_{\\text{old}}} \\cdot \\frac{s}{s^2} = \\frac{\\alpha_V^2}{s^2}\\quad (\\text{at } f_{\\text{new}}/f_{\\text{old}} = 1/s)",
        variables: [
          { symbol: "s", meaning: "Linear node shrink factor (< 1, typically 0.7)", unit: "dimensionless" },
          { symbol: "\\alpha_V", meaning: "Supply voltage ratio VDD,new / VDD,old", unit: "dimensionless" },
          { symbol: "P_{\\text{density}}", meaning: "Active switching power per unit silicon area", unit: "W/mm²" },
        ],
      },
    ],
    derivationSteps: [
      "Compute per-gate dynamic power ratio: (C_new/C_old)(V_new/V_old)²(f_new/f_old) = s · α_V² · (1/s) = α_V².",
      "Compute transistor count per unit area increase: 1 / s².",
      "Multiply per-gate power ratio by density gain to obtain area power-density factor α_V² / s².",
    ],
    workedExample: {
      title: "Post-Dennard Power Density Jump Across a Process Shrink",
      given: "Process scales linearly by s = 0.70 (density increases 1/0.49 = 2.04×), frequency scales by 1/s = 1.43×, while supply voltage only trims from 1.00 V to 0.90 V (α_V = 0.90).",
      required: "Relative increase in active power density P_density,new / P_density,old.",
      formulaLatex: "\\frac{P_{\\text{density,new}}}{P_{\\text{density,old}}} = \\frac{\\alpha_V^2}{s^2}",
      substitution: "Ratio = (0.90)² / (0.70)²",
      calculation: "0.81 / 0.49 = 1.653",
      finalAnswer: "1.65× higher power density (+65%)",
      interpretation:
        "Running all transistors simultaneously at the scaled frequency boosts heat flux by 65% in a single generation, forcing power gating and heterogeneous specialization.",
    },
    applications: [
      "Chiplets partition massive processors into smaller dies joined via silicon interposers to rescue yield while managing thermal spread.",
      "Hardware accelerators deliver 10×–100× better energy/operation than general-purpose cores to stay within smartphone 5 W thermal envelopes.",
    ],
    commonMistakes: [
      "Assuming Moore's Law (transistor density doubling) automatically reduces total chip power without lowering VDD.",
      "Confusing standard-cell ASIC NRE costs (millions for masks) with FPGA prototyping NRE (zero masks, higher unit silicon price).",
    ],
    summary: [
      "VLSI design tames billion-gate complexity via strict behavioral, structural, and physical abstraction domains.",
      "Post-Dennard voltage stagnation forces power-aware architecture rather than brute-force clock frequency scaling.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch1-q1",
        type: "numerical",
        prompt: "If a process node shrinks by s = 0.70 while keeping VDD completely unchanged (α_V = 1.0) and scaling f by 1/s, how much does active power density rise?",
        options: ["~2.04×", "~1.43×", "1.00× (stays constant)"],
        correctIndex: 0,
        explanation: "α_V² / s² = 1.0² / 0.49 = 2.04× more heat per square millimeter.",
        wrongReason: "Constant power density only held when α_V equaled s (Dennard scaling).",
        chapterRef: "ch-01-introduction-to-vlsi-technology",
      },
      {
        id: "vlsi-ch1-q2",
        type: "conceptual",
        prompt: "What does 'Dark Silicon' refer to in modern post-Dennard SoC design?",
        options: [
          "Portions of a die that must stay powered off or throttled simultaneously to stay within thermal cooling limits",
          "Unpolished black backside silicon wafers",
          "Defective SRAM bits masked at wafer sort",
        ],
        correctIndex: 0,
        explanation: "Because power density climbs past cooling limits when VDD stops scaling, not all transistors can switch full-blast at once.",
        wrongReason: "Dark silicon is a thermal/power-budget limitation rather than an optical or defect phenomenon.",
        chapterRef: "ch-01-introduction-to-vlsi-technology",
      },
      {
        id: "vlsi-ch1-q3",
        type: "mcq",
        prompt: "In the Gajski-Kuhn Y-chart, moving from a Verilog module description down to a standard-cell gate netlist corresponds to which step?",
        options: ["Logic Synthesis", "Chemical-Mechanical Polishing", "LVS Verification"],
        correctIndex: 0,
        explanation: "Logic synthesis translates behavioral/RTL code into a structural gate-level netlist mapped to library cells.",
        wrongReason: "LVS checks final extracted layout against the schematic/netlist.",
        chapterRef: "ch-01-introduction-to-vlsi-technology",
      },
      {
        id: "vlsi-ch1-q4",
        type: "conceptual",
        prompt: "Why do digital ASIC designers rely on fixed-height standard cells instead of laying out every logic gate custom by hand?",
        options: [
          "Uniform cell height allows automated row placement and shared continuous VDD/GND rails",
          "Fixed height doubles transistor electron mobility",
          "Automated tools prohibit VDD rails",
        ],
        correctIndex: 0,
        explanation: "Standard cell row uniformity enables automated placement and routing across millions of gates.",
        wrongReason: "Standard-cell height uniformity is purely a physical layout automation enabler.",
        chapterRef: "ch-01-introduction-to-vlsi-technology",
      },
      {
        id: "vlsi-ch1-q5",
        type: "application",
        prompt: "Which fabrication cost structure characterizes a 5 nm ASIC relative to an FPGA?",
        options: [
          "Very high upfront mask/engineering NRE, very low marginal die cost at million-unit volume",
          "Zero upfront NRE and zero design time",
          "Reprogrammable SRAM routing fabric in the field",
        ],
        correctIndex: 0,
        explanation: "Mask sets and verification cost tens of millions upfront, amortized only over high production volumes.",
        wrongReason: "Zero mask NRE and field reprogrammability describe FPGAs, not ASICs.",
        chapterRef: "ch-01-introduction-to-vlsi-technology",
      },
    ],
    references: [
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design: A Circuits and Systems Perspective.",
      "Rabaey, J. M., Chandrakasan, A., & Nikolic, B. Digital Integrated Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 2 to analyze physical CMOS layout layers, latchup guard rings, and distributed wire RC delay.",
  },
  {
    id: "ch-02-cmos-fabrication-and-device-fund",
    number: 2,
    title: "CMOS Fabrication and Device Fundamentals",
    readingMinutes: 16,
    badgeTitle: "INTERCONNECT & LATCHUP ENGINEER",
    introduction: {
      overview:
        "In physical VLSI layouts, transistors sit fast and tiny while long Back-End-of-Line (BEOL) copper wires impose dominant RC delay and parasitic coupling. Simultaneously, parasitic substrate bipolar structures can trigger destructive CMOS latchup if well taps are sparse.",
      whyItMatters:
        "In advanced nodes below 28 nm, interconnect RC delay exceeds gate delay—making wire sizing, upper thick metal promotion, and repeater buffering mandatory.",
      realWorldConnection:
        "Standard-cell libraries enforce strict periodic substrate/well tap cells every 15–30 µm specifically to clamp well resistance below the ~0.7 V latchup trigger threshold.",
      prerequisites: "Course 01 metallization and Course 02 p-n junction forward bias.",
    },
    prerequisiteBridge:
      "Builds directly on Course 01 BEOL metal stacks and Course 02 parasitic p-n wells (without repeating wafer fabrication physics); introduces Elmore distributed wire delay and latchup prevention.",
    equationIds: ["VLSI-WIRE-001"],
    labPredictionPrompt:
      "Predict how much faster a 2 mm global metal interconnect propagates if a single inverting repeater buffer is inserted at its 1 mm midpoint.",
    learningObjectives: [
      "Identify CMOS physical layout mask layers (N-well, Active/Diffusion, Poly/Gate, Contact, Metal1..MetalN, Via).",
      "Diagnose CMOS parasitic PNPN thyristor latchup and design guard rings/tap cells to suppress it.",
      "Apply the distributed Elmore wire delay model τ_wire = 0.5 · r_w · c_w · L².",
      "Calculate delay improvement from inserting optimal repeaters to linearize quadratic L² interconnect delay.",
    ],
    foundationalConcepts: [
      "Distributed Elmore Delay (0.5 · R_w · C_w): an unbuffered wire of length L has resistance R_w = r_w L and capacitance C_w = c_w L, so its RC delay grows quadratically as L².",
      "Repeater Buffering: chopping a wire into K equal segments cuts wire delay per segment by K², turning quadratic O(L²) delay into linear O(L) growth.",
      "CMOS Latchup (PNPN SCR): lateral PNP and vertical NPN parasitic transistors share feedback across well/substrate resistances; if R_sub·I_sub > 0.7 V, positive feedback shorts VDD to GND.",
    ],
    detailedTheory: [
      {
        heading: "Distributed Interconnect RC Scaling and Repeaters",
        body: "Unlike lumped discrete resistors and capacitors, on-chip metal lines distribute series resistance r_w (Ω/µm) alongside parallel capacitance c_w (fF/µm) to ground and neighboring wires. Integrating the Elmore RC ladder yields step delay τ_50% ≈ 0.38 r_w c_w L² (commonly bounded as 0.5 r_w c_w L² for time-constant τ). Halving an unbuffered wire into two 0.5 L segments reduces pure wire RC by 4× per half (2× overall wire delay), offsetting the added buffer delay.",
        assumptions: "Distributed RC wire driven by ideal step source (negligible driver Ron and inductance L).",
      },
      {
        heading: "Tap Cells and Latchup Immunity",
        body: "In bulk CMOS, a PMOS p⁺ source inside an n-well sitting next to an NMOS n⁺ source inside a p-substrate forms a cross-coupled pnp/npn pair. Current spikes from ESD or overshoot can forward-bias one base-emitter junction if substrate/well spreading resistance R_well or R_sub is too high. Frequent low-resistance p⁺ substrate taps (to GND) and n⁺ well taps (to VDD) shunt stray current harmlessly away.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 2.1 — Cross-sectional CMOS latchup parasitic PNPN feedback path alongside distributed RC wire repeater segmentation.",
    },
    equations: [
      {
        label: "Distributed Elmore Wire Time Constant",
        latex: "\\tau_{\\text{wire}} = \\frac{1}{2} R_w C_w = \\frac{1}{2} r_w c_w L^2",
        variables: [
          { symbol: "r_w", meaning: "Interconnect resistance per unit length", unit: "Ω/µm" },
          { symbol: "c_w", meaning: "Interconnect capacitance per unit length", unit: "fF/µm" },
          { symbol: "L", meaning: "Total wire length", unit: "µm" },
        ],
      },
    ],
    derivationSteps: [
      "Sum infinitesimal resistance r_w dx × downstream capacitance c_w (L − x) from x = 0 to L.",
      "Evaluate integral ∫₀^L r_w c_w (L − x) dx = r_w c_w L² / 2 = ½ R_w C_w.",
      "Repeat for two equal halves L/2: total wire-only time constant becomes 2 × ½ r_w c_w (L/2)² = ½ τ_wire (a 2× wire delay reduction).",
    ],
    workedExample: {
      title: "Quadratic Interconnect Delay and Midpoint Repeater Benefit",
      given: "M4 copper route has r_w = 0.25 Ω/µm, c_w = 0.20 fF/µm, length L = 2000 µm (2.0 mm). A midpoint repeater adds intrinsic buffer delay t_buf = 25 ps.",
      required: "Unbuffered wire time constant τ_unbuf vs. total wire + buffer delay with one midpoint repeater.",
      formulaLatex: "\\tau_{\\text{unbuf}} = 0.5\\,r_w c_w L^2, \\qquad \\tau_{\\text{2seg}} = 2 \\times 0.5\\,r_w c_w (L/2)^2 + t_{\\text{buf}}",
      substitution: "R_w = 0.25 × 2000 = 500 Ω;  C_w = 0.20 × 2000 = 400 fF;  Each half: R_half = 250 Ω, C_half = 200 fF",
      calculation: "τ_unbuf = 0.5 × 500 × 400×10⁻¹⁵ = 100.0 ps;  τ_2seg = 2 × (0.5 × 250 × 200×10⁻¹⁵) + 25 ps = 50.0 + 25.0 = 75.0 ps",
      finalAnswer: "Unbuffered: 100.0 ps,  With 1 Repeater: 75.0 ps (25% faster)",
      interpretation:
        "For longer 8 mm die-crossing buses, unbuffered quadratic delay balloons 16× to 1600 ps, whereas evenly spaced repeaters keep delay linear around ~400 ps.",
    },
    applications: [
      "Global clock spines and buses route on thick upper metals (M8–M10) where wider cross-sections drop r_w dramatically.",
      "Double-guard-ringed p⁺/n⁺ straps surround high-current I/O ESD pads to guarantee latchup immunity above 200 mA trigger current.",
    ],
    commonMistakes: [
      "Forgetting the factor of 0.5 in distributed RC delay (treating distributed wire capacitance as sitting lumped all at the far end).",
      "Placing repeaters on lower M1/M2 routing tracks without considering routing blockage and power grid congestion.",
    ],
    summary: [
      "Unbuffered on-chip wire delay scales as L²; inserting repeaters converts long interconnect delay to linear O(L) scaling.",
      "Periodic well and substrate tap cells shunt stray currents to prevent destructive CMOS PNPN latchup.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch2-q1",
        type: "numerical",
        prompt: "If an unbuffered M3 wire's length triples (3×) without repeaters, by what factor does its intrinsic RC delay τ_wire increase?",
        options: ["9×", "3×", "27×"],
        correctIndex: 0,
        explanation: "Because τ_wire = 0.5 r_w c_w L², tripling L multiplies wire delay by 3² = 9×.",
        wrongReason: "Both resistance and capacitance scale linearly with L, so their product scales as L².",
        chapterRef: "ch-02-cmos-fabrication-and-device-fund",
      },
      {
        id: "vlsi-ch2-q2",
        type: "conceptual",
        prompt: "Why do standard-cell digital blocks insert periodic 'tap cells' every ~20 µm across every row?",
        options: [
          "To tie p-substrate to GND and n-well to VDD with low resistance, preventing parasitic latchup",
          "To add deliberate RC delay to data signals",
          "To connect M1 directly to M10",
        ],
        correctIndex: 0,
        explanation: "Keeping R_sub and R_well small prevents stray currents from reaching ~0.7 V and firing the parasitic PNPN thyristor.",
        wrongReason: "Tap cells stabilize bulk/well potential rather than carrying logic signals.",
        chapterRef: "ch-02-cmos-fabrication-and-device-fund",
      },
      {
        id: "vlsi-ch2-q3",
        type: "mcq",
        prompt: "Why do upper thick metal layers (M7–M10) carry clock trunks and long buses instead of M1/M2?",
        options: [
          "Upper metals are thicker and wider, yielding much lower resistance per micrometer r_w",
          "Lower metals cannot conduct DC current",
          "Upper metals eliminate transistor capacitance",
        ],
        correctIndex: 0,
        explanation: "Tall thick upper metal profiles lower sheet resistance and line RC time constants for global distribution.",
        wrongReason: "M1/M2 have high sheet resistance suited only for tight local standard-cell routing.",
        chapterRef: "ch-02-cmos-fabrication-and-device-fund",
      },
      {
        id: "vlsi-ch2-q4",
        type: "conceptual",
        prompt: "Why does inserting too many repeaters along a short 100 µm wire make total path delay WORSE instead of better?",
        options: [
          "Each buffer adds fixed intrinsic gate delay that exceeds the tiny RC reduction on a short wire",
          "Repeaters invert clock polarity permanently",
          "Short wires obey negative resistance",
        ],
        correctIndex: 0,
        explanation: "There is an optimal repeater spacing L_opt where incremental wire delay reduction balances intrinsic repeater delay.",
        wrongReason: "Repeaters pay fixed intrinsic delay; they only pay off once L exceeds critical repeater distance.",
        chapterRef: "ch-02-cmos-fabrication-and-device-fund",
      },
      {
        id: "vlsi-ch2-q5",
        type: "application",
        prompt: "Which layout practice lowers capacitive crosstalk between two critical adjacent signal nets running parallel on Metal 4?",
        options: [
          "Increasing wire-to-wire spacing ('NDR' non-default spacing) or shielding with grounded wires between them",
          "Routing both signals directly over each other on M4 and M5 for 5 mm",
          "Narrowing both wires to minimum width with minimum pitch",
        ],
        correctIndex: 0,
        explanation: "Extra spacing or grounded shield traces cut lateral inter-wire Miller coupling capacitance C_c.",
        wrongReason: "Long parallel minimum-pitch runs maximize lateral fringe capacitance and crosstalk glitches.",
        chapterRef: "ch-02-cmos-fabrication-and-device-fund",
      },
    ],
    references: [
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design: A Circuits and Systems Perspective.",
      "Rabaey, J. M., Chandrakasan, A., & Nikolic, B. Digital Integrated Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 3 to size multi-stage CMOS logic gates optimally using Logical Effort.",
  },
  {
    id: "ch-03-cmos-logic-design",
    number: 3,
    title: "CMOS Logic Design",
    readingMinutes: 18,
    badgeTitle: "LOGICAL EFFORT ARCHITECT",
    introduction: {
      overview:
        "Complex static CMOS gates combine series-parallel NMOS pull-down and dual PMOS pull-up trees, while Logical Effort theory provides an algebraic closed-form method to pick optimal transistor sizes and stage counts for minimum delay.",
      whyItMatters:
        "Simply making every gate huge wastes area and power without always accelerating the path; Logical Effort reveals the exact sizing ratio needed between stages.",
      realWorldConnection:
        "High-speed adders, clock drivers, and SRAM wordline decoders apply Logical Effort to drive large off-gate capacitances in minimal picoseconds.",
      prerequisites: "Course 02 Chapter 12 CMOS inverter sizing and Course 03 De Morgan gate synthesis.",
    },
    prerequisiteBridge:
      "Extends Course 02 symmetric CMOS sizing from single inverters into arbitrary multi-input NAND/NOR/AOI static cells and multi-stage Logical Effort delay minimization.",
    equationIds: ["VLSI-LE-001"],
    labPredictionPrompt:
      "Predict the logical effort g of a 2-input NOR gate compared to a 2-input NAND gate when PMOS mobility is half NMOS mobility (μn/μp = 2).",
    learningObjectives: [
      "Construct static CMOS compound gates (AOI21, OAI22) using dual series/parallel pull-down and pull-up networks.",
      "Compute logical effort g, electrical effort h = C_out/C_in, and parasitic delay p for standard CMOS cells.",
      "Derive minimum-delay stage sizing along a multi-stage path using equal stage effort f̂ = F^(1/N).",
      "Choose optimal number of logic/inverter stages N for driving massive capacitive loads.",
    ],
    foundationalConcepts: [
      "Logical Effort (g): ratio of a gate's input capacitance to an inverter's input capacitance when both deliver identical output drive current (INV g = 1, NAND2 g = 4/3, NOR2 g = 5/3 assuming μn = 2μp).",
      "Electrical Effort (h = C_out / C_in): fan-out loading ratio seen by a stage.",
      "Equal Effort Principle: a multi-stage path achieves minimum delay when every gate bears equal effort f_i = g_i h_i = (G · B · H)^(1/N).",
    ],
    detailedTheory: [
      {
        heading: "Static CMOS Sizing and Compound Gates",
        body: "Assuming unit NMOS width = 1 and unit PMOS width = 2 (for matched μn/μp = 2), a unit inverter has input capacitance C_in = 1 + 2 = 3 units. A 2-input NAND puts two NMOS in series (each must double to width 2 for equal pull-down resistance) and two PMOS in parallel (width 2 each), giving C_in = 2 + 2 = 4 → logical effort g_NAND2 = 4/3. A 2-input NOR puts two PMOS in series (each width 4!) and two NMOS in parallel (width 1), giving C_in = 1 + 4 = 5 → g_NOR2 = 5/3.",
        assumptions: "Elmore delay normalization τ = 3RC, μn/μp = 2, constant parasitic cap ratio γ = 1.",
      },
      {
        heading: "Path Logical Effort Minimization",
        body: "Across an N-stage chain with Path Logical Effort G = Π g_i, Branching Effort B = Π b_i, and Path Electrical Effort H = C_load / C_in,1, total Path Effort is F = G·B·H. By the AM-GM inequality, normalized delay D = Σ(g_i h_i + p_i) is minimized strictly when every stage carries equal effort f̂ = F^(1/N), yielding minimum delay D_min = N F^(1/N) + Σ p_i. Working backward from C_load fixes every gate's size: C_in,i = g_i C_out,i / f̂.",
      },
    ],
    diagram: {
      kind: "logic-gates",
      caption: "Figure 3.1 — Unit-resistance transistor sizing for INV, NAND2, and NOR2 static CMOS topologies.",
    },
    equations: [
      {
        label: "Logical Effort Path Delay Minimization",
        latex: "F = G B H, \\qquad \\hat{f} = F^{1/N}, \\qquad D_{\\min} = N F^{1/N} + P, \\qquad C_{in,i} = \\frac{g_i C_{out,i}}{\\hat{f}}",
        variables: [
          { symbol: "G, B, H", meaning: "Path logical, branching, and electrical efforts", unit: "dimensionless" },
          { symbol: "\\hat{f}", meaning: "Optimal per-stage effort", unit: "dimensionless" },
          { symbol: "P", meaning: "Sum of intrinsic stage parasitic delays ∑ p_i", unit: "normalized τ" },
          { symbol: "D_{\\min}", meaning: "Minimum normalized path delay", unit: "normalized τ" },
        ],
      },
    ],
    derivationSteps: [
      "Sum single-stage normalized delay d_i = g_i h_i + p_i across all N stages.",
      "Note product Π(g_i h_i) = G·B·H = F is constant regardless of intermediate gate sizes.",
      "Minimize ∑(g_i h_i) subject to fixed product F, enforcing equal effort g_i h_i = F^(1/N) at every stage.",
    ],
    workedExample: {
      title: "3-Stage CMOS Path Sizing via Logical Effort",
      given: "3-stage chain: NAND2 (g1 = 4/3, p1 = 2) → NOR2 (g2 = 5/3, p2 = 2) → INV (g3 = 1, p3 = 1), zero branching (B = 1), driving C_load = 64 C_in,1 (H = 64).",
      required: "Path effort F, optimal stage effort f̂, minimum normalized delay D_min, and optimal intermediate gate input capacitances relative to C_in,1.",
      formulaLatex: "F = \\frac{4}{3}\\cdot\\frac{5}{3}\\cdot 1 \\cdot 64, \\qquad \\hat{f} = F^{1/3}, \\qquad C_{in,i} = \\frac{g_i C_{out,i}}{\\hat{f}}",
      substitution: "G = 20/9 = 2.222;  F = (20/9) × 64 = 142.22;  P = 2 + 2 + 1 = 5",
      calculation: "f̂ = (142.22)^(1/3) = 5.220;  D_min = 3(5.220) + 5 = 20.66 τ;  C_in,3 = (1 × 64)/5.22 = 12.26 C_in,1;  C_in,2 = (5/3 × 12.26)/5.22 = 3.91 C_in,1",
      finalAnswer: "F = 142.2,  f̂ = 5.22,  D_min = 20.66 τ,  C_in,2 = 3.91×,  C_in,3 = 12.26×",
      interpretation:
        "Progressive ~3.9× and ~12.3× gate sizing achieves balanced 5.22 effort per stage—close to the ideal ~4 stage-effort sweet spot.",
    },
    applications: [
      "Compound AOI21 / OAI21 gates merge two logic levels into one stage, eliminating intermediate drain diffusion parasitics.",
      "High-load clock drivers target f̂ ≈ 3.6–4.0 by adding extra even inverter stages whenever f̂ exceeds ~6.",
    ],
    commonMistakes: [
      "Forgetting to include branching effort B when off-path side loads tap intermediate nodes.",
      "Assuming NOR gates have the same logical effort as NAND gates despite wide series PMOS stacks.",
    ],
    summary: [
      "Dual pull-up/pull-down networks give NAND lower logical effort than NOR in standard bulk CMOS.",
      "Logical Effort yields closed-form gate sizing by equalizing stage effort g_i h_i = (GBH)^(1/N) across the path.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch3-q1",
        type: "numerical",
        prompt: "Under standard μn = 2μp sizing, what is the logical effort g of a 3-input NAND gate (3 series NMOS of width 3, 3 parallel PMOS of width 2)?",
        options: ["5/3", "7/3", "3/3"],
        correctIndex: 0,
        explanation: "Each input pin sees NMOS(3) + PMOS(2) = 5 capacitance units compared to inverter 3 units → g = 5/3.",
        wrongReason: "Sum one series NMOS (width 3) plus one parallel PMOS (width 2), then divide by unit inverter 3.",
        chapterRef: "ch-03-cmos-logic-design",
      },
      {
        id: "vlsi-ch3-q2",
        type: "conceptual",
        prompt: "Why does Logical Effort generally recommend avoiding 4-input static NOR gates on critical speed paths?",
        options: [
          "Four series slow PMOS transistors require huge width (8×) for matched drive, inflating input capacitance and logical effort g = 9/3 = 3",
          "4-input NOR gates violate static power rules",
          "PMOS cannot be wired in series",
        ],
        correctIndex: 0,
        explanation: "Series PMOS stacks impose heavy input capacitance and high internal drain parasitics.",
        wrongReason: "Calculate g_NOR4 = (1 + 4×2)/3 = 3 vs. g_NAND4 = (4 + 2)/3 = 2.",
        chapterRef: "ch-03-cmos-logic-design",
      },
      {
        id: "vlsi-ch3-q3",
        type: "mcq",
        prompt: "What happens to optimal per-stage effort f̂ if you insert an inverter stage into a chain that currently has f̂ = 16?",
        options: [
          "Adding stages reduces f̂ drastically toward the ~4 optimum, cutting total delay",
          "Total delay increases regardless of load",
          "Path effort F drops to zero",
        ],
        correctIndex: 0,
        explanation: "When f̂ ≫ 4, adding inverter stages lowers N·F^(1/N) far more than it adds parasitic delay p_inv = 1.",
        wrongReason: "Remember optimal stage effort near 3.6–4 minimizes delay for fixed C_load/C_in.",
        chapterRef: "ch-03-cmos-logic-design",
      },
      {
        id: "vlsi-ch3-q4",
        type: "conceptual",
        prompt: "In a static CMOS AOI21 gate computing Y = \\overline{(A\\cdot B) + C}, how are the NMOS pull-down transistors arranged?",
        options: [
          "(A and B in series), connected in parallel with transistor C",
          "(A and B in parallel), connected in series with C",
          "All three A, B, C in series",
        ],
        correctIndex: 0,
        explanation: "Pull-down matches uncomplemented SOP inside the inversion bar: A·B (series) + C (parallel).",
        wrongReason: "AND maps to series NMOS; OR maps to parallel NMOS.",
        chapterRef: "ch-03-cmos-logic-design",
      },
      {
        id: "vlsi-ch3-q5",
        type: "application",
        prompt: "If a single inverter drives both the target path load (C_on = 10 fF) and an identical side branch (C_off = 30 fF), what is the branching effort b?",
        options: ["4", "3", "0.25"],
        correctIndex: 0,
        explanation: "b = (C_on + C_off) / C_on = (10 + 30) / 10 = 4.",
        wrongReason: "Branching effort is total capacitance divided by on-path capacitance.",
        chapterRef: "ch-03-cmos-logic-design",
      },
    ],
    references: [
      "Sutherland, I., Sproull, B., & Harris, D. Logical Effort: Designing Fast CMOS Circuits.",
      "Weste, N. H. E., & Harris, D. M. CMOS VLSI Design: A Circuits and Systems Perspective.",
    ],
    furtherExploration: "Proceed to Chapter 4 to describe multi-bit hardware architectures structurally and behaviorally in Verilog HDL.",
  },
  {
    id: "ch-04-verilog-hdl-fundamentals",
    number: 4,
    title: "Verilog HDL Fundamentals",
    readingMinutes: 16,
    badgeTitle: "VERILOG HDL SPECIALIST",
    introduction: {
      overview:
        "Verilog Hardware Description Language (HDL) models concurrent physical hardware circuits—wires, registers, multiplexers, and arithmetic datapaths—rather than sequential software threads.",
      whyItMatters:
        "Every bit-width mismatch, unsigned-vs-signed operator bug, or accidental latch inference in Verilog directly synthesizes into buggy silicon gates or truncated arithmetic.",
      realWorldConnection:
        "Industry ASIC/FPGA teams write strictly parameterized, lint-clean Verilog/SystemVerilog modules that simulate identically in event-driven testbenches and synthesize cleanly in EDA tools.",
      prerequisites: "Course 03 binary arithmetic and combinational/sequential logic blocks.",
    },
    prerequisiteBridge:
      "Encodes Course 03 Boolean gates, adders, and flip-flops into concurrent synthesizable Verilog constructs and exact fixed-point bit-growth algebra.",
    equationIds: ["VLSI-VER-001"],
    labPredictionPrompt:
      "Determine how many total output bits are needed to prevent overflow when accumulating 64 signed 12-bit sensor readings.",
    learningObjectives: [
      "Distinguish `wire` continuous structural assignments (`assign`) from `reg`/`logic` procedural assignments (`always`).",
      "Contrast sensitivity-list combinational blocks (`always @(*)`) vs. edge-triggered sequential blocks (`always @(posedge clk)`).",
      "Eliminate unintended latch inference by assigning default values across all `if`/`case` branches.",
      "Size bit-widths accurately for unsigned/signed addition, multiplication, and accumulation without silent truncation.",
    ],
    foundationalConcepts: [
      "Concurrency vs. Software Execution: multiple `assign` and `always` blocks represent parallel physical circuits running simultaneously every nanosecond.",
      "Bit-Growth Rules: adding two N-bit values needs N+1 bits; adding K operands needs N + ⌈log2 K⌉ bits; multiplying M × K bits yields M + K bits.",
      "Accidental Latch Prevention: incomplete `if` or `case` paths inside combinational `always @(*)` blocks instruct synthesis to 'remember' previous state—creating unwanted level-sensitive latches.",
    ],
    detailedTheory: [
      {
        heading: "Verilog Abstraction Levels and Signal Types",
        body: "Structural Verilog instantiates explicit gate/module primitives wired together. Behavioral Dataflow (`assign out = sel ? a : b;`) infers continuous combinational logic driving `wire` nets. Procedural `always` blocks drive `reg` variables: sensitivity `@(*)` infers combinational MUX/logic trees, whereas `@(posedge clk)` infers edge-triggered D flip-flops with optional synchronous or asynchronous reset.",
        assumptions: "IEEE 1364-2001 / SystemVerilog synthesizable RTL subset.",
      },
      {
        heading: "Bit-Width Growth and Signed Arithmetic Traps",
        body: "In Verilog, mixing unsigned and signed signals inside one expression silently coerces the entire expression to UNSIGNED—corrupting negative two's-complement comparisons or shifts! Explicit `signed` declarations plus exact bit-width sizing prevent overflow: multiplying an M-bit operand by a K-bit operand requires M + K bits, and summing P terms of N bits requires N + ⌈log2 P⌉ bits.",
      },
    ],
    diagram: {
      kind: "vlsi-flow",
      caption: "Figure 4.1 — Synthesizable Verilog mapping: `assign` / `always @(*)` to combinational cloud vs. `@(posedge clk)` to D-FF.",
    },
    equations: [
      {
        label: "Hardware Datapath Bit-Growth Rules",
        latex: "W_{\\text{mult}} = M + K, \\qquad W_{\\text{acc}} = N + \\lceil \\log_2 P \\rceil",
        variables: [
          { symbol: "M, K", meaning: "Multiplier input operand bit widths", unit: "bits" },
          { symbol: "N", meaning: "Single sample bit width", unit: "bits" },
          { symbol: "P", meaning: "Number of accumulated samples", unit: "samples" },
        ],
      },
    ],
    derivationSteps: [
      "Worst-case unsigned M×K product (2^M − 1)(2^K − 1) < 2^(M+K), fitting strictly within M + K bits.",
      "Summing P numbers bounded by 2^N reaches at most P · 2^N, requiring ⌈log2 P⌉ guard bits above N.",
      "For signed two's-complement products, M + K bits also hold (−2^(M−1))(−2^(K−1)) = +2^(M+K−2) safely without sign wrap.",
    ],
    workedExample: {
      title: "DSP Multiply-Accumulate (MAC) Register Bit-Width Sizing",
      given: "A Verilog FIR filter multiplies 12-bit signed ADC samples (M = 12) by 10-bit signed coefficients (K = 10) and accumulates P = 64 consecutive products.",
      required: "Exact non-overflowing multiplier output width W_mult and final accumulator width W_acc.",
      formulaLatex: "W_{\\text{mult}} = M + K, \\qquad W_{\\text{acc}} = W_{\\text{mult}} + \\lceil \\log_2 P \\rceil",
      substitution: "W_mult = 12 + 10;  log2(64) = 6 guard bits",
      calculation: "W_mult = 22 bits;  W_acc = 22 + 6 = 28 bits",
      finalAnswer: "Product = 22 bits (signed [21:0]),  Accumulator = 28 bits (signed [27:0])",
      interpretation:
        "Truncating the accumulator to 24 bits instead of 28 would wrap large positive filter outputs into huge negative numbers during full-scale step inputs.",
    },
    applications: [
      "Parameterized `generate` loops build scalable N-bit parallel prefix adders and systolic tensor arrays from one clean source file.",
      "Arithmetic right shift (`>>>`) in signed Verilog preserves the MSB sign bit, whereas `>>` inserts zeros and breaks negative division.",
    ],
    commonMistakes: [
      "Using `always @(posedge clk)` and forgetting reset initialization, leaving simulation `X` unknowns propagating everywhere.",
      "Writing `if (en) y = a;` inside `always @(*)` without an `else`, inferring a dangerous transparent latch.",
    ],
    summary: [
      "Verilog `always @(*)` infers combinational logic (requiring complete branch coverage), while `always @(posedge clk)` infers flip-flops.",
      "Multiply widths add (`M + K`) and multi-term accumulation adds `⌈log2 P⌉` guard bits.",
    ],
    knowledgeCheck: [
      {
        id: "vlsi-ch4-q1",
        type: "numerical",
        prompt: "What minimum bit width holds the exact unsigned sum of 16 samples of 8-bit numbers without overflow?",
        options: ["12 bits", "9 bits", "16 bits"],
        correctIndex: 0,
        explanation: "W_acc = 8 + log2(16) = 8 + 4 = 12 bits (max sum 16 × 255 = 4080 ≤ 4095 = 2¹² − 1).",
        wrongReason: "Each doubling of summed terms adds 1 guard bit.",
        chapterRef: "ch-04-verilog-hdl-fundamentals",
      },
      {
        id: "vlsi-ch4-q2",
        type: "conceptual",
        prompt: "What hardware circuit does `always @(*) begin if (sel) out = data; end` (missing `else`) synthesize into?",
        options: [
          "An unintended transparent latch holding `out` whenever `sel = 0`",
          "An edge-triggered D flip-flop",
          "A combinational XOR gate",
        ],
        correctIndex: 0,
        explanation: "Because `out` is not assigned when `sel = 0`, synthesis infers state retention via a level-sensitive latch.",
        wrongReason: "Add a default assignment `out = 0;` at the top of `always @(*)` to guarantee pure combinational logic.",
        chapterRef: "ch-04-verilog-hdl-fundamentals",
      },
      {
        id: "vlsi-ch4-q3",
        type: "mcq",
        prompt: "Inside a `signed` Verilog module, which shift operator preserves negative sign extension when dividing by 2?",
        options: [">>> (arithmetic right shift)", ">> (logical right shift)", "<< (left shift)"],
        correctIndex: 0,
        explanation: "`>>>` replicates the MSB sign bit into vacated upper bits (only when operand is declared `signed`).",
        wrongReason: "Logical `>>` shifts in zero regardless of sign.",
        chapterRef: "ch-04-verilog-hdl-fundamentals",
      },
      {
        id: "vlsi-ch4-q4",
        type: "conceptual",
        prompt: "Why does `assign y = a & b;` require `y` to be declared as `wire` (or `logic`) rather than Verilog-2001 `reg`?",
        options: [
          "Continuous assignments drive nets continuously without procedural storage",
          "Continuous assignments run only once at startup",
          "`reg` cannot store 1-bit values",
        ],
        correctIndex: 0,
        explanation: "`assign` outputs continuously reflect driving inputs via a net (`wire`), whereas `reg` is driven inside `always`/`initial` procedural blocks.",
        wrongReason: "Do not confuse Verilog keyword `reg` with physical flip-flop—only `@(posedge clk)` infers flip-flops.",
        chapterRef: "ch-04-verilog-hdl-fundamentals",
      },
      {
        id: "vlsi-ch4-q5",
        type: "application",
        prompt: "What happens if a Verilog expression adds `reg signed [7:0] a` and `reg [7:0] b` (unsigned) without casting?",
        options: [
          "Verilog silently evaluates the entire addition as unsigned, corrupting negative values of `a`",
          "Verilog widens both to 32-bit floating point",
          "Synthesis crashes unconditionally",
        ],
        correctIndex: 0,
        explanation: "Per IEEE Verilog rules, mixing any unsigned operand coerces the whole operation to unsigned!",
        wrongReason: "Always explicitly cast `$signed({1'b0, b})` when combining signed and unsigned buses.",
        chapterRef: "ch-04-verilog-hdl-fundamentals",
      },
    ],
    references: [
      "Palnitkar, S. Verilog HDL: A Guide to Digital Design and Synthesis.",
      "Harris, D. M., & Harris, S. L. Digital Design and Computer Architecture.",
    ],
    furtherExploration: "Proceed to Chapter 5 to master blocking vs. non-blocking RTL coding conventions and synchronous pipelining.",
  },
];
