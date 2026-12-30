import { ChapterContent } from "@/types/learning";

export const RF_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-smith-chart-construction-and-app",
    number: 6,
    title: "Smith Chart Construction and Applications",
    readingMinutes: 17,
    badgeTitle: "SMITH CHART NAVIGATOR",
    introduction: {
      overview:
        "Invented by Phillip Smith in 1939, the Smith Chart maps the entire right-half complex impedance plane (Re(Z) ≥ 0) conformally inside the unit reflection disk |Γ| ≤ 1—turning tedious complex fractional transmission-line algebra into intuitive rotations and circle intersections.",
      whyItMatters:
        "Every Vector Network Analyzer (VNA) displays S11 natively on a Smith Chart; reading inductive vs. capacitive arcs, series vs. shunt matching directions, and VSWR circles instantly guides bench RF tuning.",
      realWorldConnection:
        "RF hardware engineers walk a mismatched antenna point across constant-r and constant-g circles on a Smith Chart to pick exact nH/pF LC matching parts in seconds.",
      prerequisites: "Chapter 5 complex reflection coefficient Γ_L.",
    },
    prerequisiteBridge:
      "Plots Chapter 5's complex Γ = (z − 1)/(z + 1) bilinear mapping graphically so Chapter 3 transmission-line shifts become simple circular rotations.",
    equationIds: ["RF-SMITH-001"],
    labPredictionPrompt:
      "Plot normalized impedance z_L = 0.60 + j 0.80 on a 50 Ω Smith Chart and find its exact 180°-opposite normalized admittance y_L and |Γ|.",
    learningObjectives: [
      "Normalize complex impedances z = Z / Z_0 = r + j x onto the unit Γ-plane.",
      "Identify key Smith Chart landmarks: center (1 + j0, matched), far left (−1, short), far right (+1, open), upper hemisphere (+jX inductive), lower hemisphere (−jX capacitive).",
      "Execute Impedance-to-Admittance inversion cleanly via a 180° rotation through the chart center.",
      "Rotate clockwise 'Toward Generator' along constant-|Γ| VSWR circles by electrical angle 2βl (full 360° circle = λ/2).",
    ],
    foundationalConcepts: [
      "Bilinear Mapping Γ(z) = (z − 1)/(z + 1): maps all passive impedances (r ≥ 0) inside |Γ| ≤ 1; horizontal axis carries purely real resistances, vertical curves trace constant reactance x.",
      "Rotation Toward Generator (CW = 2βl): walking distance l from load toward source rotates Γ clockwise by 2βl = 4π(l/λ) radians—completing one full 360° lap every λ/2.",
      "180° Z ↔ Y Inversion: replacing Γ by −Γ flips z = (1 + Γ)/(1 − Γ) cleanly into y = (1 − Γ)/(1 + Γ) = 1/z, allowing instant transitions between series components (z-circles) and shunt components (y-circles).",
    ],
    detailedTheory: [
      {
        heading: "Geometry of Constant-r and Constant-x Circles",
        body: "Writing Γ = Γ_r + j Γ_i and inverting z = r + j x = (1 + Γ)/(1 − Γ) yields two exact orthogonal circle families: Constant-Resistance circles centered at (r/(1+r), 0) of radius 1/(1+r) (all tangent to the right open point (+1, 0)!), and Constant-Reactance arcs centered at (1, 1/x) of radius 1/|x|. Upper-half arcs always represent inductive (+j x) impedances, while lower-half arcs represent capacitive (−j x) impedances.",
        assumptions: "Normalized reference impedance Z_0 (typically 50 Ω) with passive loads r ≥ 0.",
      },
      {
        heading: "Admittance Inversion and Lumped/Stub Trajectories",
        body: "Why do RF engineers overlay a rotated Admittance chart (or flip 180°)? Adding a SERIES capacitor or inductor moves strictly along a constant-r impedance circle (up for +jL, down for −jC). Adding a SHUNT capacitor or inductor or parallel stub adds admittances directly, moving strictly along a constant-g admittance circle (flipped 180°!). Knowing both motions turns any 2-element L-network match into a two-arc walk straight into the exact center (1 + j0) bullseye.",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 6.1 — Normalized Smith Chart illustrating constant-r/x grid, inductive upper half, capacitive lower half, and 180° Z↔Y symmetry.",
    },
    equations: [
      {
        label: "Smith Chart Normalization & Reflection Inversion",
        latex: "z = \\frac{Z}{Z_0} = r + j x, \\qquad \\Gamma = \\frac{z - 1}{z + 1}, \\qquad y = \\frac{1}{z} = g + j b \\iff \\Gamma_y = -\\Gamma",
        variables: [
          { symbol: "z, y", meaning: "Normalized impedance and admittance", unit: "dimensionless" },
          { symbol: "r, x", meaning: "Normalized resistance and reactance", unit: "dimensionless" },
          { symbol: "g, b", meaning: "Normalized conductance and susceptance", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Normalize load Z_L = (30 + j 40) Ω by Z_0 = 50 Ω: z_L = 0.60 + j 0.80.",
      "Invert directly by multiplying numerator/denominator by complex conjugate: y_L = (0.60 − j 0.80) / (0.60² + 0.80²).",
      "Evaluate Γ_L = (−0.40 + j 0.80) / (1.60 + j 0.80) and verify magnitude |Γ| = 0.500.",
    ],
    workedExample: {
      title: "Smith Chart Normalization, 180° Y-Inversion & Reflection Radius",
      given: "Load Z_L = (30.0 + j 40.0) Ω connected to a Z_0 = 50.0 Ω system.",
      required: "Normalized impedance z_L, exact 180°-opposite normalized admittance y_L, and Smith Chart radius |Γ|.",
      formulaLatex: "z_L = \\frac{30 + j40}{50}, \\qquad y_L = \\frac{1}{z_L}, \\qquad |\\Gamma| = \\frac{|z_L - 1|}{|z_L + 1|}",
      substitution: "z_L = 0.60 + j 0.80;  |z_L|² = 0.36 + 0.64 = 1.00;  |Γ| = |(−0.40 + j0.80)| / |(1.60 + j0.80)|",
      calculation: "y_L = (0.60 − j 0.80) / 1.00 = 0.60 − j 0.80;  |Γ| = √(0.16 + 0.64) / √(2.56 + 0.64) = √0.80 / √3.20 = √0.25 = 0.500",
      finalAnswer: "z_L = 0.60 + j 0.80,  y_L = 0.60 − j 0.80,  |Γ| = 0.500 (VSWR = 3.00:1)",
      interpretation:
        "Because |z_L| = 1.00 sits right on the unit-impedance circle, 180° reflection lands symmetrically at y_L = 0.60 − j 0.80—meaning a single shunt +j 0.80 inductive stub cancels the imaginary susceptance to leave pure g = 0.60 before matching!",
    },
    applications: [
      "Plotting swept VNA S11 data onto a Smith Chart reveals PCB connector discontinuities instantly via characteristic inductive/capacitive loops.",
      "Single-stub shunt matching walks clockwise along the constant-|Γ| circle until hitting the g = 1.0 circle, then adds an equal-and-opposite ±j b shunt stub to hit center.",
    ],
    commonMistakes: [
      "Walking counter-clockwise when moving 'Toward Generator' along a transmission line (Toward Generator = Clockwise; Toward Load = Counter-Clockwise!).",
      "Adding a series capacitor while reading susceptance on the admittance circle (series additions follow impedance r-circles; shunt additions follow admittance g-circles!).",
    ],
    summary: [
      "The Smith Chart maps complex passive impedances inside |Γ| ≤ 1 so rotations represent lossless line length and 180° reflections swap Z ↔ Y.",
      "Inductive impedances sit in the upper half-plane, capacitive in the lower half-plane, and the exact match point sits at center (1 + j0).",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch6-q1",
        type: "conceptual",
        prompt: "On a standard Impedance Smith Chart, where do ALL inductive passive loads (R > 0, X > 0) reside?",
        options: [
          "Strictly inside the upper half of the unit circle",
          "Strictly inside the lower half",
          "On the horizontal real axis only",
        ],
        correctIndex: 0,
        explanation: "Positive reactance (+jX) maps to positive imaginary Γ in the upper hemisphere; capacitive loads (−jX) occupy the lower half.",
        wrongReason: "Remember upper = inductive (+jX), lower = capacitive (−jX).",
        chapterRef: "ch-06-smith-chart-construction-and-app",
      },
      {
        id: "rf-ch6-q2",
        type: "numerical",
        prompt: "How much electrical line length toward the generator corresponds to a full 360° clockwise revolution around the Smith Chart?",
        options: ["λ_g / 2", "λ_g", "λ_g / 4"],
        correctIndex: 0,
        explanation: "Because phase factor inside Γ(l) is exp(−j 2βl), 2βl = 2π requires l = π/β = λ_g / 2!",
        wrongReason: "Notice the factor of 2 in 2βl doubles rotation rate relative to wave phase.",
        chapterRef: "ch-06-smith-chart-construction-and-app",
      },
      {
        id: "rf-ch6-q3",
        type: "mcq",
        prompt: "To convert a plotted impedance z = 2.0 + j 1.0 directly into normalized admittance y = 1/z graphically on a Smith Chart, what geometric move do you perform?",
        options: [
          "Reflect 180° symmetrically straight across the center origin (same |Γ| radius, opposite angle)",
          "Rotate 90° clockwise",
          "Move vertically to the top rim",
        ],
        correctIndex: 0,
        explanation: "Negating Γ (180° center reflection) swaps (1+Γ)/(1−Γ) cleanly into (1−Γ)/(1+Γ) = 1/z.",
        wrongReason: "Z ↔ Y inversion is always an exact half-circle (180°, equivalent to λ/4) rotation.",
        chapterRef: "ch-06-smith-chart-construction-and-app",
      },
      {
        id: "rf-ch6-q4",
        type: "conceptual",
        prompt: "If you add an ideal lossless SERIES inductor directly in series with an arbitrary load Z_L on an Impedance Smith Chart, how does the point move?",
        options: [
          "Moves UPWARD (clockwise) along its own constant normalized-resistance (r) circle",
          "Moves straight toward the center along the real axis",
          "Moves along the constant-VSWR circle",
        ],
        correctIndex: 0,
        explanation: "Series reactance changes x → x + x_L while leaving real normalized resistance r unchanged.",
        wrongReason: "Constant-VSWR circles represent transmission-line travel, not series lumped inductors.",
        chapterRef: "ch-06-smith-chart-construction-and-app",
      },
      {
        id: "rf-ch6-q5",
        type: "application",
        prompt: "During single-stub SHUNT matching on a Smith Chart, which circle must the transmission line first rotate onto before attaching the shunt stub?",
        options: [
          "The g = 1.0 unit-conductance circle (so the parallel stub only needs to cancel +jb)",
          "The outer |Γ| = 1 rim",
          "The x = 10 circle",
        ],
        correctIndex: 0,
        explanation: "Once normalized admittance reaches y = 1 + jb, an equal-and-opposite shunt stub (−jb) lands dead center at y = 1 + j0!",
        wrongReason: "Shunt elements add admittances (g + jb), requiring real part g = 1 first.",
        chapterRef: "ch-06-smith-chart-construction-and-app",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Smith, P. H. Electronic Applications of the Smith Chart.",
    ],
    furtherExploration: "Proceed to Chapter 7 to synthesize exact impedance matching circuits: Quarter-Wave Transformers and L-Section LC networks.",
  },
  {
    id: "ch-07-impedance-matching-and-quarter-w",
    number: 7,
    title: "Impedance Matching and Quarter-Wave Transformers",
    readingMinutes: 16,
    badgeTitle: "IMPEDANCE MATCHING ARCHITECT",
    introduction: {
      overview:
        "Bridging mismatched RF sources and loads cleanly without wasting power in resistive pads requires lossless reactive matching networks—specifically Quarter-Wave λ/4 transmission-line transformers and two-element lumped L-section LC matches.",
      whyItMatters:
        "An unmatched 10 Ω RF power transistor output or 120 Ω dipole antenna loses massive gain unless matched closely to 50 Ω via low-loss L/C or λ/4 sections.",
      realWorldConnection:
        "Multi-stage Doherty cellular base-station power amplifiers, antenna tuners, and balanced Wilkinson splitters all build upon Quarter-Wave λ/4 impedance inversion.",
      prerequisites: "Chapter 3 quarter-wave line behavior and Chapter 6 Smith Chart normalization.",
    },
    prerequisiteBridge:
      "Applies Chapter 3's λ/4 impedance inversion formula and Chapter 6's z-y matching trajectories to design exact lossless Quarter-Wave Transformers and L-section LC networks.",
    equationIds: ["RF-MATCH-001"],
    labPredictionPrompt:
      "Calculate both the required characteristic impedance Z_q and physical PCB length (at 2.40 GHz, ε_eff = 2.56) of a λ/4 transformer matching a 100 Ω load cleanly to 50 Ω.",
    learningObjectives: [
      "Derive the Quarter-Wave Transformer matching law Z_q = √(Z_0 · R_L) from Chapter 3 Z_in(l).",
      "Handle complex reactive loads Z_L = R_L + jX_L before a λ/4 section (inserting a short series/line length first to cancel reactance).",
      "Synthesize 2-element L-section lumped L/C matching networks for arbitrary R_load ≠ R_source using Quality Factor Q_match = √(R_high/R_low − 1).",
      "Compare single-section narrowband matching against multi-section Binomial/Chebyshev wideband λ/4 transformers.",
    ],
    foundationalConcepts: [
      "Quarter-Wave Geometric Mean (Z_q = √(Z_0 R_L)): a λ/4 segment of impedance Z_q transforms real load R_L into Z_in = Z_q² / R_L = Z_0 with zero reflection at center frequency f_0.",
      "L-Section Lumped Match Q_match = √(R_high / R_low − 1): uses one shunt reactance across the HIGHER resistance and one series reactance against the LOWER resistance to transform real part cleanly while canceling reactances.",
      "Bandwidth Trade-Off: matching steep impedance ratios raises loaded circuit Q, narrowing fractional bandwidth Δf / f_0 ≈ 1 / Q.",
    ],
    detailedTheory: [
      {
        heading: "Quarter-Wave Transformer Physics and Complex Loads",
        body: "Taking limit βl → π/2 (l = λ_g/4) in Chapter 3's Z_in(l) equation lets tan(βl) → ∞ dominate, leaving Z_in = Z_q² / Z_L! For real load R_L targeting input Z_0, setting Z_q = √(Z_0 R_L) cancels first-order reflections between Z_0|Z_q and Z_q|R_L cleanly 180° out of phase at f_0! Notice if load Z_L has an imaginary part (R + jX), one cannot simply use real Z_q directly—you must first either tune out jX with a stub/capacitor OR step distance d toward the generator until hitting a purely real resistance spot on the Smith Chart before attaching the λ/4 section.",
        assumptions: "Lossless TEM quarter-wave segment operating near center design frequency f_0.",
      },
      {
        heading: "Two-Element Lumped L-Section Matching",
        body: "Below ~2 GHz where physical λ/4 PCB traces grow awkwardly long (several centimeters), two tiny SMD components (one series, one shunt—forming an 'L') match any R_low to R_high cleanly. Shunt reactance j B across R_high reduces parallel real impedance downward to match R_low = R_high / (1 + Q²), giving exact match quality Q = √(R_high/R_low − 1). Choosing low-pass (series L, shunt C) vs. high-pass (series C, shunt L) simultaneously suppresses transmitter harmonics or blocks DC bias!",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 7.1 — Quarter-Wave Transformer Z_q = √(Z_0 R_L) beside 2-element L-section low-pass matching network.",
    },
    equations: [
      {
        label: "Quarter-Wave Transformer & L-Section Matching Q",
        latex: "Z_q = \\sqrt{Z_0 R_L}, \\qquad l_q = \\frac{c}{4 f_0 \\sqrt{\\varepsilon_{\\text{eff}}}}, \\qquad Q_m = \\sqrt{\\frac{R_{\\text{high}}}{R_{\\text{low}}} - 1}",
        variables: [
          { symbol: "Z_q", meaning: "Quarter-wave line characteristic impedance", unit: "Ω" },
          { symbol: "l_q", meaning: "Physical quarter-wavelength on substrate", unit: "m (or mm)" },
          { symbol: "Q_m", meaning: "L-section matching transformation quality factor", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute geometric mean characteristic impedance Z_q = √(50.0 × 100.0) = 70.71 Ω.",
      "Compute guided quarter-wavelength l_q = c / (4 · f_0 · √ε_eff) at 2.40 GHz on ε_eff = 2.56 (√2.56 = 1.60).",
      "Cross-check equivalent L-section quality factor Q_m = √(100/50 − 1) = 1.00.",
    ],
    workedExample: {
      title: "2.4 GHz Quarter-Wave Transformer & L-Section Check",
      given: "Match a purely real antenna load R_L = 100.0 Ω cleanly into a Z_0 = 50.0 Ω feedline at f_0 = 2.40 GHz on a substrate with ε_eff = 2.56 (c = 3.00 × 10⁸ m/s).",
      required: "Transformer impedance Z_q (Ω), physical PCB length l_q (mm), and equivalent L-section nodal Q_m.",
      formulaLatex: "Z_q = \\sqrt{50.0 \\times 100.0}, \\qquad l_q = \\frac{3.00\\times 10^8}{4(2.40\\times 10^9)\\sqrt{2.56}}",
      substitution: "Z_q = √5000;  √2.56 = 1.60;  l_q = 0.03125 m / 1.60;  Q_m = √(100/50 − 1)",
      calculation: "Z_q = 70.71 Ω;  l_q = 0.01953 m = 19.53 mm;  Q_m = √1.00 = 1.00",
      finalAnswer: "Z_q = 70.71 Ω,  Length l_q = 19.53 mm (L-match Q_m = 1.00)",
      interpretation:
        "A narrow 19.5 mm microstrip printed to 70.7 Ω width cleanly transforms 100 Ω down to exact 50.0 Ω at 2.40 GHz with wide Q ≈ 1 bandwidth.",
    },
    applications: [
      "3 dB Wilkinson Power Dividers pair TWO 70.7 Ω quarter-wave branches with a 100 Ω isolation resistor so one 50 Ω input splits evenly into two matched, isolated 50 Ω outputs!",
      "Stepped multi-section Chebyshev quarter-wave transformers match steep ratios across 3:1+ octave radar bandwidths.",
    ],
    commonMistakes: [
      "Putting a λ/4 transformer directly onto a COMPLEX load (R + jX) expecting pure 50 Ω input—complex loads give complex Z_q² / (R + jX) ≠ 50 Ω unless tuned real first!",
      "Putting the shunt L-match capacitor across the LOWER resistor instead of the HIGHER resistor (reversing L-orientation leaves R_high un-matchable!).",
    ],
    summary: [
      "A lossless λ/4 segment of impedance Z_q = √(Z_0 R_L) transforms real resistance R_L cleanly to Z_0.",
      "Lumped L-sections match arbitrary real/complex impedances compactly below ~2 GHz with predictable Q_m bandwidth.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch7-q1",
        type: "numerical",
        prompt: "What quarter-wave characteristic impedance Z_q matches a 200 Ω folded dipole cleanly to a 50 Ω coaxial cable?",
        options: ["100 Ω", "125 Ω", "70.7 Ω"],
        correctIndex: 0,
        explanation: "Z_q = √(50 × 200) = √10,000 = 100.0 Ω.",
        wrongReason: "Quarter-wave uses the geometric mean √(Z_0 R_L), not the arithmetic average 125 Ω!",
        chapterRef: "ch-07-impedance-matching-and-quarter-w",
      },
      {
        id: "rf-ch7-q2",
        type: "conceptual",
        prompt: "In a 2-element L-section matching network transforming R_low = 12.5 Ω up to R_high = 50 Ω, across WHICH port MUST the shunt component connect?",
        options: [
          "Across the higher resistance port (50 Ω), because shunt susceptance pulls resistance downward from 50 Ω to 12.5 Ω",
          "Across the lower resistance port (12.5 Ω)",
          "Either port works identically",
        ],
        correctIndex: 0,
        explanation: "Adding parallel conductance/susceptance only lowers equivalent parallel resistance, while series reactance raises equivalent series resistance.",
        wrongReason: "Always put shunt across R_high and series against R_low.",
        chapterRef: "ch-07-impedance-matching-and-quarter-w",
      },
      {
        id: "rf-ch7-q3",
        type: "numerical",
        prompt: "What is the matching quality factor Q_m for an L-section transforming a 5.0 Ω RF power transistor output up to 50 Ω?",
        options: ["3.00", "9.00", "10.0"],
        correctIndex: 0,
        explanation: "Q_m = √(50 / 5.0 − 1) = √9 = 3.00 (limiting fractional bandwidth to ~1/3).",
        wrongReason: "Take the square root of (R_high/R_low − 1).",
        chapterRef: "ch-07-impedance-matching-and-quarter-w",
      },
      {
        id: "rf-ch7-q4",
        type: "mcq",
        prompt: "Why does a multi-section 3-stage quarter-wave transformer achieve MUCH wider bandwidth than a single λ/4 section when matching 25 Ω to 100 Ω?",
        options: [
          "Gradual intermediate impedance steps create smaller per-step reflections that cancel over a broad frequency span",
          "Longer metal creates negative capacitance",
          "It removes dielectric ε_eff",
        ],
        correctIndex: 0,
        explanation: "Splitting large mismatch ratios into progressive Binomial/Chebyshev λ/4 steps lowers loaded Q per step.",
        wrongReason: "Same principle as anti-reflection graded optical coatings!",
        chapterRef: "ch-07-impedance-matching-and-quarter-w",
      },
      {
        id: "rf-ch7-q5",
        type: "application",
        prompt: "Why do single-stage RF Power Amplifier matching networks prefer a LOW-PASS L-section (series L, shunt C) over a HIGH-PASS L-section?",
        options: [
          "Attenuates harmonic distortion (2f_0, 3f_0) generated by the PA while matching fundamental f_0",
          "Passes DC power straight into the antenna",
          "Doubles output power rating",
        ],
        correctIndex: 0,
        explanation: "Low-pass matching acts simultaneously as an impedance transformer AND a harmonic filter.",
        wrongReason: "High-pass L-sections (series C, shunt L) are chosen when DC blocking is needed on the signal path instead.",
        chapterRef: "ch-07-impedance-matching-and-quarter-w",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Bowick, C., Blyler, J., & Ajluni, C. RF Circuit Design.",
    ],
    furtherExploration: "Proceed to Chapter 8 to characterize multi-port microwave amplifiers, filters, and couplers rigorously with Scattering (S) Parameters.",
  },
  {
    id: "ch-08-s-parameters-and-network-analysi",
    number: 8,
    title: "S-Parameters and Network Analysis",
    readingMinutes: 16,
    badgeTitle: "S-PARAMETER NETWORK ANALYST",
    introduction: {
      overview:
        "Measuring traditional open-circuit Z-parameters or short-circuit Y-parameters fails above ~100 MHz: stray pad capacitance ruins open circuits, bondwire inductance ruins short circuits, and active RF transistors burst into oscillation when shorted or opened! Scattering (S) parameters solve this cleanly using matched 50 Ω incident and reflected power waves.",
      whyItMatters:
        "Every RF filter, coaxial cable, LNA, mixer, and antenna datasheet specifies performance strictly through 2-port or N-port S-parameter Touchstone (`.s2p`) matrices.",
      realWorldConnection:
        "Measuring forward gain |S21|², reverse isolation |S12|, and input/output Return Loss |S11|, |S22| on a calibrated VNA stabilizes active microwave amplifiers cleanly inside stable Smith Chart circles.",
      prerequisites: "Chapter 5 reflection coefficient Γ and multi-port linear matrices.",
    },
    prerequisiteBridge:
      "Generalizes Chapter 5's 1-port reflection coefficient Γ = S11 into full N-port traveling-wave Scattering matrices connecting input waves [a] to exiting waves [b].",
    equationIds: ["RF-SPAR-001"],
    labPredictionPrompt:
      "Calculate transmitted power percentage, reflected power percentage, and internal dissipated heat fraction for a passive 2-port filter measured at |S11| = 0.10 and |S21| = −2.0 dB.",
    learningObjectives: [
      "Define normalized incident power wave a_i = V_i⁺/√Z_0 and reflected wave b_i = V_i⁻/√Z_0 inside [b] = [S][a].",
      "Interpret all four 2-port parameters cleanly when terminated in Z_0: S11 (input reflection), S21 (forward gain/transmission), S12 (reverse isolation), and S22 (output reflection).",
      "Check Reciprocity (S = S^T for passive isotropic networks without ferrites) and Lossless Unitarity (∑ |S_ki|² = 1).",
      "Compute Insertion Loss IL = −20 log10 |S21| and isolate internal ohmic/dielectric heat loss from mismatch reflection loss.",
    ],
    foundationalConcepts: [
      "Matched Termination Measurement: S_ij = b_i / a_j measured strictly with ALL other ports terminated in non-reflecting matched 50 Ω loads (no unstable opens or shorts!).",
      "Power Wave Accounting: in any passive 2-port fed at Port 1 with Port 2 matched (a_2 = 0), Conservation of Energy requires |S11|² + |S21|² + Fraction_Dissipated = 1.",
      "Non-Reciprocal Components: isolators and circulators break S12 ≠ S21 deliberately via biased ferrite materials so amplifiers stay shielded from antenna reflections.",
    ],
    detailedTheory: [
      {
        heading: "Why S-Parameters Replace Z/Y/H Matrices at Microwave",
        body: "Below 10 MHz, voltage probes and open/short port tests measure Z or H matrices effortlessly. At 10 GHz, a physical shorting strap acts as an inductor, an open connector radiates energy, and an open-terminated GaAs FET breaks into self-oscillation. S-parameters terminate unused ports strictly in matched Z_0 = 50 Ω (preventing reflections a_k = 0) and capture b_1 = S11 a_1 + S12 a_2, b_2 = S21 a_1 + S22 a_2. Squaring magnitudes immediately gives fractional powers: |S11|² = reflected fraction, |S21|² = transmitted power gain.",
        assumptions: "Equal 50 Ω reference port impedances on Port 1 and Port 2; linear small-signal operation.",
      },
      {
        heading: "Reciprocity, Losslessness, and Power Budget",
        body: "Any passive isotropic network built from R, L, C, and transmission lines obeys Reciprocity: S21 = S12 symmetrically. If the network is also completely lossless (no resistors, ideal dielectrics), total exiting power must equal entering power: |S11|² + |S21|² = 1 (Unitary matrix S†S = I). Whenever a real filter measures |S11|² + |S21|² < 1, the missing fraction (1 − |S11|² − |S21|²) converts directly into internal heat inside copper/substrate!",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 8.1 — Two-port Scattering wave flow graph linking incident waves (a1, a2) and outgoing waves (b1, b2) via S11, S21, S12, S22.",
    },
    equations: [
      {
        label: "2-Port S-Parameter Energy Conservation & Insertion Loss",
        latex: "\\begin{bmatrix} b_1 \\\\ b_2 \\end{bmatrix} = \\begin{bmatrix} S_{11} & S_{12} \\\\ S_{21} & S_{22} \\end{bmatrix} \\begin{bmatrix} a_1 \\\\ a_2 \\end{bmatrix}, \\qquad \\text{IL}_{\\text{dB}} = -20\\log_{10}|S_{21}|, \\qquad P_{\\text{loss}} = 1 - |S_{11}|^2 - |S_{21}|^2",
        variables: [
          { symbol: "S_{11}, S_{21}", meaning: "Input reflection and forward transmission coefficients", unit: "dimensionless" },
          { symbol: "\\text{IL}_{\\text{dB}}", meaning: "Passive insertion loss in decibels", unit: "dB" },
          { symbol: "P_{\\text{loss}}", meaning: "Fraction of incident power dissipated internally", unit: "fraction" },
        ],
      },
    ],
    derivationSteps: [
      "Convert |S21|_dB = −2.00 dB back into linear magnitude |S21| = 10^(−2.00 / 20) = 0.79433.",
      "Square |S11| = 0.10 to find reflected power fraction (1.0%) and square |S21| = 0.79433 to find transmitted power fraction (63.10%).",
      "Subtract both from 1.000 to isolate exact internal copper/dielectric heat dissipation fraction.",
    ],
    workedExample: {
      title: "2-Port Microwave Bandpass Filter Power Accounting",
      given: "Measured in a 50 Ω VNA at passband 5.8 GHz, a passive microstrip filter exhibits |S11| = 0.100 (Return Loss = 20.0 dB) and Insertion Loss |S21| = −2.00 dB.",
      required: "Linear |S21|, percentage of input power reflected, transmitted, and absorbed as internal heat.",
      formulaLatex: "|S_{21}| = 10^{-2.00/20}, \\qquad f_{\\text{heat}} = 1 - |S_{11}|^2 - |S_{21}|^2",
      substitution: "|S21| = 10^(−0.10) = 0.79433;  |S11|² = (0.100)² = 0.010;  |S21|² = 10^(−0.20) = 0.6310",
      calculation: "Reflected = 1.00%;  Transmitted = 63.10%;  Dissipated Heat = 1.00 − 0.010 − 0.6310 = 0.3590 (35.90%)",
      finalAnswer: "|S21| = 0.794,  Reflected = 1.0%,  Transmitted = 63.1%,  Heat Loss = 35.9%",
      interpretation:
        "Although Return Loss is an excellent 20 dB (only 1% mismatch reflection!), that 2 dB insertion loss turns nearly 36% of transmit power into filter heating—illustrating why high-Q cavity duplexers beat lossy microstrips on base stations.",
    },
    applications: [
      "Low-Noise Amplifiers (LNAs) exhibit |S21| ≫ 1 (e.g. +18 dB gain → |S21| = 7.94) while tiny |S12| (< −30 dB) keeps output matching adjustments from detuning the input.",
      "Rollett's Stability Factor K check built from S11, S22, S12, S21 guarantees an RF transistor will never burst into spurious oscillation at any passive load.",
    ],
    commonMistakes: [
      "Cascading two blocks by simply multiplying S21,A × S21,B without accounting for inter-stage reflections when S22,A ≠ 0 and S11,B ≠ 0 (use Transmission T-parameters or Mason's Gain Rule!).",
      "Assuming |S11| = 0 implies |S21| = 1 (a matched 3 dB attenuator pad has S11 = 0, yet |S21| = 0.707 and dissipates 50% power as heat!).",
    ],
    summary: [
      "S-parameters measure linear multi-port RF amplitude/phase behavior cleanly under matched 50 Ω terminations.",
      "For any passive terminated network, |S11|² + |S21|² ≤ 1 partitions power exactly among reflection, transmission, and heat.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch8-q1",
        type: "numerical",
        prompt: "An ideal lossless reciprocal 2-port filter has |S11| = 0.60 at a band-edge frequency. What MUST |S21| equal?",
        options: ["0.80", "0.40", "0.64"],
        correctIndex: 0,
        explanation: "Lossless conservation requires |S11|² + |S21|² = 1 → 0.36 + |S21|² = 1 → |S21| = √0.64 = 0.80.",
        wrongReason: "Add SQUARED magnitudes (power fractions), not linear amplitudes!",
        chapterRef: "ch-08-s-parameters-and-network-analysi",
      },
      {
        id: "rf-ch8-q2",
        type: "conceptual",
        prompt: "Why do RF engineers measure S-parameters using matched 50 Ω terminations instead of open/short-circuit Z/Y tests?",
        options: [
          "Stray parasitic pad capacitances/inductances ruin opens/shorts at GHz, and active amplifiers oscillate when terminated in opens or shorts",
          "50 Ω resistors are completely lossless",
          "Voltmeters stop working above 1 kHz",
        ],
        correctIndex: 0,
        explanation: "Traveling power waves under broadband 50 Ω terminations avoid open/short parasitic discontinuities and stabilize active FETs.",
        wrongReason: "Always terminate un-driven ports in exact Z_0 during S-parameter characterization.",
        chapterRef: "ch-08-s-parameters-and-network-analysi",
      },
      {
        id: "rf-ch8-q3",
        type: "numerical",
        prompt: "A matched passive 6.0 dB RF attenuator pad has S11 = 0, S22 = 0, and S21 = 0.50 (−6.02 dB). What percentage of input power turns into heat inside the attenuator?",
        options: ["75%", "50%", "25%"],
        correctIndex: 0,
        explanation: "Transmitted power = |S21|² = 0.5² = 25%; Reflected = 0%; Heat = 100% − 25% = 75%!",
        wrongReason: "6 dB voltage attenuation cuts power to one-fourth (25%), dissipating 75% as heat.",
        chapterRef: "ch-08-s-parameters-and-network-analysi",
      },
      {
        id: "rf-ch8-q4",
        type: "mcq",
        prompt: "Which component intentionally violates passive reciprocity (S12 ≠ S21) so signals pass forward with ~0.3 dB loss yet reverse reflections drop by >20 dB?",
        options: ["Ferrite RF Isolator / Circulator", "Coaxial cable", "Quarter-wave stub"],
        correctIndex: 0,
        explanation: "Magnetized ferrites break time-reversal symmetry, giving tiny S21 loss and huge S12 reverse isolation.",
        wrongReason: "All isotropic passive copper/dielectric structures enforce S21 = S12 identically.",
        chapterRef: "ch-08-s-parameters-and-network-analysi",
      },
      {
        id: "rf-ch8-q5",
        type: "application",
        prompt: "For a high-gain active LNA with S21 = +20 dB and S12 = −35 dB, what does S12 represent physically?",
        options: [
          "Reverse isolation—how weakly output reflections/signals leak backward to the antenna input",
          "Input DC bias leakage",
          "Thermal noise figure",
        ],
        correctIndex: 0,
        explanation: "Small |S12| makes the amplifier nearly 'unilateral', keeping output load changes from upsetting input impedance.",
        wrongReason: "Index order S_out,in reads b_1 / a_2 (from Port 2 back to Port 1).",
        chapterRef: "ch-08-s-parameters-and-network-analysi",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Gonzalez, G. Microwave Transistor Amplifiers: Analysis and Design.",
    ],
    furtherExploration: "Proceed to Chapter 9 to confine millimeter-wave power inside hollow metallic waveguides and high-Q cavity resonators.",
  },
  {
    id: "ch-09-waveguides-and-microwave-resonator",
    number: 9,
    title: "Waveguides and Microwave Resonators",
    readingMinutes: 17,
    badgeTitle: "WAVEGUIDE & CAVITY ENGINEER",
    introduction: {
      overview:
        "Above 10 GHz, coaxial center conductors suffer unbearable skin-effect heating and dielectric breakdown. Hollow rectangular metallic waveguides discard the center conductor completely, supporting crisp TE/TM bouncing waveguide modes above a geometry-set cutoff frequency f_c while enclosing ultra-high-Q cavity resonators.",
      whyItMatters:
        "Because waveguides act as strict natural high-pass pipes (blocking every signal below f_c), sizing broad wall 'a' guarantees clean single-mode TE₁₀ transmission free of multimodal dispersion distortion.",
      realWorldConnection:
        "Airport radars, deep-space Ka-band satellite dishes, and 5G backhaul links route kilowatts of microwave power through machined WR-90/WR-28 hollow pipes and cylindrical dielectric/cavity filters.",
      prerequisites: "Chapter 2 electromagnetic waves and Chapter 5 RLC Q-factor (Course 05).",
    },
    prerequisiteBridge:
      "Transitions from Chapter 4 two-conductor TEM lines (coax/microstrip) to single-conductor hollow TE/TM waveguide modes and high-Q resonant cavities.",
    equationIds: ["RF-WG-001"],
    labPredictionPrompt:
      "Determine the dominant TE₁₀ cutoff frequency, usable single-mode band, and guide wavelength λ_g at 10.0 GHz inside a standard air-filled WR-90 waveguide (a = 22.86 mm).",
    learningObjectives: [
      "Explain why hollow single-conductor pipes CANNOT support a pure TEM mode (zero longitudinal E and H simultaneously) and propagate TE/TM modes instead.",
      "Calculate TE_mn / TM_mn cutoff frequency f_c,mn = (c / (2√ε_r)) √((m/a)² + (n/b)²).",
      "Size waveguide broad-to-narrow ratio (a ≈ 2b) to maximize clean single-mode TE₁₀ bandwidth between f_c,10 and f_c,20.",
      "Compute dispersive waveguide wavelength λ_g = λ_0 / √(1 − (f_c / f)²) > λ_0 and contrast group velocity v_g < c vs. phase velocity v_p > c.",
    ],
    foundationalConcepts: [
      "No TEM in Hollow Pipe: by Ampere's law, closed magnetic loops inside a hollow tube require enclosed axial displacement or conduction current; removing the inner conductor forbids pure TEM.",
      "Dominant TE₁₀ Mode (f_c,10 = c / (2 a)): lowest propagating cutoff occurs when broad wall width a equals exactly half a free-space wavelength!",
      "Superluminal Phase Speed vs. Subluminal Energy Speed: oblique zigzag wall bounces speed phase crest intersections faster than light (v_p > c, λ_g > λ_0), while true signal energy travels at group speed v_g = c √(1 − (f_c/f)²) < c.",
    ],
    detailedTheory: [
      {
        heading: "Rectangular Waveguide TE/TM Modes and Cutoff",
        body: "Solving Helmholtz's wave equation inside a rectangular metal box of width a > height b with vanishing tangential electric field on all four walls quantizes transverse wavenumbers k_x = mπ/a and k_y = nπ/b. Axial propagation constant becomes β = √(k² − (mπ/a)² − (nπ/b)²). Whenever frequency falls below f_c,mn = (c / (2√ε_r)) √((m/a)² + (n/b)²), β turns purely imaginary—meaning fields decay exponentially as evanescent attenuation! Note TM modes require BOTH m ≥ 1 and n ≥ 1 (so TM₁₀ doesn't exist), leaving TE₁₀ cleanly as the fundamental lowest mode.",
        assumptions: "Hollow air-filled (ε_r = 1) rectangular waveguide with width a > 2b (typically a = 2b).",
      },
      {
        heading: "Waveguide Dispersion and Cavity Resonators",
        body: "For f > f_c,10 in air, axial wavelength stretches longer than free-space: λ_g = λ_0 / √(1 − (f_c/f)²), and phase velocity v_p = c / √(1 − (f_c/f)²) > c while group energy speed v_g = c √(1 − (f_c/f)²) < c (their product always locks v_p · v_g = c²!). Closing both ends of a waveguide of length d = l · λ_g/2 creates a 3D metallic Cavity Resonator whose tiny wall currents achieve unloaded Q factors of 5,000–30,000—dwarfing planar microstrip LC resonators (Q ~ 50–150).",
      },
    ],
    diagram: {
      kind: "em-wave",
      caption: "Figure 9.1 — Rectangular waveguide TE₁₀ sinusoidal cross-field profile across broad wall 'a' and oblique zigzag bouncing phase/group geometry.",
    },
    equations: [
      {
        label: "Rectangular Waveguide Cutoff & Guided Wavelength",
        latex: "f_{c,mn} = \\frac{c}{2\\sqrt{\\varepsilon_r}}\\sqrt{\\left(\\frac{m}{a}\\right)^2 + \\left(\\frac{n}{b}\\right)^2}, \\qquad \\lambda_g = \\frac{\\lambda_0}{\\sqrt{1 - (f_c/f)^2}}",
        variables: [
          { symbol: "a, b", meaning: "Waveguide broad and narrow internal dimensions (a > b)", unit: "m" },
          { symbol: "m, n", meaning: "Transverse half-wave mode integers", unit: "integers" },
          { symbol: "f_{c,mn}", meaning: "Minimum propagating cutoff frequency", unit: "Hz" },
          { symbol: "\\lambda_g", meaning: "Axial guided wavelength inside pipe", unit: "m" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate dominant TE₁₀ cutoff (m = 1, n = 0, ε_r = 1): f_c,10 = c / (2 a).",
      "Check second-mode TE₂₀ (2 · f_c,10) and TE₀₁ (c / (2b)) cutoffs to verify clean octave single-mode window.",
      "Compute free-space λ_0 = c/f at 10.0 GHz and divide by √(1 − (f_c,10/f)²) for λ_g.",
    ],
    workedExample: {
      title: "X-Band WR-90 Waveguide Mode Cutoffs & Guided Wavelength",
      given: "Air-filled WR-90 rectangular waveguide with internal dimensions a = 22.86 mm (0.02286 m) and b = 10.16 mm (0.01016 m), driven at f = 10.0 GHz (c = 3.00 × 10⁸ m/s).",
      required: "Dominant TE₁₀ cutoff f_c,10, next higher mode cutoff f_c,20, and guided wavelength λ_g at 10.0 GHz.",
      formulaLatex: "f_{c,10} = \\frac{3.00\\times 10^8}{2 \\times 0.02286}, \\qquad \\lambda_g = \\frac{30.0\\,\\text{mm}}{\\sqrt{1 - (f_{c,10}/10.0)^2}}",
      substitution: "f_c,10 = 3.00×10⁸ / 0.04572;  f_c,20 = 2 × f_c,10;  f_c,01 = 3.00×10⁸ / (2×0.01016) = 14.76 GHz",
      calculation: "f_c,10 = 6.562 GHz;  f_c,20 = 13.12 GHz;  (6.562/10.0)² = 0.4306 → √(1 − 0.4306) = 0.7546 → λ_g = 30.0 / 0.7546 = 39.76 mm",
      finalAnswer: "TE₁₀ Cutoff = 6.56 GHz,  Next Mode TE₂₀ = 13.12 GHz,  λ_g = 39.76 mm",
      interpretation:
        "Operating X-band signals (8.2–12.4 GHz) comfortably between 6.56 GHz and 13.12 GHz ensures pure single-mode TE₁₀ propagation while stretching guided wavelength ~33% longer than free space.",
    },
    applications: [
      "Waveguide Attenuators below cutoff ('piston attenuators') exploit precise exponential evanescent attenuation when f < f_c across calibrated sliding lengths.",
      "Dielectric Puck Resonators (DROs) shrink cavity resonators via √ε_r ~ 6 high-permittivity ceramics while holding Q > 10,000 for stable satellite local oscillators.",
    ],
    commonMistakes: [
      "Assuming TE₁₀ wave speed inside an air-filled pipe matches c (false—group energy speed slows below c and phase speed exceeds c, stretching λ_g > λ_0!).",
      "Thinking TM₁₀ or TM₀₁ modes exist in rectangular waveguides (boundary conditions kill E_z identically unless BOTH m ≥ 1 and n ≥ 1, making TM₁₁ the lowest TM mode!).",
    ],
    summary: [
      "Hollow waveguides eliminate central conductor loss and carry pure single-mode TE₁₀ waves above f_c = c / (2 a).",
      "Guided wavelength stretches past free-space λ_0 due to waveguide dispersion, while metallic cavities achieve extreme Q > 10,000.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch9-q1",
        type: "numerical",
        prompt: "What is the dominant TE₁₀ cutoff frequency of an air-filled rectangular waveguide with broad wall a = 15.0 mm (b = 7.5 mm)?",
        options: ["10.0 GHz", "20.0 GHz", "5.0 GHz"],
        correctIndex: 0,
        explanation: "f_c,10 = c / (2 a) = 3.0 × 10⁸ / (2 × 0.015) = 1.0 × 10¹⁰ Hz = 10.0 GHz.",
        wrongReason: "Cutoff requires broad width a = λ_c / 2.",
        chapterRef: "ch-09-waveguides-and-microwave-resonator",
      },
      {
        id: "rf-ch9-q2",
        type: "conceptual",
        prompt: "Why CANNOT a hollow single-conductor rectangular waveguide support a pure TEM mode?",
        options: [
          "Closed magnetic H-field loops require enclosed longitudinal current; without a center conductor, axial electric or magnetic field must exist (TE or TM)",
          "Because copper walls are too thick",
          "Because air has ε_r = 1",
        ],
        correctIndex: 0,
        explanation: "Maxwell's equations forbid a static-like Laplace potential across a single-conductor boundary enclosing an empty core.",
        wrongReason: "Two separate conductors (coax, microstrip, twin-lead) are required for TEM.",
        chapterRef: "ch-09-waveguides-and-microwave-resonator",
      },
      {
        id: "rf-ch9-q3",
        type: "mcq",
        prompt: "Inside an air-filled rectangular waveguide operating above cutoff, how do phase velocity v_p and signal group velocity v_g compare to vacuum light speed c?",
        options: [
          "v_p > c and v_g < c, satisfying v_p · v_g = c²",
          "Both v_p and v_g exceed c",
          "Both equal c exactly",
        ],
        correctIndex: 0,
        explanation: "Wavefronts bounce obliquely off side walls; axial intersection speed v_p exceeds c while energy moves slower at v_g = c √(1 − (f_c/f)²).",
        wrongReason: "Information and energy never violate Einstein's limit c.",
        chapterRef: "ch-09-waveguides-and-microwave-resonator",
      },
      {
        id: "rf-ch9-q4",
        type: "conceptual",
        prompt: "Why is standard waveguide height b typically built at half the broad width (b ≈ a/2)?",
        options: [
          "Sets TE₀₁ cutoff equal to TE₂₀ cutoff (2 f_c,10), maximizing the clean single-mode TE₁₀ operating octave",
          "To force TM₀₀ mode propagation",
          "To reduce cutoff to 0 Hz",
        ],
        correctIndex: 0,
        explanation: "If b > a/2, TE₀₁ intrudes below TE₂₀ and narrows single-mode bandwidth; if b ≪ a/2, breakdown voltage and conductor loss worsen.",
        wrongReason: "a = 2b balances single-mode octave width and high power handling.",
        chapterRef: "ch-09-waveguides-and-microwave-resonator",
      },
      {
        id: "rf-ch9-q5",
        type: "application",
        prompt: "Why does a honeycomb array of tiny metallic tubes on a microwave oven door block 2.45 GHz (λ_0 = 12.2 cm) energy while letting visible light pass through?",
        options: [
          "Each small hole acts as a tiny waveguide far below its ~30+ GHz cutoff frequency, attenuating 2.45 GHz evanescently!",
          "Metal reflects visible light but absorbs 2.45 GHz cleanly",
          "Honeycomb steel turns into dielectric above 1 GHz",
        ],
        correctIndex: 0,
        explanation: "Operating well below cutoff (f ≪ f_c) suppresses wave propagation exponentially across just millimeters of hole depth.",
        wrongReason: "Waveguides below cutoff act as rugged RF shields and air vents simultaneously.",
        chapterRef: "ch-09-waveguides-and-microwave-resonator",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Collin, R. E. Foundations for Microwave Engineering.",
    ],
    furtherExploration: "Proceed to Chapter 10 to bridge microwave hardware into real-world VNA calibration and low-noise receiver front-end measurements.",
  },
  {
    id: "ch-10-rf-measurement-and-practical-appli",
    number: 10,
    title: "RF Measurement and Practical Applications",
    readingMinutes: 16,
    badgeTitle: "RF TEST & FRONT-END ARCHITECT",
    introduction: {
      overview:
        "Accurate high-frequency verification demands removing fixture/cable parasitics via VNA calibration, checking receiver Noise Figure using Friis's cascade equation, and guarding nonlinear RF front-ends against intermodulation distortion (IIP3).",
      whyItMatters:
        "Even a single miscalibrated coax connector or noisy front-end switch ahead of a Low-Noise Amplifier adds directly decibel-for-decibel to total receiver Noise Figure, shrinking wireless cell coverage drastically.",
      realWorldConnection:
        "Every cellular smartphone RF front-end module places ultra-low-loss switches and a +18 dB sub-1.5 dB NF Low-Noise Amplifier directly behind the antenna port before lossy filters and mixers.",
      prerequisites: "Chapter 8 S-parameters and Course 05 Chapter 10 thermal noise SNR.",
    },
    prerequisiteBridge:
      "Concludes Course 09 by tying Chapter 8 VNA S-parameter testing together with Course 05 Chapter 10 thermal noise via Friis Noise Figure cascades and third-order linearity (IIP3)—preparing seamlessly for LAB-10 Antennas.",
    equationIds: ["RF-FRIIS-001"],
    labPredictionPrompt:
      "Calculate overall system Noise Figure when a 20 dB gain, 1.5 dB NF Low-Noise Amplifier feeds a lossy RF mixer with 8.0 dB Noise Figure.",
    learningObjectives: [
      "Explain 1-Port (OSL: Open, Short, Load) and full 2-Port SOLT VNA calibration shifting the measurement reference plane accurately to the DUT.",
      "Convert Noise Factor F (linear) ↔ Noise Figure NF (10 log10 F dB) and apply Friis's Cascade Formula F_total = F_1 + (F_2 − 1)/G_1 + ...",
      "Quantify how passive pre-LNA cable/filter insertion loss IL adds 1:1 directly to system Noise Figure (NF_passive = IL_dB).",
      "Diagnose amplifier nonlinear compression (P1dB) and Third-Order Intermodulation Intercept Point (IIP3) spurs (2f_1 − f_2).",
    ],
    foundationalConcepts: [
      "VNA De-Embedding & SOLT Calibration: measuring known Open, Short, 50 Ω Load, and Thru standards extracts and mathematically subtracts fixture cable losses and phase shifts right at the DUT pins.",
      "Friis Noise Cascade Dominance: Stage-1 gain G_1 divides down all downstream noise factors (F_2 − 1)/G_1, locking receiver sensitivity squarely onto Stage 1 + pre-LNA losses.",
      "Third-Order Intermodulation (IM3 = 2f_1 − f_2): even-order spurs sit far off-band, yet cubic nonlinearity creates third-order products right NEXT to desired weak RF channels.",
    ],
    detailedTheory: [
      {
        heading: "VNA Calibration and Reference Planes",
        body: "Connecting a Vector Network Analyzer to an SMD chip through 1-meter cables and SMA launch boards contaminates raw measurements with cable delay (thousands of degrees of phase!), loss, and port mismatch. Executing SOLT (Short-Open-Load-Thru) or TRL calibration solves 12 systematic error-box terms so displayed S11 and S21 reflect strictly the true Device Under Test right at the calibrated connector/probe plane.",
        assumptions: "Matched 50 Ω linear cascade operated at physical temperature T_0 = 290 K.",
      },
      {
        heading: "Friis Noise Figure and Nonlinear Dynamic Range",
        body: "Noise Factor F = SNR_in / SNR_out ≥ 1 measures how much a block degrades thermal SNR; in decibels, NF = 10 log10(F). Remember: ALWAYS convert dB gains and Noise Figures back to LINEAR ratios before entering Friis's formula F_tot = F_1 + (F_2 − 1)/G_1 + (F_3 − 1)/(G_1 G_2)! Crucially, any passive attenuator/cable/switch of loss L ≥ 1 ahead of the LNA has F_pass = L and gain 1/L—adding +L_dB straight onto total NF! Together, Noise Floor (−174 dBm/Hz + 10logB + NF) and IIP3 Spurious-Free Dynamic Range bound real RF receivers.",
      },
    ],
    diagram: {
      kind: "rf-smith",
      caption: "Figure 10.1 — Cascaded RF receiver chain (LNA → Mixer → IF) showing Friis noise dominance and IM3 adjacent-channel spurs.",
    },
    equations: [
      {
        label: "Friis Cascaded Noise Factor & Passive Loss Equivalence",
        latex: "F_{\\text{total}} = F_1 + \\frac{F_2 - 1}{G_1} + \\frac{F_3 - 1}{G_1 G_2}, \\qquad \\text{NF}_{\\text{dB}} = 10\\log_{10}(F_{\\text{total}}), \\qquad F_{\\text{passive}} = L_{\\text{lin}}",
        variables: [
          { symbol: "F_k", meaning: "Linear Noise Factor of stage k (10^(NF_k/10))", unit: "linear ratio" },
          { symbol: "G_k", meaning: "Linear available power gain of stage k (10^(Gain_k/10))", unit: "linear ratio" },
          { symbol: "\\text{NF}_{\\text{dB}}", meaning: "Cascaded system Noise Figure", unit: "dB" },
        ],
      },
    ],
    derivationSteps: [
      "Convert Stage-1 LNA metrics cleanly from dB to linear: G_1 = 10^(20/10) = 100.0; F_1 = 10^(1.5/10) = 1.4125.",
      "Convert Stage-2 Mixer Noise Figure 8.0 dB to linear: F_2 = 10^(8.0/10) = 6.3096.",
      "Substitute into Friis equation F_total = F_1 + (F_2 − 1)/G_1 and convert back to 10 log10(F_total).",
    ],
    workedExample: {
      title: "Cascaded LNA + Mixer Receiver Noise Figure (Friis Analysis)",
      given: "An RF receiver places an LNA (Gain G_1 = +20.0 dB, NF_1 = 1.50 dB) directly ahead of a passive diode mixer (Loss = 6.0 dB, NF_2 = 8.00 dB).",
      required: "Total cascaded receiver Noise Factor F_total and Noise Figure NF_total (dB), plus new NF if a 3.0 dB cable sits BEFORE the LNA.",
      formulaLatex: "F_{\\text{total}} = 1.4125 + \\frac{6.3096 - 1}{100.0}",
      substitution: "G_1 = 100;  F_1 = 1.4125;  F_2 = 6.3096;  (F_2 − 1)/G_1 = 5.3096 / 100 = 0.0531",
      calculation: "F_total = 1.4125 + 0.0531 = 1.4656 → NF_total = 10 log10(1.4656) = 1.66 dB;  With 3.0 dB pre-LNA cable: NF_new = 3.00 + 1.66 = 4.66 dB",
      finalAnswer: "NF_total = 1.66 dB (vs. 4.66 dB if 3 dB cable precedes LNA)",
      interpretation:
        "The +20 dB LNA completely shields the system from the 8 dB mixer (adding just +0.16 dB!), whereas placing even a simple 3 dB coax loss before the LNA ruins sensitivity directly by +3.0 dB.",
    },
    applications: [
      "Tower-Mounted Amplifiers (TMAs) bolt LNAs right onto cellular mast antennas specifically to keep coax tower feedline losses AFTER G_1 instead of before it.",
      "Two-tone tests inject f_1 + f_2 cleanly into PAs to verify 3:1 slope intercept IIP3 meets adjacent-channel spectral emission masks.",
    ],
    commonMistakes: [
      "Plugging decibel values directly into Friis's formula without converting dB → linear power ratios first!",
      "Forgetting that a 2 dB attenuator or filter placed BEFORE Stage 1 adds +2.0 dB straight onto system Noise Figure.",
    ],
    summary: [
      "SOLT/TRL VNA calibration strips out test-fixture cables to expose true DUT S-parameters.",
      "Friis's formula explains why receiver front-ends put low-loss routing and high-gain LNAs strictly before mixers and downconverters.",
    ],
    knowledgeCheck: [
      {
        id: "rf-ch10-q1",
        type: "numerical",
        prompt: "If a receiver front-end has NF = 2.0 dB and you insert a 4.0 dB coaxial feed cable BEFORE the LNA input, what is the new total system Noise Figure?",
        options: ["6.0 dB", "4.0 dB", "2.0 dB"],
        correctIndex: 0,
        explanation: "A passive loss L_dB at T_0 preceding the chain simply adds L_dB directly: 4.0 + 2.0 = 6.0 dB (check via Friis: F_tot = L + (F_rx − 1)/(1/L) = L · F_rx!).",
        wrongReason: "Prove cleanly with Friis: dividing (F_rx − 1) by gain 1/L multiplies it by L!",
        chapterRef: "ch-10-rf-measurement-and-practical-appli",
      },
      {
        id: "rf-ch10-q2",
        type: "conceptual",
        prompt: "Why does VNA calibration measure three distinct known 1-port standards (Short, Open, and 50 Ω Load)?",
        options: [
          "Solving three linear systematic error terms (Directivity, Source Match, Reflection Tracking) requires three independent calibration equations per port",
          "To warm up the coaxial cables",
          "Because loads break after one sweep",
        ],
        correctIndex: 0,
        explanation: "Three independent known reflections (Γ = −1, +1, 0) uniquely solve the bilinear error-box model.",
        wrongReason: "1-port error correction relies on a 3-term Mobius transform solved via SOL.",
        chapterRef: "ch-10-rf-measurement-and-practical-appli",
      },
      {
        id: "rf-ch10-q3",
        type: "numerical",
        prompt: "Two strong nearby blockers at 900 MHz and 902 MHz hit a nonlinear LNA. At what two frequencies do the dangerous adjacent 3rd-order Intermodulation (IM3) spurs land?",
        options: ["898 MHz and 904 MHz", "1800 MHz and 1804 MHz", "2 MHz and 1802 MHz"],
        correctIndex: 0,
        explanation: "IM3 products sit at 2f_1 − f_2 = 1800 − 902 = 898 MHz and 2f_2 − f_1 = 1804 − 900 = 904 MHz.",
        wrongReason: "Notice IM3 falls right next to the original tones inside the RF passband, unlike 2nd harmonics.",
        chapterRef: "ch-10-rf-measurement-and-practical-appli",
      },
      {
        id: "rf-ch10-q4",
        type: "mcq",
        prompt: "What does the '1 dB Compression Point' (P1dB) of an RF power amplifier indicate?",
        options: [
          "The signal power level where real amplifier gain drops 1 dB below its small-signal linear gain due to saturation",
          "Noise Figure reaching 1 dB",
          "Return Loss dropping to 1 dB",
        ],
        correctIndex: 0,
        explanation: "P1dB marks the onset of gain compression where output amplitude stops tracking input linearly.",
        wrongReason: "Keep linear transmitters backed off 6–10 dB below P1dB (or IIP3) to avoid spectral regrowth.",
        chapterRef: "ch-10-rf-measurement-and-practical-appli",
      },
      {
        id: "rf-ch10-q5",
        type: "application",
        prompt: "Given Stage 1 has Gain = 10 dB (G_1 = 10) and NF = 3.0 dB (F_1 = 2.0), and Stage 2 has F_2 = 11.0, what is cascaded Noise Factor F_total?",
        options: ["3.0 (NF = 4.77 dB)", "13.0", "2.0"],
        correctIndex: 0,
        explanation: "F_total = 2.0 + (11.0 − 1) / 10 = 2.0 + 1.0 = 3.0 → 10 log10(3.0) = 4.77 dB.",
        wrongReason: "Remember to subtract 1 from F_2 before dividing by linear gain G_1.",
        chapterRef: "ch-10-rf-measurement-and-practical-appli",
      },
    ],
    references: [
      "Pozar, D. M. Microwave Engineering.",
      "Razavi, B. RF Microelectronics.",
    ],
    furtherExploration:
      "Continue to LAB-09 RF & Microwave Engineering to explore interactive Smith Charts, S-parameters, and quarter-wave lines, or advance to Course 10 (Antenna Engineering).",
  },
];
