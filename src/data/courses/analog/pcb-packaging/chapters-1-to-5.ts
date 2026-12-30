import { ChapterContent } from "@/types/learning";

export const PCB_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-pcb-engineering-fundamentals",
    number: 1,
    title: "PCB Engineering Fundamentals",
    readingMinutes: 15,
    badgeTitle: "PCB TRACE ARCHITECT",
    introduction: {
      overview:
        "A Printed Circuit Board (PCB) is not an ideal zero-ohm schematic net—it is a 3D distributed electromagnetic, mechanical, and thermal interconnect substrate.",
      whyItMatters:
        "Sizing copper trace width W for target DC current and voltage drop using IPC-2152 prevents trace overheating, delamination, and ground bounce.",
      realWorldConnection:
        "Server VRMs, EV battery management boards, and high-speed USB4/PCIe motherboards depend on accurate copper-weight ampacity and return-path planning.",
      prerequisites: "Course 05 resistive circuits and Ohm's law.",
    },
    prerequisiteBridge:
      "Transitions from lumped schematic wiring into physical copper foil cross-sections (oz/ft²), sheet resistance, and IPC-2152 temperature-rise ampacity.",
    equationIds: ["PCB-FUND-001"],
    labPredictionPrompt:
      "Calculate the cross-sectional area (mil²), DC resistance per 10 cm, and voltage drop of a 2 oz copper trace (W = 1.0 mm) carrying 4.0 A.",
    references: ["IPC-2152, Standard for Determining Current Carrying Capacity in Printed Board Design."],
    learningObjectives: [
      "Convert PCB copper weight (1 oz/ft² = 35 μm ≈ 1.38 mil) into physical trace thickness.",
      "Compute trace DC resistance R = ρ·L/(W·t) and Joule power dissipation I²R.",
      "Apply IPC-2152 empirical current-carrying scaling I = k·ΔT^0.44·A^0.725 for external vs. internal layers.",
      "Distinguish minimum manufacturing trace/space clearances from electrical creepage/clearance.",
    ],
    foundationalConcepts: [
      "1 oz/ft² copper = 35 μm thickness (2 oz = 70 μm, 0.5 oz = 17.5 μm).",
      "Internal copper traces dissipate ~50% less heat than external air-cooled traces at identical ΔT.",
      "Every signal trace has a paired return path—minimize loop area to curb inductance and EMI.",
    ],
    detailedTheory: [
      {
        heading: "Copper Weight, Sheet Resistance, and DC Drop",
        body: "Copper resistivity at 25 °C is ρ_Cu ≈ 1.72 × 10⁻⁸ Ω·m (rising ~0.39%/°C with temperature). A 1 oz (35 μm) trace has sheet resistance R_sq = ρ/t ≈ 0.49 mΩ/sq. Long high-current power rails require wide polygons or 2–4 oz copper to avoid IR droop.",
        assumptions: "Uniform etched rectangular trace cross-section at 25 °C.",
      },
      {
        heading: "IPC-2152 Thermal Ampacity",
        body: "Joule heating I²R raises trace temperature ΔT above ambient until balanced by FR-4 conduction and air convection. IPC-2152 relates max current to cross-section A (mil²) and ΔT (°C): I = k·ΔT^0.44·A^0.725 (k = 0.048 external, 0.024 internal).",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 1.1 — Cross-section of external vs. internal copper traces on FR-4 dielectric.",
    },
    equations: [
      {
        label: "Trace Resistance & IPC-2152 Ampacity",
        latex: "R = \\frac{\\rho_{\\text{Cu}} L}{W\\,t}, \\qquad I_{\\max} = k\\,\\Delta T^{0.44}\\,A_{\\text{mil}^2}^{0.725}",
        variables: [
          { symbol: "ρ_Cu", meaning: "Copper resistivity (1.72 × 10⁻⁸)", unit: "Ω·m" },
          { symbol: "W, t, L", meaning: "Trace width, thickness, length", unit: "m" },
          { symbol: "A_mil²", meaning: "Cross-sectional area in square mils", unit: "mil²" },
        ],
      },
    ],
    derivationSteps: [
      "Convert 2 oz copper to thickness t = 70 μm.",
      "Compute R = ρ_Cu L / (W·t) for L = 0.10 m, W = 1.0 × 10⁻³ m.",
      "Evaluate voltage drop V_drop = I·R and Joule loss P = I²R.",
    ],
    workedExample: {
      title: "Resistance and IR Drop of a 2 oz Power Trace",
      given: "2 oz copper (t = 70 μm), width W = 1.0 mm, length L = 10 cm (0.10 m), current I = 4.0 A, ρ_Cu = 1.72 × 10⁻⁸ Ω·m.",
      required: "Trace resistance R, voltage drop ΔV, and power dissipated P.",
      formulaLatex: "R = \\frac{\\rho_{\\text{Cu}} L}{W\\,t}, \\qquad \\Delta V = I R",
      substitution: "R = (1.72×10⁻⁸ × 0.10) / (1.0×10⁻³ × 70×10⁻⁶)",
      calculation: "R = 1.72×10⁻⁹ / 7.0×10⁻⁸ = 0.02457 Ω (24.6 mΩ); ΔV = 4.0 × 0.02457 = 98.3 mV; P = 16 × 0.02457 = 0.393 W",
      finalAnswer: "R = 24.6 mΩ, ΔV = 98.3 mV, P_loss = 0.393 W",
      interpretation: "A 1 mm 2 oz trace drops nearly 100 mV over 10 cm at 4 A—motivating wide copper pours for 1.0 V core rails.",
    },
    applications: [
      "High-current motherboard VRM power-delivery polygons.",
      "Automotive BMS high-voltage creepage/clearance routing.",
    ],
    commonMistakes: [
      "Using 1 oz (35 μm) thickness for an internal trace without halving IPC-2152 k.",
      "Routing high-speed traces across a split reference plane, forcing return currents into huge EMI loops.",
    ],
    summary: [
      "Copper weight (1 oz = 35 μm) sets trace resistance and Joule heating.",
      "External air-exposed traces carry ~2× more current than internal traces at equal ΔT.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-01-1",
        type: "numerical",
        prompt: "What is the physical thickness of standard 1 oz/ft² PCB copper foil?",
        options: ["35 μm (~1.38 mil)", "70 μm (~2.76 mil)", "17.5 μm (~0.69 mil)", "100 μm (~3.94 mil)"],
        correctIndex: 0,
        explanation: "1 oz of copper spread uniformly over 1 ft² is ~35 μm (1.38 mil) thick.",
        wrongReason: "70 μm corresponds to 2 oz copper.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-17-01-2",
        type: "conceptual",
        prompt: "Why does an internal PCB trace require roughly twice the cross-sectional area of an external trace for the same current and temperature rise ΔT?",
        options: [
          "Internal traces are encased in thermally insulating FR-4 resin with no direct air convection",
          "Internal copper has double the resistivity",
          "External traces carry AC only",
          "Internal traces have zero inductance",
        ],
        correctIndex: 0,
        explanation: "FR-4 epoxy-glass conducts heat poorly compared to open-air convection on outer layers.",
        wrongReason: "Copper resistivity is identical on inner and outer layers.",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-17-01-3",
        type: "numerical",
        prompt: "If a 1 oz copper trace (R_sq = 0.49 mΩ/sq) is 0.50 mm wide and 50 mm long (100 squares), what is its DC resistance?",
        options: ["49 mΩ", "4.9 mΩ", "490 mΩ", "0.49 mΩ"],
        correctIndex: 0,
        explanation: "R = 100 squares × 0.49 mΩ/sq = 49 mΩ.",
        wrongReason: "50 mm / 0.50 mm = 100 squares, not 10.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-17-01-4",
        type: "conceptual",
        prompt: "Which parameter is most critical for preventing high-voltage arc-over across the surface of a PCB?",
        options: ["Surface creepage distance", "Copper thickness", "Solder mask color", "Silkscreen font size"],
        correctIndex: 0,
        explanation: "Creepage is the shortest path along the insulating PCB surface between conductors.",
        wrongReason: "Copper thickness affects current heating, not surface voltage breakdown.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-17-01-5",
        type: "application",
        prompt: "Why should a 3.3 V digital logic trace never cross a gap in its underlying ground plane?",
        options: [
          "Return current must detour around the gap, creating a large inductive loop that radiates EMI and degrades signal edges",
          "The trace will melt",
          "DC resistance drops to zero",
          "Dielectric constant becomes negative",
        ],
        correctIndex: 0,
        explanation: "High-frequency return currents hug the plane directly under the trace; splits force huge return loops.",
        wrongReason: "DC resistance of the trace itself does not change.",
        chapterRef: "Ch.1 Sec.1.2",
      },
    ],
    furtherExploration: "Continue to Chapter 2 for FR-4 glass-epoxy laminates, D_k/tan δ dispersion, and high-frequency materials.",
  },
  {
    id: "ch-02-pcb-materials-and-fr-4-propertie",
    number: 2,
    title: "PCB Materials and FR-4 Properties",
    readingMinutes: 16,
    badgeTitle: "LAMINATE DIELECTRIC ANALYST",
    introduction: {
      overview:
        "PCB substrates are composite woven-fiberglass and epoxy-resin laminates whose dielectric constant ε_r (D_k), loss tangent tan δ (D_f), and glass-transition temperature T_g govern both GHz signal loss and lead-free reflow survival.",
      whyItMatters:
        "Standard FR-4 (tan δ ≈ 0.020) attenuates multi-gigabit PCIe/RF signals severely, while fiber-weave skew causes intra-pair timing errors on differential pairs.",
      realWorldConnection:
        "28 Gbps+ backplanes and 24/77 GHz automotive radar boards switch from FR-4 to Megtron-6 or PTFE-ceramic Rogers laminates.",
      prerequisites: "Course 17 Chapter 1 and Course 09 transmission-line attenuation.",
    },
    prerequisiteBridge:
      "Connects composite laminate chemistry (E-glass + epoxy, T_g, z-axis CTE) to dielectric attenuation α_d and the fiberglass-weave skew effect.",
    equationIds: ["PCB-MAT-001"],
    labPredictionPrompt:
      "Compare dielectric attenuation (dB/cm) at 10 GHz between standard FR-4 (ε_r = 4.3, tan δ = 0.020) and Rogers RO4350B (ε_r = 3.48, tan δ = 0.0037).",
    references: ["Bogatin, E., Signal and Power Integrity — Simplified, Prentice Hall."],
    learningObjectives: [
      "Define Glass Transition Temperature (T_g) and explain why z-axis CTE expansion above T_g stresses plated through-hole vias.",
      "Compute dielectric attenuation α_d ≈ 0.91·f_GHz·√ε_r·tan δ (dB/cm).",
      "Contrast standard FR-4 against low-loss hydrocarbon/PTFE RF substrates.",
      "Explain the glass-weave skew effect in differential pairs and how spread-glass or 10° routing mitigates it.",
    ],
    foundationalConcepts: [
      "T_g (130–180 °C): above T_g, epoxy softens and z-axis CTE jumps ~3–4×, risking barrel via cracking during reflow.",
      "Dielectric loss α_d scales linearly with frequency f and loss tangent tan δ.",
      "Glass-weave skew: one differential trace riding over glass bundles (ε_r ≈ 6) while its partner rides over resin (ε_r ≈ 3) creates timing skew.",
    ],
    detailedTheory: [
      {
        heading: "Thermal Properties: T_g, T_d, and Z-Axis Expansion",
        body: "FR-4 combines woven E-glass (low CTE) with flame-retardant epoxy (high CTE). While glass constrains x-y expansion (~14–17 ppm/°C), the z-axis expands freely (~50–70 ppm/°C below T_g, jumping to >200 ppm/°C above T_g), straining copper via barrels during 260 °C lead-free soldering.",
        assumptions: "Isotropic bulk laminate average below decomposition temperature T_d.",
      },
      {
        heading: "Dielectric Constant D_k, Loss Tangent D_f, and Fiber Weave",
        body: "At GHz frequencies, polarization lag dissipates energy at rate α_d ≈ 0.91·f_GHz·√ε_r·tan δ (dB/cm, or 2.3·f_GHz·√ε_r·tan δ dB/in). Switching to low-D_f laminates slashes insertion loss by 5×, while spread-glass weaves (1067/1078) or angled routing prevent differential skew.",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 2.1 — Woven glass-resin FR-4 micro-structure causing differential-pair fiber-weave skew.",
    },
    equations: [
      {
        label: "Dielectric Insertion Loss Attenuation",
        latex: "\\alpha_d\\;(\\text{dB/cm}) \\approx 0.91\\,f_{\\text{GHz}}\\,\\sqrt{\\varepsilon_r}\\,\\tan\\delta",
        variables: [
          { symbol: "f_GHz", meaning: "Signal frequency", unit: "GHz" },
          { symbol: "ε_r", meaning: "Relative permittivity (D_k)", unit: "dimensionless" },
          { symbol: "tan δ", meaning: "Dielectric loss tangent (D_f)", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate α_d = 0.91 × 10 × √4.3 × 0.020 for FR-4.",
      "Evaluate α_d = 0.91 × 10 × √3.48 × 0.0037 for RO4350B.",
    ],
    workedExample: {
      title: "10 GHz Dielectric Loss: Standard FR-4 vs. Rogers RO4350B",
      given: "f = 10 GHz; FR-4 (ε_r = 4.3, tan δ = 0.020); RO4350B (ε_r = 3.48, tan δ = 0.0037).",
      required: "Dielectric attenuation α_d (dB/cm) and loss over a 10 cm trace.",
      formulaLatex: "\\alpha_d \\approx 0.91\\,f_{\\text{GHz}}\\,\\sqrt{\\varepsilon_r}\\,\\tan\\delta",
      substitution: "FR-4: 0.91×10×2.074×0.020; RO4350B: 0.91×10×1.865×0.0037",
      calculation: "FR-4: 0.377 dB/cm (3.77 dB / 10 cm); RO4350B: 0.0628 dB/cm (0.63 dB / 10 cm)",
      finalAnswer: "FR-4: 0.377 dB/cm (3.77 dB); RO4350B: 0.063 dB/cm (0.63 dB)",
      interpretation: "Dielectric loss alone attenuates 10 GHz signals >6× more heavily on standard FR-4 than on low-loss RF laminate.",
    },
    applications: [
      "High-T_g (170 °C) FR-4 for lead-free 260 °C BGA assembly.",
      "PTFE/hydrocarbon substrates for 24/77 GHz automotive radar.",
    ],
    commonMistakes: [
      "Evaluating FR-4 ε_r at 1 MHz and assuming it stays identical at 10 GHz.",
      "Routing 25 Gbps differential pairs straight along 0°/90° coarse 106 glass weave.",
    ],
    summary: [
      "High-T_g laminates limit z-axis CTE expansion during lead-free reflow.",
      "Low tan δ materials and spread-glass weaves preserve multi-GHz signal amplitude and timing.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-02-1",
        type: "conceptual",
        prompt: "What happens to FR-4's z-axis coefficient of thermal expansion (CTE) when temperature exceeds its Glass Transition Temperature T_g?",
        options: [
          "It jumps 3–4× (to >200 ppm/°C), straining plated copper via barrels",
          "It drops to zero",
          "Copper melts immediately",
          "Dielectric constant doubles",
        ],
        correctIndex: 0,
        explanation: "Above T_g, the epoxy matrix softens into a rubbery state and expands rapidly along the unreinforced z-axis.",
        wrongReason: "Fiberglass constrains x-y expansion, forcing thermal expansion into the z-axis.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-17-02-2",
        type: "numerical",
        prompt: "Using α_d ≈ 0.91·f_GHz·√ε_r·tan δ, if signal frequency doubles from 5 GHz to 10 GHz on the same laminate, how does dielectric loss (dB/cm) change?",
        options: ["Doubles (2×)", "Quadruples (4×)", "Increases by √2×", "Unchanged"],
        correctIndex: 0,
        explanation: "Dielectric loss α_d is directly proportional to frequency f (whereas conductor skin loss scales as √f).",
        wrongReason: "√f scaling applies to copper skin-effect loss, not dielectric loss.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-17-02-3",
        type: "conceptual",
        prompt: "What causes the 'fiber-weave effect' skew in high-speed differential pairs on FR-4?",
        options: [
          "One trace of the pair travels over glass bundles (ε_r ≈ 6) while its partner travels over epoxy resin pockets (ε_r ≈ 3)",
          "Differential pairs have unequal copper thickness",
          "Solder mask dissolves at GHz frequencies",
          "Vias reverse signal polarity",
        ],
        correctIndex: 0,
        explanation: "Different effective ε_r changes propagation speed v = c/√ε_eff between the two legs.",
        wrongReason: "Copper thickness is uniform; permittivity variation causes velocity mismatch.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-17-02-4",
        type: "conceptual",
        prompt: "Which laminate property primarily dictates dielectric insertion loss at 10 GHz?",
        options: ["Loss tangent tan δ (D_f)", "Glass transition T_g", "Thermal conductivity", "Copper peel strength"],
        correctIndex: 0,
        explanation: "tan δ measures energy dissipated per radian of AC electric-field cycling.",
        wrongReason: "T_g governs mechanical/thermal stability, not RF attenuation.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-17-02-5",
        type: "application",
        prompt: "How do PCB designers mitigate glass-weave skew without switching away from FR-4?",
        options: [
          "Route differential pairs at a ~10° angle to the weave or specify spread-glass styles (e.g., 1067)",
          "Increase trace width to 5 mm",
          "Remove the ground plane",
          "Use 4 oz copper",
        ],
        correctIndex: 0,
        explanation: "Angled routing or zig-zagging averages both traces equally across glass and resin.",
        wrongReason: "Removing the ground plane destroys impedance control.",
        chapterRef: "Ch.2 Sec.2.2",
      },
    ],
    furtherExploration: "Continue to Chapter 3 for symmetric multilayer PCB stackups, core/prepreg build, and plane capacitance.",
  },
  {
    id: "ch-03-multilayer-pcb-stackup",
    number: 3,
    title: "Multilayer PCB Stackup",
    readingMinutes: 16,
    badgeTitle: "STACKUP & PDN DESIGNER",
    introduction: {
      overview:
        "A multilayer PCB alternates copper-clad fiberglass cores with resin-rich prepreg bonding sheets in a mirror-symmetric stackup to provide tight reference planes, controlled impedance, and low-inductance power distribution.",
      whyItMatters:
        "Asymmetric copper distribution warps boards like a bimetallic strip during reflow, whereas closely spaced Power-Ground planes form a natural high-frequency decoupling capacitor.",
      realWorldConnection:
        "4-layer (Sig/GND/PWR/Sig) and 6-layer (Sig/GND/Sig/PWR/GND/Sig) stackups form the backbone of embedded and RF products.",
      prerequisites: "Course 17 Chapter 2 FR-4 laminates.",
    },
    prerequisiteBridge:
      "Applies laminate chemistry to symmetric core/prepreg lamination, stripline vs. microstrip layers, and Power-Ground interplane capacitance.",
    equationIds: ["PCB-STK-001"],
    labPredictionPrompt:
      "Compute the interplane capacitance (nF) and self-resonant impedance benefit of a 10 cm × 10 cm Power-Ground pair separated by 3.0 mil (76.2 μm) FR-4 (ε_r = 4.2).",
    references: ["Ritchey, L. W., Right the First Time: A Practical Handbook on High Speed PCB and System Design."],
    learningObjectives: [
      "Distinguish rigid double-sided C-stage Cores from B-stage Prepreg bonding sheets.",
      "Explain why PCB stackups must be mirror-symmetric in copper weight and dielectric thickness to prevent warpage.",
      "Compare standard 4-layer and 6-layer stackups for EMI shielding and routing density.",
      "Calculate Power-Ground interplane parallel-plate capacitance C_pp = ε_0 ε_r A / d.",
    ],
    foundationalConcepts: [
      "Mirror symmetry across the midplane balances thermal curing stress and prevents bow/twist.",
      "Closely spaced PWR/GND planes (< 4 mil) provide low-inductance GHz decoupling.",
      "Every signal layer should sit adjacent to a continuous solid reference plane.",
    ],
    detailedTheory: [
      {
        heading: "Cores, Prepreg, and Stackup Symmetry",
        body: "Multilayer boards laminate fully cured copper-clad Cores with partially cured B-stage Prepreg sheets under heat and pressure. Keeping layer thicknesses and copper weights symmetric around the center prevents thermal warping during assembly.",
        assumptions: "Uniform resin fill after lamination press cycle.",
      },
      {
        heading: "4-Layer / 6-Layer Architectures and Plane Capacitance",
        body: "In a 4-layer Sig-GND-PWR-Sig board, outer signals reference adjacent GND/PWR planes tightly, while a thin 3–4 mil dielectric between GND and PWR yields C_pp = ε_0 ε_r A / d with sub-nanohenry spreading inductance.",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 3.1 — Symmetric 4-layer/6-layer core-and-prepreg stackup with adjacent GND/PWR planes.",
    },
    equations: [
      {
        label: "Power-Ground Interplane Capacitance",
        latex: "C_{\\text{pp}} = \\frac{\\varepsilon_0\\,\\varepsilon_r\\,A}{d}",
        variables: [
          { symbol: "A", meaning: "Overlapping plane area", unit: "m²" },
          { symbol: "d", meaning: "Dielectric spacing between PWR and GND", unit: "m" },
          { symbol: "ε_r", meaning: "Laminate relative permittivity", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Convert 10 cm × 10 cm to A = 0.010 m² and 3.0 mil to d = 7.62 × 10⁻⁵ m.",
      "Evaluate C_pp = (8.854×10⁻¹² × 4.2 × 0.010) / (7.62×10⁻⁵).",
    ],
    workedExample: {
      title: "Interplane Decoupling Capacitance of a Thin PWR/GND Core",
      given: "Plane area A = 10 cm × 10 cm = 0.010 m², spacing d = 3.0 mil = 76.2 μm, ε_r = 4.2.",
      required: "Parallel-plate interplane capacitance C_pp (nF).",
      formulaLatex: "C_{\\text{pp}} = \\frac{\\varepsilon_0\\,\\varepsilon_r\\,A}{d}",
      substitution: "(8.854 × 10⁻¹² × 4.2 × 0.010) / (76.2 × 10⁻⁶)",
      calculation: "3.719 × 10⁻¹³ / 7.62 × 10⁻⁵ = 4.88 × 10⁻⁹ F = 4.88 nF",
      finalAnswer: "C_pp = 4.88 nF (distributed across the 100 cm² board)",
      interpretation: "A thin 3 mil core supplies ~5 nF of ultra-low-inductance GHz decoupling that discrete ceramic capacitors cannot match above ~200 MHz.",
    },
    applications: [
      "6-layer FPGA/SoC boards with dedicated buried stripline signal layers.",
      "Thin-core (2–3 mil) power-delivery network (PDN) planes.",
    ],
    commonMistakes: [
      "Designing an asymmetric stackup (e.g., 2 oz on top, 1 oz on bottom), causing severe potato-chip warpage.",
      "Placing PWR and GND 40 mil apart on a 4-layer board, wasting interplane capacitance and inflating loop inductance.",
    ],
    summary: [
      "Symmetric core/prepreg stackups prevent warpage and keep every signal layer next to a solid reference plane.",
      "Thin PWR-GND plane pairs form low-inductance distributed decoupling capacitors.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-03-1",
        type: "conceptual",
        prompt: "Why must a multilayer PCB stackup be mirror-symmetric in dielectric thickness and copper weight around its midplane?",
        options: [
          "To balance thermal expansion stresses during lamination and reflow, preventing board bow and twist",
          "To double the trace impedance",
          "To eliminate the need for vias",
          "To reduce copper conductivity",
        ],
        correctIndex: 0,
        explanation: "Asymmetric copper/resin creates bimetallic bending stress during 260 °C reflow.",
        wrongReason: "Symmetry is for mechanical flatness and balanced impedance.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-17-03-2",
        type: "numerical",
        prompt: "If the dielectric spacing d between a Power and Ground plane is halved from 6 mil to 3 mil, how does interplane capacitance C_pp change?",
        options: ["Doubles (2×)", "Halves (0.5×)", "Quadruples (4×)", "Unchanged"],
        correctIndex: 0,
        explanation: "C_pp = εA/d is inversely proportional to d.",
        wrongReason: "Halving d increases capacitance, not halves it.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-17-03-3",
        type: "conceptual",
        prompt: "In a PCB fabrication stackup, what is the role of B-stage Prepreg?",
        options: [
          "Partially cured fiberglass-resin sheets that melt and bond adjacent cores together during lamination",
          "The final green solder mask",
          "The bare copper foil on Layer 1",
          "The tin-lead surface finish",
        ],
        correctIndex: 0,
        explanation: "Prepreg flows under heat/pressure to fill etched copper gaps and glue cores into a monolithic board.",
        wrongReason: "Solder mask is applied externally after etching and drilling.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-17-03-4",
        type: "application",
        prompt: "Why do high-speed 6-layer boards prefer Sig/GND/Sig/PWR/GND/Sig over Sig/Sig/GND/PWR/Sig/Sig?",
        options: [
          "Every signal layer sits immediately adjacent to a solid GND/PWR reference plane, minimizing crosstalk and loop inductance",
          "It uses fewer copper layers",
          "It eliminates blind vias",
          "It removes the need for decoupling capacitors",
        ],
        correctIndex: 0,
        explanation: "Adjacent solid planes shield inner signal layers and provide tight return paths.",
        wrongReason: "Both stackups have 6 copper layers.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-17-03-5",
        type: "conceptual",
        prompt: "Above ~200 MHz, why does thin PWR-GND interplane capacitance outperform discrete surface-mount MLCC capacitors?",
        options: [
          "Planes have sub-nanohenry spreading inductance, whereas MLCC pads/vias add ~0.5–1 nH mounting inductance",
          "Planes have higher ESR",
          "MLCCs stop conducting DC",
          "Planes have infinite capacitance",
        ],
        correctIndex: 0,
        explanation: "Mounting inductance forces discrete MLCCs inductive above their self-resonant frequency.",
        wrongReason: "Lower inductance, not higher ESR, gives planes superior GHz decoupling.",
        chapterRef: "Ch.3 Sec.3.2",
      },
    ],
    furtherExploration: "Continue to Chapter 4 for via barrel inductance, antipad capacitance, and backdrilling.",
  },
  {
    id: "ch-04-copper-layers-vias-and-routing",
    number: 4,
    title: "Copper Layers, Vias and Routing",
    readingMinutes: 16,
    badgeTitle: "VIA & INTERCONNECT ENGINEER",
    introduction: {
      overview:
        "Vias connect copper layers vertically through drilled plated barrels, but every via introduces parasitic inductance (~0.5–1.5 nH), pad capacitance, and—on partial-depth transitions—a dangling reflective stub.",
      whyItMatters:
        "Unused via stubs act as quarter-wave notch resonators that suck out >10 dB of signal energy at GHz frequencies unless removed by backdrilling or blind/buried vias.",
      realWorldConnection:
        "25–56 Gbps server backplanes backdrill through-hole stubs, while smartphone HDI boards use laser-drilled microvias.",
      prerequisites: "Course 17 Chapter 3 stackups.",
    },
    prerequisiteBridge:
      "Quantifies plated through-hole via inductance L_via, aspect-ratio plating limits, and quarter-wave stub resonance f_stub = c/(4·L_stub·√ε_r).",
    equationIds: ["PCB-VIA-001", "PCB-VIA-002"],
    labPredictionPrompt:
      "Compute via inductance L_via (h = 1.6 mm, d = 0.25 mm) and the first quarter-wave notch frequency of a 1.2 mm unused via stub in FR-4 (ε_r = 4.0).",
    references: ["Bogatin, E., Signal and Power Integrity — Simplified, Prentice Hall."],
    learningObjectives: [
      "Distinguish through-hole, blind, buried, and laser-drilled HDI microvias.",
      "Estimate via barrel inductance L_via ≈ 5.08·h·[ln(4h/d) + 1] (nH, h/d in inches).",
      "Calculate the quarter-wave resonant notch frequency f_stub = c / (4·L_stub·√ε_r) of an unused via stub.",
      "Explain why stitching ground vias beside signal vias preserves return-current continuity across layers.",
    ],
    foundationalConcepts: [
      "A 1.6 mm via adds ~1.0 nH inductance—presenting 6.3 Ω reactance at 1 GHz!",
      "Quarter-wave stub resonance: an open-ended unused via barrel of length L_stub shorts the signal at f_stub = c/(4·L_stub·√ε_r).",
      "Drilling aspect ratio (board thickness / drill diameter) must stay ≤ 10:1 for reliable copper electroplating.",
    ],
    detailedTheory: [
      {
        heading: "Via Inductance, Aspect Ratio, and Return Stitching",
        body: "Through-hole vias span all layers; blind/buried/microvias span subsets to save routing area. Plating copper uniformly inside a deep narrow hole fails above ~10:1 aspect ratio. When a signal switches reference planes (e.g., Layer 1 GND to Layer 4 PWR), placing a nearby stitching via lets return current transition without a huge loop.",
        assumptions: "Cylindrical plated barrel in homogeneous dielectric.",
      },
      {
        heading: "Via Stub Quarter-Wave Resonance and Backdrilling",
        body: "If a signal enters on Layer 1 and exits on Layer 3 of a 1.6 mm board, the remaining 1.2 mm barrel down to Layer 10 acts as an open-circuited transmission-line stub. At f_stub = c/(4 L_stub √ε_r), the stub reflects a dead short, carving a deep notch in S₂₁. Controlled-depth backdrilling removes the unused stub.",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 4.1 — Through-hole via with reflective unused stub vs. backdrilled via and ground stitching via.",
    },
    equations: [
      {
        label: "Via Barrel Inductance & Stub Quarter-Wave Notch",
        latex: "L_{\\text{via}}(\\text{nH}) \\approx 5.08\\,h_{\\text{in}}\\left[\\ln\\!\\left(\\frac{4 h_{\\text{in}}}{d_{\\text{in}}}\\right) + 1\\right], \\qquad f_{\\text{stub}} = \\frac{c}{4\\,L_{\\text{stub}}\\sqrt{\\varepsilon_r}}",
        variables: [
          { symbol: "h_in, d_in", meaning: "Via length and barrel diameter", unit: "inches" },
          { symbol: "L_stub", meaning: "Unused via stub length", unit: "m" },
        ],
      },
    ],
    derivationSteps: [
      "Convert h = 1.6 mm (0.063 in) and d = 0.25 mm (0.00984 in) to compute L_via.",
      "Evaluate f_stub = 3×10⁸ / (4 × 1.2×10⁻³ × √4.0).",
    ],
    workedExample: {
      title: "Via Barrel Inductance and Quarter-Wave Stub Notch",
      given: "Board thickness h = 1.6 mm (0.063 in), drill d = 0.25 mm (0.00984 in), unused stub L_stub = 1.2 mm, ε_r = 4.0.",
      required: "Via inductance L_via (nH) and stub notch frequency f_stub (GHz).",
      formulaLatex: "L_{\\text{via}} \\approx 5.08\\,h_{\\text{in}}[\\ln(4h_{\\text{in}}/d_{\\text{in}}) + 1], \\qquad f_{\\text{stub}} = \\frac{c}{4\\,L_{\\text{stub}}\\sqrt{\\varepsilon_r}}",
      substitution: "4h/d = 4×1.6/0.25 = 25.6 ⇒ ln(25.6)+1 = 4.243",
      calculation: "L_via = 5.08 × 0.063 × 4.243 = 1.36 nH; f_stub = 3×10⁸ / (4 × 1.2×10⁻³ × 2.0) = 31.25 GHz",
      finalAnswer: "L_via = 1.36 nH; f_stub = 31.25 GHz",
      interpretation: "A 1.2 mm stub notches 31 GHz signals (and already degrades 15 GHz Nyquist edges); backdrilling to <0.25 mm pushes f_stub > 150 GHz.",
    },
    applications: [
      "Controlled-depth backdrilling on 25–112 Gbps SerDes backplanes.",
      "Laser-drilled 0.1 mm microvias in dense 0.4 mm-pitch BGA fanouts.",
    ],
    commonMistakes: [
      "Using a single via for a decoupling capacitor (always use dual vias or wide low-L pads).",
      "Forgetting to place return-path stitching vias when transitioning signals between layers.",
    ],
    summary: [
      "Every via adds ~0.5–1.5 nH inductance; shorter, wider, or parallel vias minimize PDN impedance.",
      "Unused via stubs create quarter-wave S₂₁ notches that require backdrilling or blind/microvia routing.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-04-1",
        type: "numerical",
        prompt: "An unused 1.5 mm via stub sits in FR-4 (ε_r = 4.0). At what frequency does its first quarter-wave resonance notch occur?",
        options: ["25.0 GHz", "50.0 GHz", "12.5 GHz", "100 GHz"],
        correctIndex: 0,
        explanation: "f_stub = 3×10⁸ / (4 × 1.5×10⁻³ × 2.0) = 25.0 GHz.",
        wrongReason: "Forgetting √ε_r = 2 gives 50 GHz.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-17-04-2",
        type: "conceptual",
        prompt: "What is the purpose of controlled-depth backdrilling on high-speed PCBs?",
        options: [
          "To drill away the unused copper barrel stub of a through-hole via, eliminating quarter-wave resonance",
          "To widen the trace width on Layer 1",
          "To add extra copper thickness",
          "To remove solder mask",
        ],
        correctIndex: 0,
        explanation: "Removing the dangling stub eliminates the open-circuited transmission-line notch.",
        wrongReason: "Backdrilling removes plating, not adds copper.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-17-04-3",
        type: "conceptual",
        prompt: "Why should a ground stitching via be placed immediately adjacent to a high-speed signal via transitioning between GND-referenced layers?",
        options: [
          "To provide a short, low-inductance path for the high-frequency return current to follow the signal",
          "To short the signal to ground",
          "To increase via stub length",
          "To raise characteristic impedance to 200 Ω",
        ],
        correctIndex: 0,
        explanation: "Without a nearby stitching via, return current spreads across the board seeking distant decoupling.",
        wrongReason: "Stitching vias connect the reference planes, never the signal net.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-17-04-4",
        type: "numerical",
        prompt: "A 2.0 mm thick board is drilled with 0.20 mm vias. What is the drill aspect ratio?",
        options: ["10:1", "5:1", "20:1", "2:1"],
        correctIndex: 0,
        explanation: "2.0 mm / 0.20 mm = 10:1 (at the standard electroplating reliability limit).",
        wrongReason: "Aspect ratio is thickness divided by diameter.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-17-04-5",
        type: "application",
        prompt: "Which via technology enables fanout of fine-pitch (0.4 mm) BGA packages without blocking inner routing channels?",
        options: [
          "Laser-drilled blind microvias (often via-in-pad plated over)",
          "1.0 mm through-hole vias",
          "Backdrilled press-fit pins",
          "Castellated edge holes",
        ],
        correctIndex: 0,
        explanation: "Sub-100 μm laser microvias fit directly inside BGA pads and stop on Layer 2.",
        wrongReason: "Large through-hole vias consume all inner layers.",
        chapterRef: "Ch.4 Sec.4.1",
      },
    ],
    furtherExploration: "Continue to Chapter 5 for microstrip and stripline characteristic impedance Z_0 and propagation delay.",
  },
  {
    id: "ch-05-transmission-lines-and-microstri",
    number: 5,
    title: "Transmission Lines and Microstrip Impedance",
    readingMinutes: 17,
    badgeTitle: "IMPEDANCE CONTROL ENGINEER",
    introduction: {
      overview:
        "Whenever a PCB trace length exceeds roughly one-sixth of the signal's electrical rise-time length, it behaves as a distributed transmission line rather than a lumped wire.",
      whyItMatters:
        "Matching trace geometry (width w, dielectric height h, thickness t, ε_r) to 50 Ω single-ended or 90/100 Ω differential prevents signal reflections and ringing.",
      realWorldConnection:
        "DDR5 memory buses, PCIe lanes, and 50 Ω RF microstrip feeds on FR-4 and Rogers substrates all rely on IPC-2141 impedance synthesis.",
      prerequisites: "Course 09 Chapter 3 transmission lines and Course 17 Chapter 3.",
    },
    prerequisiteBridge:
      "Applies Course 09 transmission-line theory to physical PCB microstrip (outer layer) and stripline (inner layer) geometries.",
    equationIds: ["PCB-Z0-001"],
    labPredictionPrompt:
      "Compute single-ended microstrip impedance Z_0 and effective permittivity ε_eff for w = 0.25 mm, h = 0.15 mm, t = 0.035 mm, ε_r = 4.2.",
    references: ["IPC-2141A, Design Guide for High-Speed Controlled Impedance Circuit Boards."],
    learningObjectives: [
      "Determine when a trace is electrically 'long' using the 1/6 rise-time rule L > t_r / (6·t_pd).",
      "Calculate microstrip Z_0 using the Hammerstad/IPC-2141 logarithmic approximation.",
      "Contrast outer-layer microstrip (faster v_p, lower ε_eff due to air above) against buried stripline (higher ε_eff = ε_r, superior shielding).",
      "Explain how odd-mode coupling lowers differential impedance Z_diff = 2·Z_odd.",
    ],
    foundationalConcepts: [
      "Propagation delay t_pd: ~5.5–6.0 ps/mm on microstrip, ~6.8 ps/mm in buried FR-4 stripline.",
      "Wider trace w or thinner dielectric h increases capacitance C' and LOWERS Z_0.",
      "Differential impedance Z_diff = 2·Z_odd < 2·Z_0 due to edge-to-edge mutual capacitance.",
    ],
    detailedTheory: [
      {
        heading: "Critical Length and Microstrip vs. Stripline",
        body: "An outer microstrip sits partially in air and partially in FR-4, giving ε_eff ≈ (ε_r + 1)/2 + [(ε_r − 1)/2]/√(1 + 12h/w) and faster wave speed c/√ε_eff. A buried stripline is surrounded symmetrically by FR-4 (ε_eff = ε_r), shielding EMI completely.",
        assumptions: "Quasi-TEM mode; w/h between 0.1 and 2.0.",
      },
      {
        heading: "IPC-2141 Microstrip Impedance & Differential Coupling",
        body: "Microstrip impedance obeys Z_0 ≈ [87 / √(ε_r + 1.41)] · ln[5.98h / (0.8w + t)]. Bringing two traces close together adds mutual capacitance C_m, lowering odd-mode impedance so Z_diff = 2·Z_odd (e.g., 100 Ω differential from two ~55 Ω single-ended traces).",
      },
    ],
    diagram: {
      kind: "pcb-stack",
      caption: "Figure 5.1 — Microstrip (air + dielectric) vs. buried stripline E-field distribution.",
    },
    equations: [
      {
        label: "IPC-2141 Microstrip Impedance & Effective Permittivity",
        latex: "Z_0 \\approx \\frac{87}{\\sqrt{\\varepsilon_r + 1.41}}\\ln\\!\\left(\\frac{5.98\\,h}{0.8\\,w + t}\\right), \\qquad t_{pd} = \\frac{\\sqrt{\\varepsilon_{\\text{eff}}}}{c}",
        variables: [
          { symbol: "w, h, t", meaning: "Trace width, dielectric height, copper thickness", unit: "mm" },
          { symbol: "ε_r", meaning: "Substrate relative permittivity", unit: "dimensionless" },
          { symbol: "t_pd", meaning: "Propagation delay per unit length", unit: "s/m" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate 0.8w + t = 0.8(0.25) + 0.035 = 0.235 mm and 5.98h = 0.897 mm.",
      "Compute ln(0.897 / 0.235) = ln(3.817) = 1.339.",
      "Multiply by 87 / √(4.2 + 1.41) = 87 / 2.3685 = 36.73.",
    ],
    workedExample: {
      title: "50 Ω Microstrip Trace Sizing on 4-Layer FR-4",
      given: "w = 0.25 mm, h = 0.15 mm, t = 0.035 mm (1 oz), ε_r = 4.2.",
      required: "Characteristic impedance Z_0 (Ω).",
      formulaLatex: "Z_0 \\approx \\frac{87}{\\sqrt{\\varepsilon_r + 1.41}}\\ln\\!\\left(\\frac{5.98\\,h}{0.8\\,w + t}\\right)",
      substitution: "87/√5.61 = 36.73; ln(5.98×0.15 / (0.8×0.25 + 0.035)) = ln(0.897 / 0.235) = 1.3395",
      calculation: "Z_0 = 36.73 × 1.3395 = 49.2 Ω",
      finalAnswer: "Z_0 ≈ 49.2 Ω (within 2% of 50 Ω target)",
      interpretation: "Notice w/h ≈ 1.67 yields ~50 Ω on standard ε_r = 4.2 FR-4; thicker 1.6 mm 2-layer boards require ~2.9 mm wide traces for 50 Ω!",
    },
    applications: [
      "50 Ω RF microstrip feeds and USB/PCIe 90/100 Ω differential lanes.",
      "Length-matched DDR5 byte-lane serpentine routing.",
    ],
    commonMistakes: [
      "Routing 50 Ω RF on a 1.6 mm 2-layer board with a thin 0.25 mm trace (actually ~125 Ω, causing severe mismatch).",
      "Forgetting solder mask lowers microstrip Z_0 by ~2–3 Ω.",
    ],
    summary: [
      "Trace impedance Z_0 depends on the w/h ratio and dielectric ε_r.",
      "Buried striplines travel slower (ε_eff = ε_r) than microstrips but provide complete EMI shielding.",
    ],
    knowledgeCheck: [
      {
        id: "q-17-05-1",
        type: "conceptual",
        prompt: "If a PCB designer increases microstrip trace width w while keeping dielectric height h fixed, how does Z_0 change?",
        options: ["Z_0 decreases", "Z_0 increases", "Z_0 stays identical", "Z_0 becomes purely reactive"],
        correctIndex: 0,
        explanation: "Wider trace increases capacitance per unit length C', lowering Z_0 = √(L'/C').",
        wrongReason: "Narrower traces raise Z_0; wider traces lower Z_0.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-17-05-2",
        type: "conceptual",
        prompt: "Why does a signal propagate slightly faster on an outer microstrip than on a buried stripline of the same FR-4 laminate?",
        options: [
          "Microstrip electric fields pass partly through air (ε_r = 1), giving lower ε_eff than buried stripline",
          "Stripline copper has higher resistance",
          "Microstrips have zero inductance",
          "Air increases permittivity",
        ],
        correctIndex: 0,
        explanation: "Lower ε_eff yields faster phase velocity v = c/√ε_eff.",
        wrongReason: "Stripline is completely surrounded by FR-4 (ε_eff = ε_r).",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-17-05-3",
        type: "numerical",
        prompt: "A buried stripline in ε_r = 4.0 FR-4 has length 150 mm. Using v = c/√ε_r (c = 300 mm/ns), what is its propagation delay?",
        options: ["1.00 ns", "0.50 ns", "2.00 ns", "0.25 ns"],
        correctIndex: 0,
        explanation: "v = 300 / √4.0 = 150 mm/ns ⇒ delay = 150 mm / 150 mm/ns = 1.00 ns.",
        wrongReason: "0.50 ns is the vacuum speed-of-light delay.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-17-05-4",
        type: "conceptual",
        prompt: "When two 50 Ω single-ended traces are brought close together as a tightly coupled differential pair, how does differential impedance Z_diff compare to 100 Ω?",
        options: ["Slightly below 100 Ω (Z_diff = 2·Z_odd < 2·Z_0)", "Exactly 200 Ω", "Exactly 50 Ω", "Always > 150 Ω"],
        correctIndex: 0,
        explanation: "Mutual edge capacitance lowers odd-mode impedance Z_odd below Z_0.",
        wrongReason: "Z_diff = 2·Z_odd, not Z_odd alone.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-17-05-5",
        type: "application",
        prompt: "On a 1.6 mm thick 2-layer FR-4 board (no inner ground plane), why is a 50 Ω microstrip trace ~2.9 mm wide?",
        options: [
          "Impedance depends on the w/h ratio (~1.8), so large h = 1.6 mm demands a proportionally wide trace",
          "2-layer boards require 4 oz copper",
          "Wide traces eliminate skin effect completely",
          "1.6 mm FR-4 has ε_r = 20",
        ],
        correctIndex: 0,
        explanation: "Keeping w/h ≈ 1.8 on h = 1.6 mm forces w ≈ 2.9 mm, whereas 4-layer h = 0.15 mm needs only w ≈ 0.27 mm.",
        wrongReason: "FR-4 permittivity is ~4.2–4.5 regardless of thickness.",
        chapterRef: "Ch.5 Sec.5.2",
      },
    ],
    furtherExploration: "Continue to Chapter 6 for signal integrity, reflection ringing, and NEXT/FEXT crosstalk.",
  },
];
