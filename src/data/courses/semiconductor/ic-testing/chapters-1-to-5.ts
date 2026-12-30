import { ChapterContent } from "@/types/learning";

export const ICTEST_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-semiconductor-te",
    number: 1,
    title: "Introduction to Semiconductor Testing",
    readingMinutes: 15,
    badgeTitle: "TEST ECONOMICS ANALYST",
    introduction: {
      overview:
        "Manufacturing defects are unavoidable at nanometre scales. Post-silicon IC testing screens out defective dies before expensive packaging and ensures shipped Defective Parts Per Million (DPPM) stays within automotive and data-center targets.",
      whyItMatters:
        "According to Williams & Brown's yield-coverage law, achieving <100 DPPM when wafer yield is 80% requires >99.95% fault coverage!",
      realWorldConnection:
        "Every SoC passes through Automated Test Equipment (ATE) at wafer sort and final package test before shipping.",
      prerequisites: "Course 01 Chapter 10 yield.",
    },
    prerequisiteBridge:
      "Connects Course 01 wafer yield Y to fault coverage T, Williams-Brown escape rate DPPM, and the 10× Rule of test cost.",
    equationIds: ["ICT-INTRO-001"],
    labPredictionPrompt:
      "Calculate the escaped Defective Parts Per Million (DPPM) when true wafer yield is Y = 0.85 and test fault coverage is T = 0.995 (99.5%).",
    references: ["Bushnell, M. L., & Agrawal, V. D., Essentials of Electronic Testing for Digital, Memory and Mixed-Signal VLSI Circuits, Springer."],
    learningObjectives: [
      "Distinguish Manufacturing Verification (functional/structural ATE) from Design Validation (silicon bring-up).",
      "Compute test escape probability P_esc = 1 − Y^(1 − T) and DPPM using Williams-Brown's model.",
      "Explain the 'Rule of 10' in electronics test economics (wafer → package → board → field cost escalation).",
      "Contrast structural ATPG/DFT testing against functional vector testing.",
    ],
    foundationalConcepts: [
      "Rule of 10: catching a bad die at wafer sort costs ~$0.10–$1, vs. ~$1000+ for a field automotive recall.",
      "Williams-Brown law: Defect Level DL = 1 − Y^(1 − T) links yield Y and fault coverage T to DPPM.",
      "Structural scan/BIST tests target manufacturing defects directly rather than re-verifying RTL logic.",
    ],
    detailedTheory: [
      {
        heading: "Test Economics and the Rule of 10",
        body: "Packaging a dead die wastes the BGA substrate and assembly cost; soldering a dead IC onto a server motherboard risks scrapping the entire board. Therefore, foundry test flows screen dies early at wafer probe (CP), re-test after packaging (FT), and run system-level test (SLT).",
        assumptions: "Independent random manufacturing defects across die area.",
      },
      {
        heading: "Williams-Brown Defect Level and DPPM",
        body: "If true yield is Y and structural test fault coverage is T ∈ [0, 1], the fraction of shipped parts that pass test yet contain an undetected fault is DL = 1 − Y^(1 − T). Multiplying DL by 10⁶ gives shipped DPPM.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 1.1 — Wafer sort → packaging → final test flow and Williams-Brown DPPM vs. fault coverage T.",
    },
    equations: [
      {
        label: "Williams-Brown Defect Level & Shipped DPPM",
        latex: "\\text{DL} = 1 - Y^{1 - T}, \\qquad \\text{DPPM} = \\text{DL} \\times 10^6",
        variables: [
          { symbol: "Y", meaning: "True manufacturing wafer yield", unit: "fraction (0 to 1)" },
          { symbol: "T", meaning: "Structural fault coverage", unit: "fraction (0 to 1)" },
          { symbol: "DL", meaning: "Shipped defect level (test escape fraction)", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute 1 − T = 1 − 0.995 = 0.005.",
      "Evaluate DL = 1 − (0.85)^(0.005) and multiply by 10⁶.",
    ],
    workedExample: {
      title: "Computing Shipped DPPM via Williams-Brown Law",
      given: "True wafer yield Y = 0.85 (85%), structural fault coverage T = 0.995 (99.5%).",
      required: "Defect Level DL and shipped DPPM.",
      formulaLatex: "\\text{DL} = 1 - Y^{1 - T}",
      substitution: "1 − T = 0.005; (0.85)^(0.005) = exp(0.005 × ln(0.85)) = exp(−0.0008126)",
      calculation: "DL = 1 − 0.999188 = 0.000812 ⇒ DPPM = 812 DPPM",
      finalAnswer: "DL = 8.12 × 10⁻⁴ (812 DPPM)",
      interpretation: "Even 99.5% coverage ships 812 bad chips per million! Automotive AEC-Q100 (<10 DPPM) demands >99.99% coverage.",
    },
    applications: [
      "Automotive zero-defect (<10 DPPM) ATE test program signoff.",
      "Wafer-level Known Good Die (KGD) screening for multi-chiplet packages.",
    ],
    commonMistakes: [
      "Assuming 99% fault coverage means 1% of chips fail—actually DL depends on yield Y too, and 99% coverage at Y = 0.80 ships ~2,229 DPPM!",
      "Skipping wafer sort on large dies before expensive CoWoS/BGA packaging.",
    ],
    summary: [
      "Early wafer-level screening prevents wasting packaging and board-assembly costs on defective silicon.",
      "Williams-Brown DL = 1 − Y^(1−T) shows why >99.9% fault coverage is mandatory for low DPPM.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-01-1",
        type: "numerical",
        prompt: "Using Williams-Brown DL = 1 − Y^(1−T), if yield Y = 0.50 and fault coverage T = 0.90, what is the approximate shipped defect level DL?",
        options: ["~6.7% (67,000 DPPM)", "~10.0%", "~0.5%", "~50%"],
        correctIndex: 0,
        explanation: "1 − (0.50)^(0.10) = 1 − 0.9330 = 0.0670 = 6.7%.",
        wrongReason: "10% is 1 − T, not 1 − Y^(1−T).",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-20-01-2",
        type: "conceptual",
        prompt: "Why do foundries perform wafer-probe testing (Circuit Probe) BEFORE dicing and packaging?",
        options: [
          "To avoid wasting expensive BGA/chiplet packaging and assembly on already-dead silicon dies",
          "Because packaged chips cannot be tested",
          "To increase wafer defect density",
          "To anneal gate oxides",
        ],
        correctIndex: 0,
        explanation: "Following the Rule of 10, screening out bad dies before packaging saves huge assembly cost.",
        wrongReason: "Packaged chips are also tested at Final Test (FT).",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-20-01-3",
        type: "conceptual",
        prompt: "What is the key difference between Design Validation and Production Manufacturing Test?",
        options: [
          "Validation verifies the design matches specs across PVT corners; Production Test screens each fabricated chip for physical defects",
          "Production Test runs only in simulation",
          "Validation runs on every shipped unit for 10 hours",
          "Both are identical",
        ],
        correctIndex: 0,
        explanation: "Validation checks design correctness once; production test checks every die in milliseconds for fab defects.",
        wrongReason: "Production test must be fast (seconds) and target physical defects.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-20-01-4",
        type: "conceptual",
        prompt: "Why is Known Good Die (KGD) wafer-level testing critical for 2.5D multi-chiplet modules?",
        options: [
          "A single bad chiplet ruins the entire expensive multi-die package (compounded yield loss Y_1·Y_2·...)",
          "Chiplets cannot be tested after wafer dicing",
          "KGD doubles the clock frequency",
          "KGD eliminates solder bumps",
        ],
        correctIndex: 0,
        explanation: "Assembling 4 untested 90%-yield chiplets drops module yield to 0.9⁴ = 65.6%.",
        wrongReason: "KGD protects module yield before bonding.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-20-01-5",
        type: "application",
        prompt: "How does increasing true wafer yield Y from 70% to 95% affect shipped DPPM at fixed fault coverage T = 99%?",
        options: [
          "Shipped DPPM drops by >6× (from ~3,560 DPPM down to ~513 DPPM)",
          "DPPM increases",
          "DPPM stays unchanged",
          "DPPM becomes negative",
        ],
        correctIndex: 0,
        explanation: "Higher baseline yield means fewer defective dies enter test, reducing absolute escapes 1 − Y^(1−T).",
        wrongReason: "Better fab yield always improves shipped quality for fixed coverage.",
        chapterRef: "Ch.1 Sec.1.2",
      },
    ],
    furtherExploration: "Continue to Chapter 2 for wafer-level probe stations, Kelvin 4-wire sensing, and wafer maps.",
  },
  {
    id: "ch-02-wafer-level-testing-and-probe-st",
    number: 2,
    title: "Wafer-Level Testing and Probe Stations",
    readingMinutes: 15,
    badgeTitle: "WAFER PROBE SPECIALIST",
    introduction: {
      overview:
        "Wafer probing lands hundreds of microscopic tungsten or MEMS-spring needles onto 50 μm aluminum/copper bond pads across a 300 mm wafer before dicing.",
      whyItMatters:
        "Needle contact resistance (~0.1–1 Ω) corrupts milliohm and precision-voltage measurements unless 4-wire Kelvin (Force/Sense) probing is used, while multi-site parallel probing cuts ATE test cost.",
      realWorldConnection:
        "300 mm foundry probe cards test 16–64 dies simultaneously and generate spatial wafer maps to diagnose edge-ring or reticle defects.",
      prerequisites: "Course 20 Chapter 1 test flow.",
    },
    prerequisiteBridge:
      "Connects probe-card mechanics (overdrive scrub, cantilever vs. vertical MEMS needles) to 4-wire Kelvin sensing and spatial wafer-map binning.",
    equationIds: ["ICT-PRB-001"],
    labPredictionPrompt:
      "Compare measured voltage error between 2-wire probing and 4-wire Kelvin probing when forcing I = 1.0 A through a 0.50 Ω probe contact resistance.",
    references: ["Burns, M., & Roberts, G. W., An Introduction to Mixed-Signal IC Test and Measurement, Oxford University Press."],
    learningObjectives: [
      "Contrast 2-wire probing against 4-wire Kelvin (Force/Sense) sensing to eliminate needle contact resistance.",
      "Explain probe needle overdrive and scrub marks breaking through native aluminum oxide (Al₂O₃).",
      "Compare cantilever epoxy-ring probe cards against high-density vertical/MEMS bump probe cards.",
      "Diagnose fab process issues from spatial wafer-map signatures (edge ring, radial bullseye, repeating reticle defect).",
    ],
    foundationalConcepts: [
      "Kelvin 4-wire sensing: Force leads carry test current I; high-Z Sense leads draw ~0 A so contact/wire IR drop vanishes from V_DUT!",
      "Overdrive (~50–75 μm): slides probe tip slightly ('scrub') to crack insulating native Al₂O₃ without punching through to ILD.",
      "Wafer-map forensics: repeating die pattern = reticle defect; edge-ring drop = CMP/etch non-uniformity.",
    ],
    detailedTheory: [
      {
        heading: "Probe Card Mechanics and 4-Wire Kelvin Sensing",
        body: "Aluminum bond pads grow a ~3–5 nm insulating native Al₂O₃ skin. Z-axis chuck overdrive presses tilted needles to scrub through the oxide. Because needle contact + trace resistance R_c can reach 0.5–2 Ω, high-current DC measurements separate Force (current) and Sense (high-impedance voltmeter) needles directly on each pad.",
        assumptions: "Voltmeter input impedance >> R_c so sense-lead current ≈ 0.",
      },
      {
        heading: "Multi-Site Probing and Wafer-Map Forensics",
        body: "Testing one die at a time on a 1,000-die wafer is too slow; multi-site probe cards test 4–64 dies in parallel. Plotting pass/fail bins across (X, Y) wafer coordinates exposes physical root causes: repeating bad sites at the same reticle sub-location point to photomask defects.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 2.1 — 4-wire Kelvin Force/Sense wafer probing eliminating needle contact resistance R_c.",
    },
    equations: [
      {
        label: "2-Wire Error vs. 4-Wire Kelvin Voltage Measurement",
        latex: "V_{2\\text{-wire}} = V_{\\text{DUT}} + I\\,(R_{c1} + R_{c2}), \\qquad V_{4\\text{-wire}} = V_{\\text{DUT}} + I_{\\text{sense}} R_s \\approx V_{\\text{DUT}}",
        variables: [
          { symbol: "R_c1, R_c2", meaning: "Force needle contact + cable resistances", unit: "Ω" },
          { symbol: "I_sense", meaning: "Negligible voltmeter input bias current", unit: "A" },
        ],
      },
    ],
    derivationSteps: [
      "Compute 2-wire error = I × (R_c1 + R_c2) = 1.0 × (0.50 + 0.50) = 1.00 V!",
      "Compute 4-wire error = 10⁻⁹ A × 0.50 Ω = 0.5 nV (exact).",
    ],
    workedExample: {
      title: "Eliminating Probe Contact Error with 4-Wire Kelvin Sensing",
      given: "Test current I = 1.0 A into a 0.10 Ω power-switch DUT (true V_DUT = 0.100 V); each needle contact has R_c = 0.50 Ω.",
      required: "Measured voltage in 2-wire vs. 4-wire Kelvin mode (voltmeter I_bias = 1 nA).",
      formulaLatex: "V_{2\\text{-wire}} = I(R_{\\text{DUT}} + 2 R_c), \\qquad V_{4\\text{-wire}} \\approx I\\,R_{\\text{DUT}}",
      substitution: "2-wire: 1.0 × (0.10 + 1.00); 4-wire: 1.0 × 0.10 + 10⁻⁹ × 0.50",
      calculation: "2-wire reads 1.100 V (1000% error!); 4-wire reads 0.100000 V",
      finalAnswer: "2-wire = 1.100 V (1000% error); 4-wire Kelvin = 0.100 V (exact)",
      interpretation: "Without Kelvin sensing, probe resistance completely swamps milliohm R_on and precision bandgap trimming.",
    },
    applications: [
      "Precision bandgap voltage-reference laser/fuse trimming at wafer sort.",
      "Spatial wafer-map yield excursion root-cause diagnosis.",
    ],
    commonMistakes: [
      "Excessive probe overdrive punching through thin pad metal into underlying oxide.",
      "Shorting Force and Sense wires together back at the ATE tester instead of right at the DUT pad.",
    ],
    summary: [
      "4-wire Kelvin probing eliminates needle contact IR drop from precision DUT measurements.",
      "Spatial wafer maps distinguish mask/reticle defects from radial wafer-edge process drift.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-02-1",
        type: "conceptual",
        prompt: "How does 4-wire Kelvin probing eliminate probe-needle contact resistance from a precision voltage measurement?",
        options: [
          "Separate high-impedance Sense needles carry virtually zero current, so zero IR drop occurs across their contact resistance",
          "It cools the needles to superconducting temperatures",
          "It doubles the Force current",
          "It removes the native oxide chemically",
        ],
        correctIndex: 0,
        explanation: "With I_sense ≈ 0, ΔV = I_sense·R_sense ≈ 0 regardless of Force-path resistance.",
        wrongReason: "Force needles still experience IR drop, but Sense needles bypass it.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-20-02-2",
        type: "numerical",
        prompt: "A 2-wire probe forces 500 mA through a DUT with two 0.40 Ω needle contacts. How much false contact voltage error is added to the reading?",
        options: ["400 mV", "200 mV", "800 mV", "0 mV"],
        correctIndex: 0,
        explanation: "Error = 0.50 A × (0.40 + 0.40) Ω = 0.40 V = 400 mV.",
        wrongReason: "Forgetting the return contact resistance gives 200 mV.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-20-02-3",
        type: "conceptual",
        prompt: "Why do wafer probers apply controlled Z-axis 'overdrive' so needles scrub slightly across aluminum bond pads?",
        options: [
          "To break through the thin insulating native Al₂O₃ surface layer and make low-ohm metallic contact",
          "To cut the wafer into individual dies",
          "To melt the silicon",
          "To increase contact resistance",
        ],
        correctIndex: 0,
        explanation: "Aluminum grows a tough ~4 nm insulating oxide in air that must be mechanically breached.",
        wrongReason: "Wafer dicing is done separately with a saw or laser.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-20-02-4",
        type: "application",
        prompt: "On a 300 mm wafer map, every exposure field fails at the exact same (x, y) sub-die position inside the 2×2 reticle. What is the most likely root cause?",
        options: [
          "A particle or pattern defect on the photolithography reticle (repeater defect)",
          "Edge CMP polishing non-uniformity",
          "Random thermal noise in the ATE",
          "Prober chuck tilt",
        ],
        correctIndex: 0,
        explanation: "Repeating failures locked to reticle coordinates pinpoint a photomask defect.",
        wrongReason: "CMP and chuck tilt cause smooth radial or edge gradients, not periodic reticle repeats.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-20-02-5",
        type: "conceptual",
        prompt: "Why do high-pin-count flip-chip wafers use vertical/MEMS probe cards instead of traditional perimeter cantilever needles?",
        options: [
          "Area-array C4 bumps across the die interior cannot be reached by horizontal perimeter cantilever needles",
          "Vertical needles have infinite resistance",
          "Cantilever needles cannot touch aluminum",
          "MEMS needles require no alignment",
        ],
        correctIndex: 0,
        explanation: "Vertical micro-springs land directly on dense 2D bump grids across the entire die.",
        wrongReason: "Cantilever needles work fine on perimeter pads but collide in area arrays.",
        chapterRef: "Ch.2 Sec.2.1",
      },
    ],
    furtherExploration: "Continue to Chapter 3 for parametric I-V characterization (V_th, I_on, I_off, R_contact, TLM).",
  },
  {
    id: "ch-03-electrical-characterization-and-",
    number: 3,
    title: "Electrical Characterization and I-V Testing",
    readingMinutes: 16,
    badgeTitle: "PARAMETRIC PCM ENGINEER",
    introduction: {
      overview:
        "Before testing complex functional logic, foundries measure Process Control Monitor (PCM) scribe-line test structures using Source-Measure Units (SMUs) to extract V_th, I_dsat, I_off, subthreshold slope SS, and contact resistance.",
      whyItMatters:
        "Parametric shifts in scribe-line V_th or Transmission Line Method (TLM) contact resistance catch furnace drift or implant dose errors immediately.",
      realWorldConnection:
        "Every foundry wafer carries standardized PCM test keys in the dicing streets between product dies.",
      prerequisites: "Course 02 Chapters 9–10 MOSFET I-V and Course 20 Chapter 2.",
    },
    prerequisiteBridge:
      "Applies Course 02 MOSFET equations to automated SMU parametric extraction: constant-current V_th, subthreshold SS, and TLM sheet/contact resistance.",
    equationIds: ["ICT-IV-001"],
    labPredictionPrompt:
      "Extract sheet resistance R_sh (Ω/sq) and contact resistance R_c (Ω) from a TLM structure measuring R_tot = 28 Ω at L = 10 μm and R_tot = 48 Ω at L = 30 μm (width W = 20 μm).",
    references: ["Schroder, D. K., Semiconductor Material and Device Characterization, Wiley."],
    learningObjectives: [
      "Extract MOSFET V_th via constant-current and linear maximum-transconductance (g_m,max) extrapolation.",
      "Measure subthreshold swing SS (mV/dec) and off-state leakage I_off on log₁₀(I_D)-V_GS curves.",
      "Apply the Transmission Line Method (TLM) R_tot(L) = 2R_c + R_sh·(L/W) to separate contact resistance from sheet resistance.",
      "Explain SMU compliance current/voltage clamping to protect fragile gate oxides.",
    ],
    foundationalConcepts: [
      "TLM linear fit: R_tot(L) = 2 R_c + (R_sh / W)·L ⇒ y-intercept = 2 R_c, slope = R_sh / W!",
      "Linear extrapolation V_th: tangent at peak g_m intercepts V_GS axis at V_th + V_DS/2.",
      "SMU compliance clamps prevent accidental oxide breakdown during parametric sweeps.",
    ],
    detailedTheory: [
      {
        heading: "MOSFET Parametric Extraction (V_th, g_m, SS, I_off)",
        body: "Automated SMUs sweep V_GS while holding low V_DS (50 mV) to extract peak transconductance g_m,max and extrapolate V_th, then sweep V_DS to V_DD for I_dsat. Plotting log₁₀(I_D) vs. V_GS exposes subthreshold swing SS = dV_GS / d(log₁₀ I_D) (≥ 60 mV/dec at 300 K) and I_off at V_GS = 0.",
        assumptions: "Negligible series resistance at low V_DS or de-embedded via TLM.",
      },
      {
        heading: "Transmission Line Method (TLM) for Contact Resistance",
        body: "Measuring total resistance across identical-width contacts spaced by varying lengths L_1, L_2, L_3 gives R_tot(L) = 2R_c + R_sh(L/W). Plotting R_tot vs. L yields a straight line whose slope equals R_sh/W and whose y-intercept (L = 0) equals 2R_c.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 3.1 — TLM resistance vs. contact spacing L separating 2R_c intercept from R_sh/W slope.",
    },
    equations: [
      {
        label: "Transmission Line Method (TLM) Resistance Model",
        latex: "R_{\\text{tot}}(L) = 2 R_c + R_{\\text{sh}}\\frac{L}{W}",
        variables: [
          { symbol: "R_c", meaning: "Single metal-semiconductor contact resistance", unit: "Ω" },
          { symbol: "R_sh", meaning: "Semiconductor/silicide sheet resistance", unit: "Ω/sq" },
          { symbol: "L, W", meaning: "Contact spacing and conductor width", unit: "m" },
        ],
      },
    ],
    derivationSteps: [
      "Compute slope = (48 − 28) / (30 − 10) = 1.0 Ω/μm ⇒ R_sh = slope × W = 1.0 × 20 = 20 Ω/sq.",
      "Extrapolate to L = 0: 2R_c = 28 − 1.0(10) = 18 Ω ⇒ R_c = 9.0 Ω.",
    ],
    workedExample: {
      title: "TLM Extraction of Sheet and Contact Resistance",
      given: "Contact width W = 20 μm; R_tot(10 μm) = 28.0 Ω, R_tot(30 μm) = 48.0 Ω.",
      required: "Sheet resistance R_sh (Ω/sq) and single-contact resistance R_c (Ω).",
      formulaLatex: "R_{\\text{sh}} = W\\frac{\\Delta R_{\\text{tot}}}{\\Delta L}, \\qquad 2 R_c = R_{\\text{tot}}(0)",
      substitution: "Slope = (48.0 − 28.0)/(30 − 10) = 1.00 Ω/μm; R_sh = 1.00 × 20",
      calculation: "R_sh = 20.0 Ω/sq; 2R_c = 28.0 − 1.00(10) = 18.0 Ω ⇒ R_c = 9.0 Ω",
      finalAnswer: "R_sh = 20.0 Ω/sq; R_c = 9.0 Ω",
      interpretation: "A 9 Ω contact consumes ~18 Ω out of a 10 μm resistor—proving why silicide (NiSi) is vital to keep R_c low.",
    },
    applications: [
      "Foundry scribe-line PCM wafer acceptance testing (WAT).",
      "Ohmic contact optimization in GaN/SiC power devices via TLM.",
    ],
    commonMistakes: [
      "Forgetting the factor of 2 in 2R_c (two contacts in series per resistor!).",
      "Running SMU voltage sweeps without setting a current compliance limit, blowing thin gate oxides.",
    ],
    summary: [
      "PCM parametric sweeps extract V_th, I_dsat, I_off, and SS to monitor foundry process health.",
      "TLM linear regression cleanly decouples contact resistance 2R_c from sheet resistance R_sh.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-03-1",
        type: "numerical",
        prompt: "In a TLM test structure of width W = 10 μm, R_tot(L) has a slope of 2.5 Ω/μm and a y-intercept of 12 Ω. What are R_sh and single-contact R_c?",
        options: ["R_sh = 25 Ω/sq, R_c = 6.0 Ω", "R_sh = 2.5 Ω/sq, R_c = 12 Ω", "R_sh = 25 Ω/sq, R_c = 12 Ω", "R_sh = 5.0 Ω/sq, R_c = 6.0 Ω"],
        correctIndex: 0,
        explanation: "R_sh = slope × W = 2.5 × 10 = 25 Ω/sq; 2R_c = 12 Ω ⇒ R_c = 6.0 Ω.",
        wrongReason: "Remember the y-intercept equals 2R_c (two contacts), not 1R_c.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-20-03-2",
        type: "conceptual",
        prompt: "Why does an automated SMU set a current compliance limit when sweeping a MOSFET gate oxide?",
        options: [
          "To prevent catastrophic thermal runaway or probe-tip welding if oxide breakdown occurs",
          "To increase threshold voltage",
          "To eliminate sheet resistance",
          "To convert NMOS to PMOS",
        ],
        correctIndex: 0,
        explanation: "Compliance clamps power dissipation the instant dielectric breakdown happens.",
        wrongReason: "Compliance protects hardware and DUT rather than altering V_th.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-20-03-3",
        type: "conceptual",
        prompt: "Where are Process Control Monitor (PCM) test structures typically placed on a production wafer?",
        options: [
          "Inside the narrow scribe-line dicing streets between product dies",
          "On the backside of the wafer",
          "Inside the CPU ALU",
          "On the PCB",
        ],
        correctIndex: 0,
        explanation: "Scribe-line PCM keys are probed before dicing and discarded when the saw cuts the streets.",
        wrongReason: "Placing PCM structures inside product dies would waste sellable silicon.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-20-03-4",
        type: "numerical",
        prompt: "At 300 K, an ideal MOSFET has subthreshold swing SS = 65 mV/decade. If V_GS drops by 130 mV below V_th, by what factor does subthreshold current I_D drop?",
        options: ["100×", "10×", "2×", "1000×"],
        correctIndex: 0,
        explanation: "130 mV / 65 mV/dec = 2 decades ⇒ 10² = 100× drop.",
        wrongReason: "Each decade changes current by 10×.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-20-03-5",
        type: "application",
        prompt: "Why is V_th extracted at low drain bias (e.g., V_DS = 50 mV) rather than V_DD?",
        options: [
          "To keep the channel uniform in the linear triode region and avoid Drain-Induced Barrier Lowering (DIBL) distortion",
          "Because SMUs cannot output 1.0 V",
          "To maximize power dissipation",
          "To induce velocity saturation",
        ],
        correctIndex: 0,
        explanation: "Low V_DS measures intrinsic linear V_th, whereas V_DD measures V_th lowered by DIBL.",
        wrongReason: "Comparing V_th(50 mV) vs. V_th(V_DD) directly quantifies DIBL.",
        chapterRef: "Ch.3 Sec.3.1",
      },
    ],
    furtherExploration: "Continue to Chapter 4 for quiescent supply current (IDDQ) defect screening.",
  },
  {
    id: "ch-04-quiescent-current-testing-and-id",
    number: 4,
    title: "Quiescent Current Testing and IDDQ",
    readingMinutes: 15,
    badgeTitle: "IDDQ LEAKAGE DETECTIVE",
    introduction: {
      overview:
        "In static CMOS logic, once switching settles, either the pull-up or pull-down network is OFF—leaving quiescent supply current (IDDQ) in the nanoamp-to-microamp leakage range.",
      whyItMatters:
        "A microscopic gate-oxide pinhole, metal bridge, or floating gate that fails to alter logic voltages at slow test speeds still creates a massive milliamp IDDQ spike when sensitized.",
      realWorldConnection:
        "Differential ΔIDDQ and temperature-compensated IDDQ testing catch latent reliability defects that Boolean stuck-at vectors miss.",
      prerequisites: "Course 04 Chapter 3 CMOS inverter static power.",
    },
    prerequisiteBridge:
      "Applies static CMOS zero-DC-path behavior to detect bridging/gate-oxide defects via supply-current monitoring and ΔIDDQ vector subtraction.",
    equationIds: ["ICT-IDDQ-001"],
    labPredictionPrompt:
      "Diagnose a CMOS wafer with background leakage I_bg = 120 μA where Vector #4 jumps to I_DDQ = 1.45 mA, and evaluate ΔIDDQ sensitivity.",
    references: ["Bushnell, M. L., & Agrawal, V. D., Essentials of Electronic Testing, Springer."],
    learningObjectives: [
      "Explain why healthy static CMOS draws negligible quiescent current when clocks are paused.",
      "Identify defects caught by IDDQ that escape Boolean logic tests (gate-oxide shorts, weak bridges, floating gates).",
      "Contrast fixed-threshold IDDQ against differential ΔIDDQ (max(I_vec) − min(I_vec)) in leaky nanometre nodes.",
      "Explain why analog pull-up resistors, bus contention, and high background subthreshold leakage complicate IDDQ.",
    ],
    foundationalConcepts: [
      "IDDQ = quiescent V_DD current measured after switching transients settle.",
      "Bridging fault between two nets only draws excess IDDQ on vectors that drive the two nets to opposite logic levels (0 vs. 1)!",
      "ΔIDDQ subtracts die-to-die background leakage variation, restoring defect resolution in sub-65 nm CMOS.",
    ],
    detailedTheory: [
      {
        heading: "Physical Basis of IDDQ Defect Screening",
        body: "When a CMOS gate settles, no DC path exists from V_DD to GND. A metal bridge between Node A and Node B draws zero extra current if A = B, but draws hundreds of microamps to milliamps when an ATPG vector sets A = 1, B = 0. Thus 10–30 carefully chosen IDDQ vectors expose defects across the entire chip without observing internal nodes.",
        assumptions: "Static CMOS logic; clocks halted and tristate buses free of contention.",
      },
      {
        heading: "Subthreshold Background Leakage and ΔIDDQ",
        body: "In advanced FinFET/nanometre nodes, healthy chips already draw milliamps of subthreshold + gate leakage, masking a 200 μA defect behind a fixed current limit. Differential ΔIDDQ compares current across multiple vectors on the SAME die: a healthy die varies smoothly (~5%), whereas a defective die spikes sharply on vectors that sensitize the bridge.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 4.1 — CMOS bridging defect creating V_DD-to-GND current path when sensitized (A=1, B=0) and ΔIDDQ vector spike.",
    },
    equations: [
      {
        label: "Differential ΔIDDQ Defect Metric",
        latex: "\\Delta I_{\\text{DDQ}} = I_{\\text{DDQ},\\max} - I_{\\text{DDQ},\\min}, \\qquad I_{\\text{defect}} \\approx I_{\\text{sensitized}} - I_{\\text{bg}}",
        variables: [
          { symbol: "I_DDQ,max/min", meaning: "Highest and lowest quiescent current across test vectors on one die", unit: "A" },
          { symbol: "I_bg", meaning: "Healthy background subthreshold/gate leakage", unit: "A" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ΔIDDQ = 1.45 mA − 0.12 mA = 1.33 mA.",
      "Compare ΔIDDQ / I_bg = 1.33 / 0.12 = 11.1× jump (clear bridging defect!).",
    ],
    workedExample: {
      title: "Detecting a Sensitized Metal Bridge via ΔIDDQ",
      given: "20-vector IDDQ run on one die: 19 vectors measure 115–125 μA (I_bg ≈ 120 μA); Vector #4 measures 1.45 mA.",
      required: "Compute ΔIDDQ and explain why 19 vectors looked normal.",
      formulaLatex: "\\Delta I_{\\text{DDQ}} = I_{\\max} - I_{\\min}",
      substitution: "I_max = 1450 μA, I_min = 115 μA",
      calculation: "ΔIDDQ = 1450 − 115 = 1335 μA (1.335 mA; >11× above baseline)",
      finalAnswer: "ΔIDDQ = 1.335 mA — Fail (bridging/oxide defect sensitized on Vector #4)",
      interpretation: "On the other 19 vectors, the two bridged nodes happened to share the same logic value (0/0 or 1/1), hiding the short!",
    },
    applications: [
      "Latent gate-oxide pinhole screening in automotive MCUs.",
      "ΔIDDQ outlier detection on high-leakage FinFET SoCs.",
    ],
    commonMistakes: [
      "Measuring IDDQ while an internal pull-up resistor or tristate bus contention is active.",
      "Using a single static current limit across fast-corner and slow-corner dies in advanced nodes.",
    ],
    summary: [
      "IDDQ catches physical shorts and oxide pinholes across the entire chip by monitoring static V_DD current.",
      "Differential ΔIDDQ isolates vector-dependent defect spikes from high background leakage.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-04-1",
        type: "conceptual",
        prompt: "Why might a CMOS metal bridge between two internal nodes draw normal leakage on 19 IDDQ vectors and spike to 2 mA on Vector #20?",
        options: [
          "Only Vector #20 drives the two bridged nodes to opposite logic states (1 vs. 0), creating a V_DD-to-GND path",
          "The chip heats up by 200 °C on Vector #20",
          "Clocks run faster on Vector #20",
          "ATE probes slip on Vector #20",
        ],
        correctIndex: 0,
        explanation: "A short between two nodes at identical voltage (both 0 or both 1) conducts zero current.",
        wrongReason: "IDDQ is measured statically with clocks paused.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-20-04-2",
        type: "conceptual",
        prompt: "Why does differential ΔIDDQ outperform a fixed single-threshold IDDQ limit in sub-65 nm CMOS?",
        options: [
          "ΔIDDQ cancels die-to-die background subthreshold leakage variations by comparing vectors on the same chip",
          "ΔIDDQ eliminates the need for a power supply",
          "ΔIDDQ measures AC switching frequency",
          "ΔIDDQ doubles defect current",
        ],
        correctIndex: 0,
        explanation: "Fast-corner dies naturally have much higher background I_bg; subtracting I_min isolates true vector-dependent shorts.",
        wrongReason: "ΔIDDQ still measures static DC supply current.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-20-04-3",
        type: "numerical",
        prompt: "Across 16 IDDQ vectors, a die measures I_min = 420 μA and I_max = 445 μA. What is ΔIDDQ?",
        options: ["25 μA (normal background variation)", "445 μA", "865 μA", "420 μA"],
        correctIndex: 0,
        explanation: "ΔIDDQ = 445 − 420 = 25 μA (~6% pattern-dependent variation, healthy).",
        wrongReason: "445 μA is I_max, not ΔIDDQ.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-20-04-4",
        type: "application",
        prompt: "Which on-chip circuit condition MUST be disabled before measuring IDDQ?",
        options: [
          "On-chip pull-up/pull-down resistors and active tristate bus contention",
          "Static CMOS NAND gates",
          "V_DD power rails",
          "Scan flip-flop clocks",
        ],
        correctIndex: 0,
        explanation: "Intentional DC paths like pull-ups draw continuous current that masks defect signatures.",
        wrongReason: "Static CMOS NAND gates draw negligible quiescent current.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-20-04-5",
        type: "conceptual",
        prompt: "Why can IDDQ detect a weak gate-oxide pinhole that passes Boolean stuck-at testing?",
        options: [
          "The pinhole may not pull the logic voltage past V_DD/2, yet it leaks substantial DC current from gate to channel",
          "Boolean tests run at 0 V",
          "Oxide pinholes speed up the circuit",
          "IDDQ tests only analog pins",
        ],
        correctIndex: 0,
        explanation: "Current monitoring detects subtle resistive defects long before they flip logic levels.",
        wrongReason: "Pinholes degrade reliability even when logic levels remain valid.",
        chapterRef: "Ch.4 Sec.4.1",
      },
    ],
    furtherExploration: "Continue to Chapter 5 for stuck-at, bridging, and transition-delay fault models and DFT scan chains.",
  },
  {
    id: "ch-05-fault-models-and-defect-detectio",
    number: 5,
    title: "Fault Models and Defect Detection",
    readingMinutes: 16,
    badgeTitle: "DFT & ATPG ARCHITECT",
    introduction: {
      overview:
        "Exhaustively testing every combination of a 100-input sequential chip would take longer than the age of the universe. Design-for-Testability (DFT) and Automatic Test Pattern Generation (ATPG) abstract physical defects into tractable logical fault models.",
      whyItMatters:
        "Converting every flip-flop into a Scan Chain turns sequential state explosion into pure combinational controllability and observability.",
      realWorldConnection:
        "Every commercial digital SoC integrates compressed Scan Chains and Built-In Self-Test (MBIST/LBIST).",
      prerequisites: "Course 03 Chapters 3 and 8 logic gates and flip-flops.",
    },
    prerequisiteBridge:
      "Formalizes Single Stuck-At (SA0/SA1) and Transition Delay fault models, ATPG sensitization/propagation, and Scan-Chain shift cycles.",
    equationIds: ["ICT-DFT-001"],
    labPredictionPrompt:
      "Find an input vector (A, B, C) that detects node n1 Stuck-At-0 in Y = (A · B) + C (where n1 = A · B), and compute scan test cycles for 10,000 FFs across 20 scan chains.",
    references: ["Bushnell, M. L., & Agrawal, V. D., Essentials of Electronic Testing, Springer."],
    learningObjectives: [
      "Define Single Stuck-At (SA0/SA1), Bridging, and Transition-Delay (slow-to-rise/fall) fault models.",
      "Derive ATPG test vectors using fault sensitization (drive opposite value) and path propagation (non-controlling side inputs).",
      "Explain how Scan Chains convert sequential flip-flops into directly controllable/observable shift registers.",
      "Calculate total scan test clock cycles from flip-flop count, chain count, and pattern count.",
    ],
    foundationalConcepts: [
      "To detect X Stuck-At-0: (1) Sensitize X = 1, (2) Propagate X to an output via non-controlling gate inputs (1 for AND/NAND, 0 for OR/NOR).",
      "Scan-chain cycles ≈ N_patterns × (N_FF / N_chains + 1) — adding parallel scan chains cuts ATE test time linearly!",
      "At-speed Launch-on-Capture (LOC) tests catch resistive vias and transition-delay timing faults.",
    ],
    detailedTheory: [
      {
        heading: "Stuck-At Fault Sensitization and Propagation",
        body: "For a 2-input AND gate, 0 is the controlling value and 1 is non-controlling. Detecting an internal node SA0 requires setting inputs so the fault-free circuit drives 1 at the fault site while setting every downstream gate's side inputs to non-controlling values so the 1/0 discrepancy ('D') reaches a primary output or scan flip-flop.",
        assumptions: "Single stuck-at fault assumption (one fault per test evaluation).",
      },
      {
        heading: "Scan Chains and At-Speed Transition Testing",
        body: "Muxed-D scan flip-flops connect into N_chains parallel shift registers during Scan-Enable = 1. ATPG shifts in a test vector (L_chain = N_FF/N_chains clocks), pulses 1–2 functional capture clocks, and shifts out the response while shifting in the next vector.",
      },
    ],
    diagram: {
      kind: "ic-yield",
      caption: "Figure 5.1 — Muxed-D scan flip-flop chain and ATPG sensitization/propagation through combinational logic.",
    },
    equations: [
      {
        label: "Scan-Chain Test Cycle Count",
        latex: "N_{\\text{cycles}} \\approx (N_{\\text{pat}} + 1)\\left\\lceil\\frac{N_{\\text{FF}}}{N_{\\text{chains}}}\\right\\rceil + N_{\\text{pat}}",
        variables: [
          { symbol: "N_FF", meaning: "Total sequential flip-flops", unit: "count" },
          { symbol: "N_chains", meaning: "Parallel scan chains", unit: "count" },
          { symbol: "N_pat", meaning: "ATPG test patterns", unit: "count" },
        ],
      },
    ],
    derivationSteps: [
      "Sensitize n1 = A·B to 1 ⇒ A = 1, B = 1.",
      "Propagate n1 through OR gate Y = n1 + C ⇒ set non-controlling C = 0.",
      "Compute scan chain length = 10,000 / 20 = 500 cycles per pattern.",
    ],
    workedExample: {
      title: "ATPG Vector Generation & Scan Test Time Calculation",
      given: "Circuit Y = (A · B) + C with internal net n1 = A · B; SoC has N_FF = 10,000 flip-flops split into N_chains = 20 chains, N_pat = 200 patterns.",
      required: "ATPG vector (A, B, C) for n1 SA0, and total scan clock cycles.",
      formulaLatex: "N_{\\text{cycles}} \\approx (N_{\\text{pat}} + 1)\\frac{N_{\\text{FF}}}{N_{\\text{chains}}} + N_{\\text{pat}}",
      substitution: "Sensitize n1=1 ⇒ A=1, B=1; Propagate through OR ⇒ C=0 (good Y=1, faulty Y=0); chain length = 500",
      calculation: "N_cycles ≈ (201 × 500) + 200 = 100,700 clock cycles",
      finalAnswer: "Vector (A, B, C) = (1, 1, 0); Total scan cycles = 100,700",
      interpretation: "Notice that if C = 1, Y = 1 regardless of n1—masking the fault! Splitting into 200 chains with EDT compression cuts test time 10× further.",
    },
    applications: [
      "ATPG stuck-at and transition-delay scan patterns in digital SoCs.",
      "Memory Built-In Self-Test (MBIST) March-C algorithms for SRAM arrays.",
    ],
    commonMistakes: [
      "Setting a downstream OR gate's side input to 1 (controlling value) instead of 0, blocking fault propagation.",
      "Assuming slow-clock stuck-at tests catch resistive-via timing defects (requires at-speed transition tests).",
    ],
    summary: [
      "ATPG detects faults by sensitizing opposite values and propagating discrepancies along non-controlling paths.",
      "Parallel scan chains turn sequential verification into fast, scalable combinational test.",
    ],
    knowledgeCheck: [
      {
        id: "q-20-05-1",
        type: "numerical",
        prompt: "In Y = (A + B) · C, what input vector (A, B, C) detects A Stuck-At-1 (SA1)?",
        options: ["(0, 0, 1)", "(1, 0, 1)", "(0, 1, 1)", "(0, 0, 0)"],
        correctIndex: 0,
        explanation: "To test A SA1: set A=0 (sensitize), B=0 (non-controlling for OR), C=1 (non-controlling for AND) ⇒ good Y=0, faulty Y=1.",
        wrongReason: "Setting B=1 or C=0 masks the fault.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-20-05-2",
        type: "numerical",
        prompt: "A chip has 8,000 flip-flops divided equally into 16 parallel scan chains. How many shift clock cycles are needed to load one pattern?",
        options: ["500 cycles", "8,000 cycles", "128 cycles", "1,000 cycles"],
        correctIndex: 0,
        explanation: "8,000 / 16 = 500 cycles.",
        wrongReason: "Parallel chains shift simultaneously.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-20-05-3",
        type: "conceptual",
        prompt: "What is the primary purpose of inserting Muxed-D Scan Chains into a digital IC?",
        options: [
          "To make every internal flip-flop directly controllable and observable via serial shifting during test",
          "To double the chip's normal operating clock frequency",
          "To eliminate power rails",
          "To reduce silicon area to zero",
        ],
        correctIndex: 0,
        explanation: "Scan chains convert intractable sequential state machines into combinational ATPG blocks.",
        wrongReason: "Scan muxes add slight area/delay overhead in exchange for >99% testability.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-20-05-4",
        type: "conceptual",
        prompt: "Why are 'at-speed' transition-delay tests required in addition to static stuck-at tests?",
        options: [
          "Resistive vias or weak transistors still settle to the right DC value at 10 MHz, failing only at full GHz clock speed",
          "Stuck-at tests cannot test AND gates",
          "Transition tests require zero clock cycles",
          "Stuck-at tests only work on analog circuits",
        ],
        correctIndex: 0,
        explanation: "Launch-on-capture at-speed pulses catch RC delay defects.",
        wrongReason: "Stuck-at tests cover static logic gates thoroughly, just not AC timing.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-20-05-5",
        type: "application",
        prompt: "Why do large SoCs use On-Chip Test Compression (e.g., EDT) feeding 200+ internal scan chains from just 8 ATE pins?",
        options: [
          "To slash ATE shift time and tester memory without needing 200 external package pins",
          "To eliminate flip-flops",
          "To raise V_DD to 12 V",
          "To bypass wafer probing",
        ],
        correctIndex: 0,
        explanation: "Decompressors fan 8 pin channels out to 200+ short internal chains, cutting test time >10×.",
        wrongReason: "Compression reduces pin count and test time while preserving fault coverage.",
        chapterRef: "Ch.5 Sec.5.2",
      },
    ],
    furtherExploration: "Continue to Chapter 6 for production speed/power binning and guardbanding.",
  },
];
