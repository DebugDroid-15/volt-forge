import { ChapterContent } from "@/types/learning";

export const PCB_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-signal-integrity-and-crosstalk",
    number: 6,
    title: "Signal Integrity and Crosstalk",
    readingMinutes: 17,
    badgeTitle: "SIGNAL INTEGRITY ENGINEER",
    introduction: {
      overview:
        "Fast digital edges (<1 ns) turn impedance discontinuities into ringing reflections and couple inductively/capacitively onto neighboring traces as Near-End (NEXT) and Far-End (FEXT) crosstalk.",
      whyItMatters:
        "Spacing traces by at least 3× the dielectric height (3H rule) slashes crosstalk by >10×, while series source termination eliminates driver-to-receiver bounce.",
      realWorldConnection:
        "DDR memory buses and SPI/PCIe clocks use 22–33 Ω series source resistors and 3H spacing to prevent false clock double-triggering.",
      prerequisites: "Course 17 Chapter 5 microstrip impedance.",
    },
    prerequisiteBridge:
      "Applies reflection coefficient Γ = (Z_L − Z_0)/(Z_L + Z_0) and mutual L_m/C_m coupling to derive NEXT, FEXT, and the 3H spacing rule.",
    equationIds: ["PCB-SI-001", "PCB-SI-002"],
    labPredictionPrompt:
      "Compute first-bounce receiver voltage and NEXT crosstalk coefficient K_b for Z_0 = 50 Ω, R_s = 15 Ω, high-Z CMOS input, and coupled L_m/L = 0.08, C_m/C = 0.04.",
    references: ["Bogatin, E., Signal and Power Integrity — Simplified, Prentice Hall."],
    learningObjectives: [
      "Size a series source termination resistor R_term = Z_0 − R_out for clean incident-wave switching.",
      "Distinguish Near-End Crosstalk (NEXT, saturates at t_r) from Far-End Crosstalk (FEXT, grows with coupled length).",
      "Compute K_b = ¼(C_m/C + L_m/L) and K_f = ½(C_m/C − L_m/L).",
      "Apply the 3H spacing rule (center-to-center ≥ 3× dielectric height h) to suppress crosstalk.",
    ],
    foundationalConcepts: [
      "Series source termination: launches half-amplitude wave V_dd/2 that doubles cleanly to V_dd at the open CMOS gate (Γ_L = +1).",
      "NEXT adds inductive and capacitive coupling (always nonzero); FEXT subtracts them (vanishes in homogeneous striplines!).",
      "3H rule: keeping trace spacing s ≥ 3h (edge-to-edge ≥ 2h–3h) keeps crosstalk below ~1–2%.",
    ],
    detailedTheory: [
      {
        heading: "Series Source Termination and Bounce Diagrams",
        body: "When a CMOS driver (R_out ≈ 15 Ω) drives a 50 Ω trace into a high-Z receiver (Γ_L = +1), adding R_term = 35 Ω near the driver matches the source to Z_0. A clean V_dd/2 step travels down the line, reflects with +1 at the receiver to reach full V_dd immediately, and is absorbed completely at the matched source.",
        assumptions: "Point-to-point net with capacitive CMOS load << line delay.",
      },
      {
        heading: "NEXT vs. FEXT Crosstalk",
        body: "Mutual capacitance C_m and mutual inductance L_m couple energy onto a quiet victim trace. Backward-traveling NEXT sums both: K_b = ¼(C_m/C + L_m/L). Forward-traveling FEXT subtracts them: K_f = ½(C_m/C − L_m/L), which equals zero in homogeneous striplines!",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 6.1 — Aggressor-to-victim mutual C_m/L_m coupling generating NEXT and FEXT pulses.",
    },
    equations: [
      {
        label: "NEXT & FEXT Coupling Coefficients",
        latex: "K_b = \\frac{1}{4}\\left(\\frac{C_m}{C} + \\frac{L_m}{L}\\right), \\qquad K_f = \\frac{1}{2}\\left(\\frac{C_m}{C} - \\frac{L_m}{L}\\right)",
        variables: [
          { symbol: "K_b, K_f", meaning: "Backward (NEXT) and forward (FEXT) coupling coefficients", unit: "dimensionless" },
          { symbol: "C_m/C, L_m/L", meaning: "Fractional capacitive and inductive coupling", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute series resistor R_term = Z_0 − R_out.",
      "Evaluate K_b = ¼(0.04 + 0.08) and K_f = ½(0.04 − 0.08).",
    ],
    workedExample: {
      title: "Series Source Matching and NEXT/FEXT Crosstalk",
      given: "Z_0 = 50 Ω, driver R_out = 15 Ω, C_m/C = 0.04, L_m/L = 0.08.",
      required: "Series termination R_term, NEXT coefficient K_b, and FEXT coefficient K_f.",
      formulaLatex: "R_{\\text{term}} = Z_0 - R_{\\text{out}}, \\qquad K_b = \\frac{1}{4}\\left(\\frac{C_m}{C} + \\frac{L_m}{L}\\right)",
      substitution: "R_term = 50 − 15 = 35 Ω; K_b = ¼(0.04 + 0.08); K_f = ½(0.04 − 0.08)",
      calculation: "K_b = 0.030 (3.0%); K_f = −0.020 (−2.0% per coupled rise-time)",
      finalAnswer: "R_term = 35 Ω, NEXT K_b = 3.0%, FEXT K_f = −2.0%",
      interpretation: "A 35 Ω source resistor eliminates overshoot ringing, while 3H spacing keeps NEXT ≤ 3%.",
    },
    applications: [
      "22–33 Ω series damping resistors on DDR/SPI/SDIO lines.",
      "3H trace spacing rules in high-speed PCB layout constraints.",
    ],
    commonMistakes: [
      "Placing a series termination resistor at the receiver end instead of right at the driver output pin.",
      "Expecting zero FEXT on an outer microstrip (air + FR-4 inhomogeneity makes L_m/L > C_m/C).",
    ],
    summary: [
      "Series source termination (R_term = Z_0 − R_out) absorbs reflections cleanly at the driver.",
      "Widening trace spacing to ≥ 3H suppresses NEXT and FEXT crosstalk; striplines eliminate FEXT.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-06-1",
        type: "numerical",
        prompt: "A CMOS driver with R_out = 18 Ω drives a 50 Ω point-to-point trace. What series source resistor value should be placed at the driver?",
        options: ["32 Ω", "50 Ω", "68 Ω", "18 Ω"],
        correctIndex: 0,
        explanation: "R_term = Z_0 − R_out = 50 − 18 = 32 Ω (e.g., 33 Ω standard).",
        wrongReason: "Adding 50 + 18 gives 68 Ω, over-damping the launch.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-17-06-2",
        type: "conceptual",
        prompt: "Why does Far-End Crosstalk (FEXT) theoretically vanish in a homogeneous buried stripline?",
        options: [
          "Fractional capacitive coupling C_m/C equals inductive coupling L_m/L, making K_f = ½(C_m/C − L_m/L) = 0",
          "Striplines have zero mutual inductance",
          "Striplines have zero mutual capacitance",
          "FEXT only exists below 1 MHz",
        ],
        correctIndex: 0,
        explanation: "In a uniform dielectric, even and odd mode velocities match, canceling forward FEXT.",
        wrongReason: "Both C_m and L_m are nonzero; they cancel each other in FEXT.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-17-06-3",
        type: "numerical",
        prompt: "If C_m/C = 0.06 and L_m/L = 0.10, what is the Near-End Crosstalk coefficient K_b?",
        options: ["4.0%", "8.0%", "2.0%", "1.0%"],
        correctIndex: 0,
        explanation: "K_b = ¼(0.06 + 0.10) = 0.040 = 4.0%.",
        wrongReason: "Forgetting the ¼ factor gives 16%.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-17-06-4",
        type: "conceptual",
        prompt: "What does the PCB layout '3H rule' specify?",
        options: [
          "Keep adjacent signal traces separated by at least 3× the height h above the reference plane",
          "Use 3 oz copper on all layers",
          "Route traces at 3× the board thickness width",
          "Place 3 vias per pad",
        ],
        correctIndex: 0,
        explanation: "Spacing ≥ 3h confines fringing fields tightly to the reference plane, cutting crosstalk.",
        wrongReason: "3H refers to trace-to-trace spacing relative to dielectric height H.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-17-06-5",
        type: "application",
        prompt: "Where must a series source-termination resistor be physically placed on the PCB?",
        options: [
          "Within millimeters of the driver output pin",
          "At the far receiver input pin",
          "Exact midpoint of the trace",
          "On the ground plane",
        ],
        correctIndex: 0,
        explanation: "Placing R_term at the driver matches the source so reflected waves from the load are absorbed without re-reflecting.",
        wrongReason: "A series resistor at the receiver fails to match the driver.",
        chapterRef: "Ch.6 Sec.6.1",
      },
    ],
    furtherExploration: "Continue to Chapter 7 for thermal via arrays and PCB heat dissipation.",
  },
  {
    id: "ch-07-thermal-vias-and-heat-dissipation",
    number: 7,
    title: "Thermal Vias and Heat Dissipation",
    readingMinutes: 15,
    badgeTitle: "THERMAL VIA DESIGNER",
    introduction: {
      overview:
        "FR-4 fiberglass epoxy is a terrible thermal conductor (k ≈ 0.30 W/(m·K)), over 1000× worse than copper (k ≈ 390 W/(m·K)).",
      whyItMatters:
        "Punching an array of plated copper thermal vias directly under a QFN/DPAK exposed pad creates a vertical heat pipe to bottom copper planes and heatsinks.",
      realWorldConnection:
        "GaN power stages, LED drivers, and automotive DC-DC converters rely on N-via thermal arrays to drop board thermal resistance by 3–5×.",
      prerequisites: "Course 17 Chapter 1 copper geometry.",
    },
    prerequisiteBridge:
      "Applies 1D Fourier thermal conduction R_th = L/(k·A) to calculate the parallel thermal resistance of plated copper via barrels.",
    equationIds: ["PCB-THV-001"],
    labPredictionPrompt:
      "Calculate the thermal resistance of a single plated via (h = 1.6 mm, d = 0.30 mm, plating t_p = 25 μm, k_Cu = 390 W/(m·K)) and a 16-via parallel array.",
    references: ["Texas Instruments Application Report SLMA002, PowerPAD Thermally Enhanced Package."],
    learningObjectives: [
      "Contrast thermal conductivity of FR-4 (~0.3 W/(m·K)) vs. copper (~390 W/(m·K)).",
      "Compute cross-sectional copper annulus area A_via = π·t_p·(d − t_p) of a plated via barrel.",
      "Calculate single-via and N-via parallel thermal resistance R_th,array = R_via / N.",
      "Explain why solder-wicking prevention (tented/plugged vias) matters during QFN reflow.",
    ],
    foundationalConcepts: [
      "Hollow copper barrel area A_via ≈ π·d·t_p conducts nearly all vertical heat across FR-4.",
      "N parallel thermal vias divide vertical thermal resistance by N (until bottom-plane spreading limits).",
      "Solder-mask tenting or epoxy plugging prevents molten QFN pad solder from wicking down thermal vias.",
    ],
    detailedTheory: [
      {
        heading: "Thermal Resistance of a Plated Copper Via",
        body: "A plated barrel of outer drill diameter d and wall thickness t_p (~25 μm) has copper cross-section A_via = π·t_p·(d − t_p). Over board thickness h, R_via = h / (k_Cu · A_via). Placing N vias in parallel drops vertical resistance to R_via / N.",
        assumptions: "1D axial heat flow along uniform plated barrel; air/resin core neglected.",
      },
      {
        heading: "Array Optimization and Solder Wicking",
        body: "Beyond ~16–25 vias under a 5×5 mm QFN pad, lateral spreading resistance in the outer copper planes dominates. Using 0.25–0.30 mm finished holes with bottom tenting or via-in-pad plugging avoids solder voids under the die.",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 7.1 — QFN exposed thermal pad conducting heat down an array of copper-plated thermal vias.",
    },
    equations: [
      {
        label: "Single-Via & N-Via Array Thermal Resistance",
        latex: "A_{\\text{via}} = \\pi\\,t_p\\,(d - t_p), \\qquad R_{\\text{via}} = \\frac{h}{k_{\\text{Cu}}\\,A_{\\text{via}}}, \\qquad R_{\\text{array}} \\approx \\frac{R_{\\text{via}}}{N}",
        variables: [
          { symbol: "d, t_p", meaning: "Via drill diameter and plating wall thickness", unit: "m" },
          { symbol: "k_Cu", meaning: "Copper thermal conductivity (~390)", unit: "W/(m·K)" },
          { symbol: "N", meaning: "Number of parallel thermal vias", unit: "count" },
        ],
      },
    ],
    derivationSteps: [
      "Compute copper annulus area A_via = π(25×10⁻⁶)(300×10⁻⁶ − 25×10⁻⁶).",
      "Compute R_via = 1.6×10⁻³ / (390 × A_via) and divide by N = 16.",
    ],
    workedExample: {
      title: "16-Via Thermal Array Under a QFN Power Stage",
      given: "h = 1.6 mm, d = 0.30 mm, plating t_p = 25 μm, k_Cu = 390 W/(m·K), N = 16 vias.",
      required: "Single-via R_via and 16-via parallel R_array (°C/W).",
      formulaLatex: "R_{\\text{via}} = \\frac{h}{k_{\\text{Cu}}\\pi t_p(d - t_p)}, \\qquad R_{\\text{array}} = \\frac{R_{\\text{via}}}{N}",
      substitution: "A_via = π×25×10⁻⁶×275×10⁻⁶ = 2.16×10⁻⁸ m²; R_via = 1.6×10⁻³ / (390 × 2.16×10⁻⁸)",
      calculation: "R_via = 189.9 °C/W; R_array = 189.9 / 16 = 11.87 °C/W",
      finalAnswer: "R_via = 190 °C/W; R_array = 11.9 °C/W",
      interpretation: "Compare 11.9 °C/W with 16 vias against >200 °C/W through bare 1.6 mm FR-4—a >15× thermal bridge improvement!",
    },
    applications: [
      "QFN/DFN exposed-pad buck converters and motor drivers.",
      "High-brightness MCPCB and FR-4 LED thermal arrays.",
    ],
    commonMistakes: [
      "Using solid circle area πd²/4 instead of hollow plated wall annulus π·t_p·(d − t_p).",
      "Leaving large 0.5 mm open thermal vias un-tented under a QFN pad, starving the solder joint.",
    ],
    summary: [
      "Plated copper thermal vias bridge insulating FR-4 with ~1000× higher thermal conductivity.",
      "Parallel arrays of 0.25–0.30 mm vias slash vertical thermal resistance by >10×.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-07-1",
        type: "numerical",
        prompt: "If a single thermal via has R_via = 180 °C/W, what is the vertical thermal resistance of 18 identical vias in parallel (neglecting spreading)?",
        options: ["10 °C/W", "180 °C/W", "3240 °C/W", "90 °C/W"],
        correctIndex: 0,
        explanation: "R_array = R_via / N = 180 / 18 = 10 °C/W.",
        wrongReason: "Parallel thermal resistances divide by N, just like electrical resistors.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-17-07-2",
        type: "conceptual",
        prompt: "Why does bare FR-4 block vertical heat flow so severely compared to copper?",
        options: [
          "FR-4 thermal conductivity (~0.3 W/(m·K)) is >1000× lower than copper (~390 W/(m·K))",
          "FR-4 has zero thickness",
          "FR-4 reflects infrared radiation completely",
          "Copper has lower density than FR-4",
        ],
        correctIndex: 0,
        explanation: "Epoxy-glass is a thermal insulator, making copper planes and vias essential for heat extraction.",
        wrongReason: "Thermal conductivity, not reflectivity, governs conduction through the board.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-17-07-3",
        type: "conceptual",
        prompt: "What manufacturing defect occurs if large untented thermal vias are placed inside a QFN exposed pad without solder-wicking control?",
        options: [
          "Molten solder wicks down the via barrels, leaving voids under the IC thermal pad",
          "The vias turn into inductors",
          "Copper plating dissolves",
          "The QFN pins short together externally",
        ],
        correctIndex: 0,
        explanation: "Capillary wicking drains solder paste out of the pad-to-package joint.",
        wrongReason: "Solder wicking creates voids, not pin-to-pin shorts.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-17-07-4",
        type: "conceptual",
        prompt: "Which geometric area conducts vertical heat in a standard un-filled plated through-hole via?",
        options: [
          "The hollow cylindrical copper plating annulus π·t_p·(d − t_p)",
          "The entire circular drill area πd²/4",
          "Only the solder mask ring",
          "The air column inside the hole",
        ],
        correctIndex: 0,
        explanation: "Standard vias are hollow cylinders with ~25 μm copper walls.",
        wrongReason: "Using πd²/4 overestimates copper area by ~3–4×.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-17-07-5",
        type: "application",
        prompt: "Why does adding a 100th thermal via under a small QFN yield diminishing returns compared to going from 1 to 16 vias?",
        options: [
          "Lateral thermal spreading resistance in the outer copper planes becomes the bottleneck",
          "Copper conductivity drops with more vias",
          "Vias begin generating heat",
          "Board thickness doubles",
        ],
        correctIndex: 0,
        explanation: "Once vertical R_array drops below ~10 °C/W, heat must still spread laterally across thin copper planes to air.",
        wrongReason: "Vias are passive conductors and do not generate heat.",
        chapterRef: "Ch.7 Sec.7.2",
      },
    ],
    furtherExploration: "Continue to Chapter 8 for IC packaging technologies (wirebond, flip-chip BGA, and 2.5D interposers).",
  },
  {
    id: "ch-08-component-packaging-and-intercon",
    number: 8,
    title: "Component Packaging and Interconnects",
    readingMinutes: 16,
    badgeTitle: "IC PACKAGING ARCHITECT",
    introduction: {
      overview:
        "Electronic packaging bridges micrometre-scale silicon die pads to millimetre-scale PCB traces while protecting the die mechanically and providing low-inductance power/signal I/O.",
      whyItMatters:
        "Long gold bond wires (~1 nH/mm) limit QFP packages at multi-GHz speeds, driving high-performance chips to flip-chip C4 solder-bump BGAs and 2.5D silicon interposers.",
      realWorldConnection:
        "Modern GPUs and AI accelerators use flip-chip BGA substrates and CoWoS silicon interposers to pack thousands of power/HBM interconnects.",
      prerequisites: "Course 17 Chapter 4 via inductance and Course 08 chiplet/C4 bumps.",
    },
    prerequisiteBridge:
      "Compares QFP/QFN wirebond inductances against flip-chip BGA bump arrays, moisture sensitivity (MSL), and CTE underfill.",
    equationIds: ["PCB-PKG-001"],
    labPredictionPrompt:
      "Compare inductive ground-bounce voltage L·(dI/dt) between a 3.0 mm wirebond QFP (1.0 nH/mm) and a 0.10 mm flip-chip C4 bump (~0.08 nH) during a 2.0 A / 0.5 ns switching transient.",
    references: ["Tummala, R. R., Fundamentals of Microsystems Packaging, McGraw-Hill."],
    learningObjectives: [
      "Contrast QFP, QFN, Wirebond BGA, Flip-Chip BGA, and Fan-Out Wafer-Level Packaging (FOWLP).",
      "Quantify simultaneous switching noise (SSN / ground bounce) ΔV = L_pkg · (dI/dt).",
      "Explain why epoxy underfill is mandatory under large flip-chip dies to prevent solder-bump fatigue.",
      "Explain Moisture Sensitivity Level (MSL) baking and popcorn cracking during reflow.",
    ],
    foundationalConcepts: [
      "Wirebond inductance (~1 nH/mm) causes severe L·dI/dt ground bounce above ~1 GHz.",
      "Flip-chip C4 bumps (~0.05–0.1 nH) cut interconnect inductance >20× and enable area-array power delivery.",
      "Underfill distributes CTE shear stress between silicon (2.6 ppm/°C) and organic substrate (15 ppm/°C).",
    ],
    detailedTheory: [
      {
        heading: "Wirebond vs. Flip-Chip Interconnect Parasitics",
        body: "Perimeter wirebonds (2–4 mm long) add 2–4 nH per pin, creating huge ΔV = L·(dI/dt) rail collapse on fast edges. Flipping the die face-down onto a 2D grid of C4 solder bumps cuts path length to ~50–100 μm (~0.08 nH) and places power/ground bumps directly under switching logic.",
        assumptions: "Quasi-static lumped interconnect inductance for edge times > 100 ps.",
      },
      {
        heading: "CTE Underfill and Moisture Sensitivity (MSL)",
        body: "Capillary epoxy underfill locks the silicon die to the BGA substrate, preventing thermal-cycle solder fatigue. Meanwhile, hygroscopic mold compounds absorb ambient moisture; rapid 260 °C reflow flashes trapped water into steam ('popcorning') unless parts are dry-baked per MSL rating.",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 8.1 — Perimeter wirebond QFP vs. area-array flip-chip BGA with epoxy underfill.",
    },
    equations: [
      {
        label: "Simultaneous Switching Ground Bounce",
        latex: "\\Delta V_{\\text{SSN}} = L_{\\text{pkg}}\\frac{dI}{dt}",
        variables: [
          { symbol: "L_pkg", meaning: "Package return/power inductance", unit: "H" },
          { symbol: "dI/dt", meaning: "Switching current slew rate", unit: "A/s" },
        ],
      },
    ],
    derivationSteps: [
      "Compute dI/dt = 2.0 A / 0.5 ns = 4.0 × 10⁹ A/s.",
      "Multiply by L_wire = 3.0 nH vs. L_bump = 0.08 nH.",
    ],
    workedExample: {
      title: "Ground Bounce: Wirebond QFP vs. Flip-Chip C4 Bump",
      given: "Transient ΔI = 2.0 A in Δt = 0.5 ns (dI/dt = 4.0 × 10⁹ A/s); wirebond L = 3.0 nH vs. flip-chip bump L = 0.08 nH.",
      required: "Inductive voltage spike ΔV_SSN for each package.",
      formulaLatex: "\\Delta V_{\\text{SSN}} = L_{\\text{pkg}}\\frac{\\Delta I}{\\Delta t}",
      substitution: "Wirebond: 3.0×10⁻⁹ × 4.0×10⁹; Flip-chip: 0.08×10⁻⁹ × 4.0×10⁹",
      calculation: "Wirebond ΔV = 12.0 V (catastrophic!); Flip-chip ΔV = 0.32 V (manageable with parallel bumps)",
      finalAnswer: "Wirebond: 12.0 V; Flip-chip C4: 0.32 V",
      interpretation: "Flip-chip area arrays cut switching bounce 37.5×, explaining why modern CPUs/GPUs abandon perimeter wirebonds.",
    },
    applications: [
      "Flip-chip BGA substrates for CPUs, GPUs, and network switches.",
      "Fan-out Wafer-Level Packaging (FOWLP) in slim smartphone PMICs.",
    ],
    commonMistakes: [
      "Reflowing MSL-3+ plastic packages exposed to humid air without dry-baking (causing internal popcorn delamination).",
      "Omitting underfill on large flip-chip dies.",
    ],
    summary: [
      "Flip-chip C4 bump arrays slash interconnect inductance >20× compared to perimeter wirebonds.",
      "Epoxy underfill and MSL moisture control protect packages from CTE fatigue and reflow popcorning.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-08-1",
        type: "numerical",
        prompt: "A 2.5 nH wirebond experiences a 1.0 A/ns current transient. What inductive voltage drop ΔV develops across it?",
        options: ["2.5 V", "0.4 V", "25 V", "0.25 V"],
        correctIndex: 0,
        explanation: "ΔV = L·(dI/dt) = 2.5×10⁻⁹ × 1.0×10⁹ = 2.5 V.",
        wrongReason: "1 nH × 1 A/ns equals exactly 1 V.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-17-08-2",
        type: "conceptual",
        prompt: "Why is epoxy underfill dispensed between a large flip-chip silicon die and its organic BGA substrate?",
        options: [
          "To distribute CTE thermal shear stress across the entire die area, preventing solder-bump fatigue cracking",
          "To increase electrical resistance between bumps",
          "To make the die removable for rework",
          "To block heat conduction",
        ],
        correctIndex: 0,
        explanation: "Silicon (2.6 ppm/°C) and organic substrate (15 ppm/°C) expand differently; underfill couples them mechanically.",
        wrongReason: "Underfill is permanent and prevents rework rather than aiding it.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-17-08-3",
        type: "conceptual",
        prompt: "What causes 'popcorn cracking' in plastic-encapsulated ICs during 260 °C solder reflow?",
        options: [
          "Absorbed ambient moisture flashes into high-pressure steam inside the package, delaminating the die paddle",
          "Silicon melts at 260 °C",
          "Gold bond wires vaporize",
          "Solder mask expands faster than copper",
        ],
        correctIndex: 0,
        explanation: "Moisture Sensitivity Level (MSL) limits floor life before dry-baking is required.",
        wrongReason: "Silicon melts at 1414 °C, far above reflow.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-17-08-4",
        type: "conceptual",
        prompt: "Why do high-pin-count (>1000 I/O) processors use Ball Grid Arrays (BGA) instead of perimeter QFPs?",
        options: [
          "Area-array ball placement scales as N² with die/package edge, keeping package footprint compact",
          "BGAs have zero inductance",
          "BGAs require no PCB pads",
          "BGAs cannot suffer solder bridges",
        ],
        correctIndex: 0,
        explanation: "Perimeter pins scale linearly (4N) while area arrays pack balls across the full underside.",
        wrongReason: "BGAs still have finite inductance and require careful reflow.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-17-08-5",
        type: "application",
        prompt: "How does Fan-Out Wafer-Level Packaging (FOWLP) save smartphone PCB area compared to conventional BGA?",
        options: [
          "It embeds the die in reconstituted mold and routes redistribution layers (RDL) directly to solder balls without an organic substrate",
          "It doubles the wirebond length",
          "It uses 10 mm ceramic cavities",
          "It eliminates silicon",
        ],
        correctIndex: 0,
        explanation: "Eliminating the thick BGA interposer yields ultra-thin, low-parasitic packages.",
        wrongReason: "FOWLP uses thin-film RDL, not long wirebonds.",
        chapterRef: "Ch.8 Sec.8.1",
      },
    ],
    furtherExploration: "Continue to Chapter 9 for junction-to-ambient thermal resistance networks (θ_JA, θ_JC, Ψ_JT).",
  },
  {
    id: "ch-09-junction-temperature-and-thermal",
    number: 9,
    title: "Junction Temperature and Thermal Resistance",
    readingMinutes: 16,
    badgeTitle: "THERMAL NETWORK ANALYST",
    introduction: {
      overview:
        "Silicon reliability degrades exponentially above rated junction temperature T_j,max (typically 125–150 °C). Predicting T_j from package power P requires understanding JEDEC thermal metrics θ_JA, θ_JC, and Ψ_JT.",
      whyItMatters:
        "Misusing datasheet θ_JC (which assumes an infinite heatsink on the case) or Ψ_JT (a characterization parameter, not a true series resistance) leads to burned-out regulators in closed enclosures.",
      realWorldConnection:
        "Every power IC and SoC thermal budget validates T_j ≤ T_j,max under worst-case ambient temperature T_a,max.",
      prerequisites: "Course 17 Chapter 7 thermal vias.",
    },
    prerequisiteBridge:
      "Formalizes thermal Ohm's law T_j = T_a + P·θ_JA and distinguishes true 1D resistances (θ_JC, θ_JB) from JEDEC Ψ_JT.",
    equationIds: ["PCB-THM-001"],
    labPredictionPrompt:
      "Calculate junction temperature T_j and maximum allowable power P_max (at T_j,max = 125 °C) for T_a = 55 °C, θ_JC = 2.5 °C/W, θ_CS = 0.8 °C/W, and heatsink θ_SA = 8.7 °C/W.",
    references: ["JEDEC JESD51-2A, Integrated Circuits Thermal Test Method Environmental Conditions."],
    learningObjectives: [
      "Apply thermal Ohm's law T_j = T_a + P·θ_JA = T_a + P·(θ_JC + θ_CS + θ_SA).",
      "Distinguish θ_JA (board-dependent total), θ_JC (junction-to-case), and Ψ_JT (for estimating T_j from measured T_top).",
      "Compute maximum power dissipation P_max = (T_j,max − T_a) / θ_JA.",
      "Explain why JEDEC θ_JA numbers only apply to standardized 4-layer 2s2p test boards.",
    ],
    foundationalConcepts: [
      "Thermal Ohm's Law: ΔT (°C) ↔ Voltage (V), Power P (W) ↔ Current (A), θ (°C/W) ↔ Resistance (Ω).",
      "T_j = T_top + P · Ψ_JT estimates silicon temperature accurately on real boards from an IR camera T_top reading.",
      "Heatsink chain: θ_JA,sys = θ_JC + θ_CS(TIM) + θ_SA(heatsink) when nearly all heat exits through the heatsink.",
    ],
    detailedTheory: [
      {
        heading: "Thermal Resistance Networks (θ_JA, θ_JC, θ_SA)",
        body: "When a heatsink dominates heat removal, T_j = T_a + P·(θ_JC + θ_CS + θ_SA), where θ_CS is thermal interface material (TIM) resistance. Without a heatsink, θ_JA depends heavily on PCB copper area and airflow; datasheet θ_JA values reflect standardized JEDEC 2s2p test coupons.",
        assumptions: "Steady-state 1D series heat path through package top case.",
      },
      {
        heading: "Using Ψ_JT vs. θ_JC Correctly",
        body: "Datasheet θ_JC is measured with the case clamped to a cold plate (100% heat forced out the top). On a real PCB where heat also escapes into the board, multiplying total P by θ_JC overestimates T_j − T_top; instead use T_j = T_top + P·Ψ_JT.",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 9.1 — Series thermal resistance network from silicon junction T_j through TIM and heatsink to T_a.",
    },
    equations: [
      {
        label: "Junction Temperature Thermal Network",
        latex: "T_j = T_a + P\\,(\\theta_{JC} + \\theta_{CS} + \\theta_{SA}), \\qquad T_j = T_{\\text{top}} + P\\,\\Psi_{JT}",
        variables: [
          { symbol: "T_j, T_a", meaning: "Junction and ambient temperatures", unit: "°C" },
          { symbol: "P", meaning: "Package power dissipation", unit: "W" },
          { symbol: "θ_JC, θ_CS, θ_SA", meaning: "Junction-case, TIM, heatsink resistances", unit: "°C/W" },
        ],
      },
    ],
    derivationSteps: [
      "Sum series thermal resistance θ_tot = 2.5 + 0.8 + 8.7 = 12.0 °C/W.",
      "Compute T_j at P = 5.0 W and P_max = (125 − 55)/12.0.",
    ],
    workedExample: {
      title: "Heatsink Sizing and Maximum Power Budget",
      given: "T_a = 55 °C, T_j,max = 125 °C, P = 5.0 W, θ_JC = 2.5 °C/W, θ_CS = 0.8 °C/W, θ_SA = 8.7 °C/W.",
      required: "Junction temperature T_j at 5.0 W and maximum allowable power P_max.",
      formulaLatex: "T_j = T_a + P\\,\\theta_{\\text{tot}}, \\qquad P_{\\max} = \\frac{T_{j,\\max} - T_a}{\\theta_{\\text{tot}}}",
      substitution: "θ_tot = 2.5 + 0.8 + 8.7 = 12.0 °C/W; T_j = 55 + 5.0 × 12.0",
      calculation: "T_j = 55 + 60 = 115.0 °C; P_max = (125 − 55) / 12.0 = 5.83 W",
      finalAnswer: "T_j = 115.0 °C (safe); P_max = 5.83 W",
      interpretation: "Even a modest 0.8 °C/W TIM pad adds 4 °C at 5 W—never mount a power package dry without thermal paste/pad.",
    },
    applications: [
      "Power-MOSFET and LDO heatsink selection in enclosed industrial chassis.",
      "IR thermography validation of SoC junction temperature using Ψ_JT.",
    ],
    commonMistakes: [
      "Computing T_j = T_top + P·θ_JC on an un-heatsunk PCB (use Ψ_JT instead!).",
      "Assuming 25 °C lab ambient applies inside a sealed 55 °C product enclosure.",
    ],
    summary: [
      "Thermal Ohm's law T_j = T_a + P·θ_tot governs steady-state silicon heating.",
      "Use Ψ_JT (not θ_JC) when estimating T_j from an infrared top-case measurement.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-09-1",
        type: "numerical",
        prompt: "An IC dissipates 3.0 W with total θ_JA = 20 °C/W in a 45 °C ambient enclosure. What is T_j?",
        options: ["105 °C", "60 °C", "85 °C", "125 °C"],
        correctIndex: 0,
        explanation: "T_j = 45 + 3.0 × 20 = 105 °C.",
        wrongReason: "60 °C is only the temperature rise ΔT, forgetting T_a = 45 °C.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-17-09-2",
        type: "conceptual",
        prompt: "When measuring the top plastic case temperature T_top of a QFN on a PCB with an IR camera, which datasheet parameter accurately estimates T_j = T_top + P·(?)?",
        options: ["Ψ_JT (junction-to-top characterization parameter)", "θ_JC (junction-to-case)", "θ_JA (junction-to-ambient)", "θ_SA (sink-to-ambient)"],
        correctIndex: 0,
        explanation: "Ψ_JT accounts for split heat paths (some through board, some through top) on a real PCB.",
        wrongReason: "θ_JC assumes 100% of heat exits the top into a cold plate.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-17-09-3",
        type: "numerical",
        prompt: "A regulator has T_j,max = 125 °C and θ_JA = 25 °C/W. At T_a = 50 °C, what is its maximum safe power dissipation?",
        options: ["3.0 W", "5.0 W", "2.0 W", "7.0 W"],
        correctIndex: 0,
        explanation: "P_max = (125 − 50) / 25 = 75 / 25 = 3.0 W.",
        wrongReason: "Dividing 125/25 forgets the 50 °C ambient baseline.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-17-09-4",
        type: "conceptual",
        prompt: "Why does omitting a thermal interface pad (TIM) between a TO-220 tab and an aluminum heatsink cause overheating?",
        options: [
          "Microscopic air gaps have high thermal resistance, spiking θ_CS",
          "Aluminum melts",
          "TO-220 tabs insulate heat",
          "TIM increases θ_JC",
        ],
        correctIndex: 0,
        explanation: "Air (k = 0.026 W/(m·K)) trapped between rough metal surfaces blocks conduction.",
        wrongReason: "TIM lowers interface resistance θ_CS rather than raising θ_JC.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-17-09-5",
        type: "application",
        prompt: "Why can a datasheet's θ_JA value be misleading if you design a tiny 2 cm × 2 cm 2-layer board?",
        options: [
          "JEDEC θ_JA is measured on a larger 4-layer 2s2p test board with generous copper planes",
          "2-layer boards always have lower θ_JA",
          "θ_JA only applies to AC power",
          "Copper planes increase θ_JA",
        ],
        correctIndex: 0,
        explanation: "Smaller copper spreading area raises actual board θ_JA well above the JEDEC test coupon.",
        wrongReason: "Less copper means higher thermal resistance.",
        chapterRef: "Ch.9 Sec.9.1",
      },
    ],
    furtherExploration: "Continue to Chapter 10 for DFM/DFA verification, Gerber/ODB++ signoff, and automated board inspection.",
  },
  {
    id: "ch-10-pcb-design-verification-and-manu",
    number: 10,
    title: "PCB Design Verification and Manufacturing",
    readingMinutes: 15,
    badgeTitle: "PCB DFM & SIGN-OFF ENGINEER",
    introduction: {
      overview:
        "Before releasing Gerber/ODB++ manufacturing files, every PCB undergoes Electrical Rule Checks (ERC), Design Rule Checks (DRC), Design for Manufacturability (DFM), and post-assembly inspection.",
      whyItMatters:
        "Ignoring acid traps, solder-mask slivers, annular-ring breakouts, or tombstoning pad asymmetry turns a working schematic into a zero-yield production run.",
      realWorldConnection:
        "Automated Optical Inspection (AOI), X-ray BGA inspection (AXI), and In-Circuit Testing (ICT) verify every board off SMT pick-and-place lines.",
      prerequisites: "Course 17 Chapters 1–9.",
    },
    prerequisiteBridge:
      "Integrates all PCB electrical, thermal, and mechanical rules into fabrication signoff (DFM/DFA) and SMT assembly inspection.",
    equationIds: ["PCB-DFM-001"],
    labPredictionPrompt:
      "Check annular ring width AR = (Pad − Drill)/2 for a 0.45 mm via pad with a 0.25 mm drill against IPC Class 2/3 minimums.",
    references: ["IPC-A-600 / IPC-A-610, Acceptability of Printed Boards and Electronic Assemblies."],
    learningObjectives: [
      "Calculate via annular ring width AR = (D_pad − D_drill)/2 and verify against drill wander tolerances.",
      "Identify DFM hazards: solder-mask slivers, acid traps, copper-to-edge clearance, and thermal-relief spokes.",
      "Explain SMT assembly defects: tombstoning (0402/0201), BGA head-in-pillow, and solder bridging.",
      "Contrast AOI, 3D X-ray (AXI), Flying Probe, and Bed-of-Nails ICT.",
    ],
    foundationalConcepts: [
      "Annular ring AR = (D_pad − D_drill)/2 must survive ±50–75 μm drill wander without tangency/breakout.",
      "Thermal reliefs on through-hole ground pads prevent cold solder joints during wave/hand soldering.",
      "Equal thermal mass on both pads of 0402 passives prevents surface-tension tombstoning.",
    ],
    detailedTheory: [
      {
        heading: "Fabrication DFM: Annular Rings, Slivers, and Clearances",
        body: "Minimum annular ring AR = (D_pad − D_drill)/2 ensures a drilled hole stays inside its copper landing pad despite mechanical drill wander. Narrow solder-mask dams (< 75–100 μm) peel off during etching and cause solder bridges between fine-pitch QFP pins.",
        assumptions: "Standard subtractive PCB etch and mechanical CNC drilling tolerances.",
      },
      {
        heading: "Assembly DFA and Production Inspection",
        body: "Connecting one end of a 0402 chip resistor to a giant copper pour and the other to a thin trace causes uneven solder melting—surface tension pulls the chip upright ('tombstoning'). Post-reflow AOI checks visible fillets, while AXI X-rays hidden BGA balls.",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 10.1 — Via annular ring geometry, thermal relief spokes, and SMT tombstoning prevention.",
    },
    equations: [
      {
        label: "Via Annular Ring Width",
        latex: "\\text{AR} = \\frac{D_{\\text{pad}} - D_{\\text{drill}}}{2}",
        variables: [
          { symbol: "D_pad", meaning: "Finished copper pad diameter", unit: "mm or mil" },
          { symbol: "D_drill", meaning: "Finished/tool drill diameter", unit: "mm or mil" },
          { symbol: "AR", meaning: "Nominal radial annular ring", unit: "mm or mil" },
        ],
      },
    ],
    derivationSteps: [
      "Compute nominal AR = (0.45 − 0.25)/2 = 0.10 mm (100 μm).",
      "Subtract ±50 μm drill wander to verify ≥ 50 μm (2 mil) Class 2 remaining ring.",
    ],
    workedExample: {
      title: "Annular Ring Verification Under Drill Wander",
      given: "Pad diameter D_pad = 0.45 mm, drill D_drill = 0.25 mm, fab drill wander ±0.05 mm.",
      required: "Nominal annular ring AR and worst-case remaining copper ring.",
      formulaLatex: "\\text{AR}_{\\min} = \\frac{D_{\\text{pad}} - D_{\\text{drill}}}{2} - \\Delta_{\\text{wander}}",
      substitution: "AR_nom = (0.45 − 0.25)/2 = 0.10 mm (3.94 mil); Δ_wander = 0.05 mm",
      calculation: "AR_min = 0.10 − 0.05 = 0.05 mm (50 μm ≈ 2.0 mil)",
      finalAnswer: "Nominal AR = 0.10 mm; worst-case AR_min = 0.05 mm (passes IPC Class 2)",
      interpretation: "If pad diameter shrank to 0.35 mm, ±0.05 mm drill wander would cause tangency/breakout!",
    },
    applications: [
      "Gerber X2 / ODB++ / IPC-2581 fab release signoff.",
      "Automated Optical (AOI) and 3D X-Ray (AXI) SMT quality lines.",
    ],
    commonMistakes: [
      "Direct-connecting through-hole ground pins to heavy internal planes without thermal reliefs, causing cold solder joints.",
      "Using unequal pad sizes or asymmetric pour connections on 0402/0201 passives.",
    ],
    summary: [
      "DFM checks (annular ring, solder-mask dams, copper-to-edge) ensure bare-board fab yield.",
      "DFA checks (thermal reliefs, symmetric passive pads) and AOI/AXI prevent SMT assembly defects.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-10-1",
        type: "numerical",
        prompt: "A via has copper pad diameter 0.50 mm and drill diameter 0.30 mm. What is its nominal radial annular ring AR?",
        options: ["0.10 mm", "0.20 mm", "0.40 mm", "0.05 mm"],
        correctIndex: 0,
        explanation: "AR = (0.50 − 0.30) / 2 = 0.10 mm.",
        wrongReason: "0.20 mm is the total diametral difference, not radial ring.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-17-10-2",
        type: "conceptual",
        prompt: "What causes 'tombstoning' of a small 0402 chip capacitor during solder reflow?",
        options: [
          "Asymmetric thermal mass/pad geometry melts one side first, and surface tension flips the part upright",
          "The capacitor explodes",
          "Copper planes melt at 260 °C",
          "Annular rings are too wide",
        ],
        correctIndex: 0,
        explanation: "Uneven heating creates unbalanced molten-solder wetting torque.",
        wrongReason: "Copper melts at 1085 °C, not 260 °C.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-17-10-3",
        type: "conceptual",
        prompt: "Why are thermal-relief spoke pads used on through-hole pins connected to large ground planes?",
        options: [
          "To limit heat sinking into the plane during soldering so the pin reaches reflow temperature cleanly",
          "To increase trace inductance",
          "To block DC current",
          "To eliminate copper plating",
        ],
        correctIndex: 0,
        explanation: "Spokes isolate the pin thermally while carrying adequate DC current.",
        wrongReason: "Solid connections sink heat away too fast, causing cold joints.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-17-10-4",
        type: "application",
        prompt: "Which inspection method is required to detect hidden solder voids or head-in-pillow defects beneath a BGA package?",
        options: ["Automated X-Ray Inspection (AXI)", "Visual AOI camera", "Multimeter continuity beep", "Silkscreen check"],
        correctIndex: 0,
        explanation: "X-rays penetrate the silicon/mold body to image hidden underside solder balls.",
        wrongReason: "Optical AOI cameras cannot see underneath an opaque BGA package.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-17-10-5",
        type: "conceptual",
        prompt: "What happens if solder-mask dams between adjacent fine-pitch QFP pads are narrower than the fab's minimum (~75 μm)?",
        options: [
          "The thin mask slivers peel away, increasing solder-bridge shorts between pins",
          "Impedance drops to 10 Ω",
          "The board warps",
          "Vias close up",
        ],
        correctIndex: 0,
        explanation: "Missing solder-mask dams allow molten solder to bridge adjacent pins.",
        wrongReason: "Mask slivers affect solder bridging, not board warpage.",
        chapterRef: "Ch.10 Sec.10.1",
      },
    ],
    furtherExploration: "Open LAB-17: PCB & Electronic Packaging to simulate microstrip Z_0, stackups, and thermal via dissipation.",
  },
];
