import { ChapterContent } from "@/types/learning";

export const CONTROL_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-stability-and-routh-hurwitz-crit",
    number: 6,
    title: "Stability and Routh-Hurwitz Criterion",
    readingMinutes: 16,
    badgeTitle: "HURWITZ STABILITY ANALYST",
    introduction: {
      overview:
        "Closed-loop stability requires every pole of T(s) to lie strictly in the left half-plane (Re(s) < 0). The Routh-Hurwitz criterion counts right-half-plane poles algebraically from characteristic polynomial coefficients without factoring high-degree polynomials.",
      whyItMatters:
        "Keeping controller gains symbolic inside a Routh table yields exact analytical stability boundaries before hardware testing.",
      realWorldConnection:
        "Safety-critical servo loops and harmonic oscillator designs use Routh's zero-row auxiliary polynomial to pinpoint exact gain limits and oscillation frequencies.",
      prerequisites: "Course 14 Chapter 5 time-domain stability.",
    },
    prerequisiteBridge:
      "Formalizes BIBO stability and builds Routh tables—including zero-pivot and zero-row oscillation-boundary cases.",
    equationIds: ["CTRL-RH-001"],
    labPredictionPrompt:
      "Find the stabilizing gain range K > 0 and marginal oscillation frequency ω_osc for L(s) = K / [s(s+2)(s+5)].",
    references: ["Ogata, K., Modern Control Engineering, Prentice Hall."],
    learningObjectives: [
      "Relate BIBO stability to open-left-half-plane pole locations.",
      "Apply the necessary coefficient-sign check for Hurwitz stability.",
      "Construct Routh arrays and count RHP poles from first-column sign changes.",
      "Resolve zero-pivot (ε) and all-zero-row (auxiliary polynomial A(s)) special cases.",
    ],
    foundationalConcepts: [
      "BIBO stability: every closed-loop pole must satisfy Re(p_i) < 0.",
      "Necessary condition: all powers from s^n to s^0 must be nonzero and share the same sign.",
      "Routh theorem: first-column sign changes equal the exact RHP pole count; an all-zero row reveals symmetric ±jω_osc roots.",
    ],
    detailedTheory: [
      {
        heading: "BIBO Stability and Routh Array Construction",
        body: "Arrange D(s) = a_n s^n + … + a_0 into rows s^n and s^(n−1), then compute subsequent rows via b_1 = (a_{n−1}a_{n−2} − a_n a_{n−3})/a_{n−1}. Any sign change in column 1 signals an unstable RHP pole.",
        assumptions: "Rational characteristic polynomial D(s) = 0 with a_n > 0.",
      },
      {
        heading: "Zero Pivot and All-Zero Row Special Cases",
        body: "A lone zero in column 1 is replaced by ε → 0^+. An entire row of zeros indicates symmetric roots (such as ±jω_osc); differentiating the auxiliary polynomial A(s) from the row above replaces the zero row, and A(s) = 0 gives the exact oscillation frequency.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 6.1 — Routh array sign-change inspection and jω-axis crossing at marginal gain K_max.",
    },
    equations: [
      {
        label: "Routh Table Determinant Entry",
        latex: "b_1 = \\frac{a_{n-1}a_{n-2} - a_n a_{n-3}}{a_{n-1}}, \\qquad A(s) = 0 \\implies \\omega_{\\text{osc}}",
        variables: [
          { symbol: "a_k", meaning: "Characteristic polynomial coefficients", unit: "polynomial units" },
          { symbol: "b_1", meaning: "First entry of row s^(n−2)", unit: "polynomial units" },
          { symbol: "A(s)", meaning: "Auxiliary even polynomial above zero row", unit: "polynomial" },
        ],
      },
    ],
    derivationSteps: [
      "Form D(s) = s³ + 7s² + 10s + K = 0.",
      "Compute Routh column 1 entries: 1, 7, (70 − K)/7, K.",
      "Enforce positivity for stability and solve A(s) = 7s² + 70 = 0 at K = 70.",
    ],
    workedExample: {
      title: "Stabilizing Gain Range K via Routh-Hurwitz",
      given: "Unity-feedback loop L(s) = K / [s(s+2)(s+5)] = K / (s³ + 7s² + 10s), K > 0.",
      required: "Stable range of K and oscillation frequency at the stability boundary.",
      formulaLatex: "D(s) = s^3 + 7s^2 + 10s + K = 0",
      substitution: "Row s³: [1, 10]; Row s²: [7, K]; Row s¹: [(70−K)/7]; Row s⁰: [K]",
      calculation: "(70−K)/7 > 0 and K > 0 ⇒ 0 < K < 70; at K = 70, A(s) = 7s² + 70 = 0 ⇒ s = ±j√10",
      finalAnswer: "0 < K < 70; marginal ω_osc = √10 ≈ 3.162 rad/s",
      interpretation: "Excess proportional gain pushes complex poles across the jω axis at ω = 3.162 rad/s.",
    },
    applications: [
      "Analytical gain bounds for safety-critical servo loops.",
      "2D stability regions in (K_p, K_i) space during PI/PID tuning.",
    ],
    commonMistakes: [
      "Reversing the determinant numerator order in Routh's formula.",
      "Building a Routh table when a missing or negative coefficient already proves instability.",
    ],
    summary: [
      "Routh-Hurwitz counts RHP poles from column-1 sign changes without polynomial factoring.",
      "All-zero rows yield the auxiliary polynomial A(s) = 0 for exact jω-axis crossing frequencies.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-06-1",
        type: "conceptual",
        prompt: "By inspection alone, why is D(s) = s⁴ + 3s³ + 2s + 5 = 0 guaranteed to be unstable?",
        options: [
          "The s² coefficient is zero (missing term)",
          "The constant term is odd",
          "The degree is even",
          "The leading coefficient is 1",
        ],
        correctIndex: 0,
        explanation: "All powers s^n down to s^0 must be present with identical sign for Hurwitz stability.",
        wrongReason: "Even degree and odd constants are completely valid in stable polynomials.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-14-06-2",
        type: "numerical",
        prompt: "For D(s) = s³ + 4s² + 5s + K = 0, what is the maximum positive value of K before instability occurs?",
        options: ["20", "9", "5", "4"],
        correctIndex: 0,
        explanation: "Row s¹ is (4×5 − K)/4 > 0 ⇒ K < 20.",
        wrongReason: "Adding 4+5 instead of multiplying 4×5 gives 9.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-14-06-3",
        type: "conceptual",
        prompt: "When an entire row in a Routh table becomes zero, what does the auxiliary polynomial A(s) from the preceding row reveal?",
        options: [
          "Symmetric roots (such as ±jω_osc on the imaginary axis)",
          "The steady-state error constant K_v",
          "The number of zeros of the plant",
          "The DC gain of the controller",
        ],
        correctIndex: 0,
        explanation: "A(s) is an even polynomial whose roots lie symmetrically about the origin, including ±jω_osc.",
        wrongReason: "A(s) does not compute K_v or open-loop zeros.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-14-06-4",
        type: "numerical",
        prompt: "If the first column of a completed 4th-order Routh table has signs (+, +, −, +, +), how many closed-loop poles lie in the RHP?",
        options: ["2", "1", "3", "0"],
        correctIndex: 0,
        explanation: "Two sign changes (+ to −, and − back to +) indicate 2 RHP poles.",
        wrongReason: "Each transition counts as one sign change.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-14-06-5",
        type: "application",
        prompt: "Why is Routh-Hurwitz useful when tuning symbolic (K_p, K_i) PI gains?",
        options: [
          "It defines the exact 2D stability boundary in the (K_p, K_i) parameter plane",
          "It computes Bode phase margin directly",
          "It removes actuator saturation",
          "It converts continuous plants to discrete time",
        ],
        correctIndex: 0,
        explanation: "First-column positivity inequalities carve out the exact stabilizing gain region.",
        wrongReason: "Routh-Hurwitz does not compute phase margin or remove nonlinear saturation.",
        chapterRef: "Ch.6 Sec.6.1",
      },
    ],
    furtherExploration: "Continue to Chapter 7 to trace complete pole trajectories vs. gain K via Root Locus.",
  },
  {
    id: "ch-07-root-locus",
    number: 7,
    title: "Root Locus",
    readingMinutes: 18,
    badgeTitle: "ROOT LOCUS DESIGNER",
    introduction: {
      overview:
        "Walter Evans's Root Locus method plots the exact trajectory of all closed-loop poles in the s-plane as loop gain K sweeps from 0 to ∞.",
      whyItMatters:
        "Visualizing pole migration lets designers see immediately whether simple proportional gain suffices or whether a lead/lag compensator must bend branches into the target damping region.",
      realWorldConnection:
        "Servo lead compensators and lightly damped flexible-structure stabilization rely on Root Locus angle shaping.",
      prerequisites: "Course 14 Chapter 6 Routh-Hurwitz stability.",
    },
    prerequisiteBridge:
      "Derives the Root Locus angle and magnitude conditions from 1 + K·L_0(s) = 0 and applies asymptote, real-axis, and breakaway rules.",
    equationIds: ["CTRL-RL-001", "CTRL-RL-002"],
    labPredictionPrompt:
      "Compute the asymptote centroid σ_a, angles θ_a, and breakaway point for L_0(s) = 1 / [s(s+2)(s+4)].",
    references: ["Franklin, G. F., Powell, J. D., & Emami-Naeini, A., Feedback Control of Dynamic Systems, Pearson."],
    learningObjectives: [
      "Derive the angle condition ∠L_0(s) = ±180°(2k+1) and magnitude condition K = 1/|L_0(s)|.",
      "Compute real-axis segments, asymptote centroid σ_a, and asymptote angles θ_a.",
      "Locate real-axis breakaway/break-in points via dK/ds = 0.",
      "Explain how lead zeros pull branches leftward while extra poles push branches toward the RHP.",
    ],
    foundationalConcepts: [
      "Angle condition: Σ∠(s − z_j) − Σ∠(s − p_i) = ±180°(2k + 1) defines the geometric locus.",
      "Asymptotes: n − m excess branches approach straight lines at θ_a = 180°(2k+1)/(n−m) from centroid σ_a.",
      "Real-axis rule: segments with an odd total count of poles + zeros to their right belong to the locus.",
    ],
    detailedTheory: [
      {
        heading: "Angle & Magnitude Conditions and Construction Rules",
        body: "From L_0(s) = −1/K (K ≥ 0), any locus point has ∠L_0(s) = ±180°(2k+1) and gain K = 1/|L_0(s)|. Branches start at the n open-loop poles and end at m finite zeros or along n − m asymptotes radiating from σ_a = (Σp_i − Σz_j)/(n − m). Breakaway points satisfy dK/ds = 0.",
        assumptions: "Negative feedback with positive gain K ≥ 0.",
      },
      {
        heading: "Lead and Lag Shaping on the Root Locus",
        body: "Adding a lead zero-pole pair (z_c < p_c) shifts σ_a leftward and adds positive phase, bending branches toward higher ζ and ω_n. A lag pair near the origin boosts K_v with minimal shift to dominant poles.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 7.1 — Root locus branches from poles (×) toward ±60° and 180° asymptotes with breakaway point.",
    },
    equations: [
      {
        label: "Root Locus Angle/Magnitude & Asymptote Centroid",
        latex: "\\angle L_0(s) = \\pm 180^\\circ(2k+1), \\quad K = \\frac{1}{|L_0(s)|}, \\quad \\sigma_a = \\frac{\\sum p_i - \\sum z_j}{n - m}",
        variables: [
          { symbol: "L_0(s)", meaning: "Gain-normalized open-loop transfer function", unit: "dimensionless" },
          { symbol: "σ_a", meaning: "Real-axis asymptote centroid", unit: "s⁻¹" },
          { symbol: "n − m", meaning: "Pole-zero excess", unit: "count" },
        ],
      },
    ],
    derivationSteps: [
      "Identify real-axis segments (−2, 0) and (−∞, −4).",
      "Compute σ_a = (0 − 2 − 4)/3 = −2.0 s⁻¹ and θ_a = ±60°, 180°.",
      "Differentiate K(s) = −(s³ + 6s² + 8s) and solve dK/ds = 0 inside (−2, 0).",
    ],
    workedExample: {
      title: "Root Locus Asymptotes and Breakaway Point",
      given: "L_0(s) = 1 / [s(s + 2)(s + 4)], n = 3, m = 0.",
      required: "Asymptote centroid σ_a, angles θ_a, and real-axis breakaway point.",
      formulaLatex: "\\sigma_a = \\frac{\\sum p_i - \\sum z_j}{n - m}, \\qquad \\frac{dK}{ds} = 0",
      substitution: "σ_a = (−6 − 0)/3 = −2.0 s⁻¹; dK/ds = −(3s² + 12s + 8) = 0",
      calculation: "s = −2 ± √48/6 = −0.845 s⁻¹ (on locus in (−2,0)); K = 3.08",
      finalAnswer: "σ_a = −2.0 s⁻¹, θ_a = ±60°, 180°, breakaway at s = −0.845 s⁻¹ (K = 3.08)",
      interpretation: "Above K = 3.08, two real poles coalesce and split into complex-conjugate branches heading along ±60° toward instability.",
    },
    applications: [
      "Lead-compensator pole-zero placement in servo drives.",
      "Predicting destabilization of lightly damped structural modes.",
    ],
    commonMistakes: [
      "Accepting a root of dK/ds = 0 that lies outside valid real-axis locus segments.",
      "Forgetting that complex-conjugate imaginary parts cancel in Σp_i.",
    ],
    summary: [
      "Root Locus maps all closed-loop poles vs. K via the angle and magnitude conditions.",
      "Asymptotes and breakaway points reveal high-gain stability limits and guide lead/lag compensation.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-07-1",
        type: "numerical",
        prompt: "An open-loop plant has poles at 0, −3, −6 and a zero at −1. What is the asymptote centroid σ_a?",
        options: ["−4.0", "−3.0", "−2.5", "−2.0"],
        correctIndex: 0,
        explanation: "σ_a = [(0 − 3 − 6) − (−1)] / (3 − 1) = −8/2 = −4.0.",
        wrongReason: "Adding −1 instead of subtracting (−1) gives −5.0.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-14-07-2",
        type: "conceptual",
        prompt: "As gain K → ∞, where do the m branches corresponding to finite open-loop zeros terminate?",
        options: [
          "At the finite open-loop zeros",
          "At the origin",
          "Along the imaginary axis",
          "At the breakaway points",
        ],
        correctIndex: 0,
        explanation: "From 1 + K·N(s)/D(s) = 0, as K → ∞, N(s) → 0, pulling m poles onto the m finite zeros.",
        wrongReason: "Only excess n − m branches head to infinity along asymptotes.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-14-07-3",
        type: "numerical",
        prompt: "For a system with n − m = 2 excess poles, what are the root locus asymptote angles?",
        options: ["+90° and −90°", "+60° and −60°", "0° and 180°", "+45° and −45°"],
        correctIndex: 0,
        explanation: "θ_a = 180°(2k + 1)/2 = ±90°.",
        wrongReason: "±60° corresponds to n − m = 3.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-14-07-4",
        type: "numerical",
        prompt: "Using the magnitude condition for L_0(s) = 1/[s(s+4)], what gain K places a closed-loop pole at s = −2 + j2?",
        options: ["8", "4", "2", "16"],
        correctIndex: 0,
        explanation: "|−2+j2| = √8 and |2+j2| = √8 ⇒ K = √8 × √8 = 8.",
        wrongReason: "Forgetting one pole vector distance gives √8.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-14-07-5",
        type: "application",
        prompt: "Why does adding an open-loop pole without a zero generally degrade relative stability on the root locus?",
        options: [
          "It shifts σ_a rightward and bends asymptotes closer to the right half-plane",
          "It increases the DC gain to infinity",
          "It removes all breakaway points",
          "It forces all poles onto the negative real axis",
        ],
        correctIndex: 0,
        explanation: "Extra poles contribute negative phase, bending branches toward the RHP.",
        wrongReason: "Extra poles reduce phase margin rather than forcing real poles.",
        chapterRef: "Ch.7 Sec.7.2",
      },
    ],
    furtherExploration: "Continue to Chapter 8 to analyze non-rational time delays and measured frequency responses via Bode plots.",
  },
  {
    id: "ch-08-frequency-response-and-bode-plot",
    number: 8,
    title: "Frequency Response and Bode Plots",
    readingMinutes: 17,
    badgeTitle: "BODE LOOP SHAPER",
    introduction: {
      overview:
        "Bode magnitude (dB) and phase (deg) plots characterize open-loop frequency response L(jω) across decades, handling both measured hardware sweeps and transcendental pure time delays e^(−sT_d) exactly.",
      whyItMatters:
        "Pure time delays from digital ADC/PWM pipelines or chemical transport lines cannot be handled by Routh-Hurwitz, yet their linear phase lag −ωT_d appears directly on a Bode phase curve.",
      realWorldConnection:
        "Power-supply network analyzers measure open-loop Bode crossovers directly on switching converters to verify stability.",
      prerequisites: "Course 05 Bode plots and Course 14 Chapter 7.",
    },
    prerequisiteBridge:
      "Extends Course 05 passive Bode asymptotes to open-loop control factors (integrators, ω_gc, ω_pc) and pure transport delay.",
    equationIds: ["CTRL-BODE-001", "CTRL-BODE-002"],
    labPredictionPrompt:
      "Find gain crossover ω_gc and maximum tolerable delay T_d,max for L(s) = 10·e^(−sT_d) / [s(s+2)].",
    references: ["Ogata, K., Modern Control Engineering, Prentice Hall."],
    learningObjectives: [
      "Sketch asymptotic Bode magnitude and phase plots for integrators and first/second-order factors.",
      "Identify gain crossover ω_gc (|L| = 0 dB) and phase crossover ω_pc (∠L = −180°).",
      "Compute exact phase lag −ωT_d from pure time delay e^(−sT_d).",
      "Relate resonant peak M_r = 1/[2ζ√(1−ζ²)] to damping ratio ζ.",
    ],
    foundationalConcepts: [
      "Integrator 1/s: −20 dB/dec slope and −90° phase everywhere; crosses 0 dB at ω = K_v.",
      "Gain crossover ω_gc: |L(jω_gc)| = 1 (0 dB); phase crossover ω_pc: ∠L(jω_pc) = −180°.",
      "Pure delay e^(−jωT_d): 0 dB magnitude everywhere, phase lag −ωT_d rad = −(180°/π)ωT_d.",
    ],
    detailedTheory: [
      {
        heading: "Standard Bode Factors and Crossover Frequencies",
        body: "Rewriting L(jω) in time-constant form makes 0 dB low-frequency asymptotes trivial. Simple poles bend downward at −20 dB/dec above ω_c (−3.01 dB actual at ω_c) and transition −90° across 0.1ω_c to 10ω_c.",
        assumptions: "Minimum-phase rational factors plus optional pure delay.",
      },
      {
        heading: "Time Delay Phase Erosion",
        body: "Because Δφ = −ωT_d grows linearly with frequency, transport or sampling delay consumes phase budget rapidly at high ω_gc, imposing an upper ceiling on closed-loop bandwidth.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 8.1 — Open-loop Bode magnitude and phase plots illustrating ω_gc, ω_pc, and delay-induced phase roll-off.",
    },
    equations: [
      {
        label: "Pure Time-Delay Response & Second-Order Resonant Peak",
        latex: "G_d(j\\omega) = e^{-j\\omega T_d} \\implies \\angle G_d = -\\omega T_d\\;\\text{rad}, \\qquad M_r = \\frac{1}{2\\zeta\\sqrt{1-\\zeta^2}}",
        variables: [
          { symbol: "T_d", meaning: "Transport / computation delay", unit: "s" },
          { symbol: "M_r", meaning: "Resonant magnitude peak (ζ < 0.707)", unit: "linear" },
        ],
      },
    ],
    derivationSteps: [
      "Solve |10 / [jω(jω+2)]| = 1 to find ω_gc.",
      "Evaluate delay-free phase ∠L_0(jω_gc) and remaining phase budget to −180°.",
      "Convert phase budget to radians and divide by ω_gc for T_d,max.",
    ],
    workedExample: {
      title: "Maximum Allowable Delay Before Phase-Crossover Instability",
      given: "L(s) = 10·e^(−sT_d) / [s(s + 2)].",
      required: "Gain crossover ω_gc and maximum delay T_d,max before instability.",
      formulaLatex: "|L(j\\omega_{gc})| = 1, \\qquad \\omega_{gc} T_{d,\\max} = \\pi + \\angle L_0(j\\omega_{gc})",
      substitution: "ω²(ω² + 4) = 100 ⇒ ω_gc² = 8.198 ⇒ ω_gc = 2.863 rad/s; ∠L_0 = −90° − arctan(2.863/2) = −145.06°",
      calculation: "Phase budget = 180° − 145.06° = 34.94° = 0.6098 rad ⇒ T_d,max = 0.6098 / 2.863 = 0.213 s",
      finalAnswer: "ω_gc = 2.863 rad/s; T_d,max = 0.213 s (213 ms)",
      interpretation: "Any transport or compute delay above 213 ms drives phase past −180° at 0 dB, destabilizing the loop.",
    },
    applications: [
      "Frequency-response analyzer (FRA) Bode sweeps on switched-mode power supplies.",
      "Thermal wafer-track delay budgeting.",
    ],
    commonMistakes: [
      "Mixing radians (ωT_d) with degrees on Bode phase plots without multiplying by 180/π.",
      "Swapping ω_gc (|L| = 1) with ω_pc (∠L = −180°).",
    ],
    summary: [
      "Bode plots convert transfer-function multiplication into graphical dB and degree addition.",
      "Pure time delays leave magnitude at 0 dB while adding −ωT_d phase lag that caps ω_gc.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-08-1",
        type: "numerical",
        prompt: "What is the high-frequency asymptotic magnitude slope of L(s) = 100(s + 2) / [s²(s + 10)(s + 50)]?",
        options: ["−60 dB/dec", "−40 dB/dec", "−80 dB/dec", "−20 dB/dec"],
        correctIndex: 0,
        explanation: "4 poles minus 1 zero = 3 excess poles ⇒ 3 × (−20) = −60 dB/dec.",
        wrongReason: "Counting denominator degree 4 without subtracting the 1 zero gives −80 dB/dec.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-14-08-2",
        type: "numerical",
        prompt: "A pure delay of T_d = 0.05 s operates at ω = 10 rad/s. How much phase lag does it add in degrees?",
        options: ["−28.6°", "−0.5°", "−50.0°", "−57.3°"],
        correctIndex: 0,
        explanation: "Δφ = −10 × 0.05 = −0.5 rad = −0.5 × (180/π) = −28.65°.",
        wrongReason: "−0.5 is in radians, not degrees.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-14-08-3",
        type: "conceptual",
        prompt: "For a Type-1 system L(s) = K_v / [s(τs + 1)], at what frequency does the low-frequency −20 dB/dec asymptote cross 0 dB?",
        options: ["ω = K_v", "ω = 1/τ", "ω = √K_v", "ω = 20·K_v"],
        correctIndex: 0,
        explanation: "Low-frequency |L(jω)| ≈ K_v / ω = 1 when ω = K_v.",
        wrongReason: "1/τ is the pole corner frequency, not the 0 dB crossing.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-14-08-4",
        type: "numerical",
        prompt: "At a simple pole's corner frequency ω = ω_c, what is the exact difference between the true magnitude and the 0 dB asymptote?",
        options: ["−3.01 dB", "−6.02 dB", "0 dB", "−1.0 dB"],
        correctIndex: 0,
        explanation: "|1/(1 + j1)| = 1/√2 ⇒ 20·log₁₀(1/√2) = −3.01 dB.",
        wrongReason: "−6.02 dB applies to a double pole.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-14-08-5",
        type: "application",
        prompt: "Why do engineers prefer Bode plots over Routh-Hurwitz when analyzing a system with pure transport delay?",
        options: [
          "e^(−sT_d) is transcendental (not a polynomial), whereas its Bode response is exact",
          "Bode plots do not require knowing the plant gain",
          "Routh-Hurwitz cannot handle integrators",
          "Bode plots eliminate time delay",
        ],
        correctIndex: 0,
        explanation: "Routh-Hurwitz requires a finite polynomial; Bode evaluates e^(−jωT_d) directly.",
        wrongReason: "Bode plots still require plant gain and do not remove physical delay.",
        chapterRef: "Ch.8 Sec.8.2",
      },
    ],
    furtherExploration: "Continue to Chapter 9 to design and tune practical PID controllers.",
  },
  {
    id: "ch-09-pid-controllers-and-tuning",
    number: 9,
    title: "PID Controllers and Tuning",
    readingMinutes: 17,
    badgeTitle: "PID TUNING SPECIALIST",
    introduction: {
      overview:
        "Proportional-Integral-Derivative (PID) control combines immediate error scaling (P), zero-offset steady-state integration (I), and predictive rate damping (D) in over 90% of industrial feedback loops.",
      whyItMatters:
        "Textbook ideal PID fails on real hardware without derivative low-pass filtering (to block sensor noise), output-derivative weighting (to avoid setpoint kick), and integrator anti-windup (to survive actuator saturation).",
      realWorldConnection:
        "Rapid Thermal Processing (RTP) wafer lamps and laser-cavity piezo locks rely on anti-windup filtered PID loops.",
      prerequisites: "Course 14 Chapters 5 and 6.",
    },
    prerequisiteBridge:
      "Connects P, I, D actions to system type and damping, then develops practical filtered-D, anti-windup, and Ziegler-Nichols tuning.",
    equationIds: ["CTRL-PID-001", "CTRL-PID-002"],
    labPredictionPrompt:
      "Compute Ziegler-Nichols PID gains (K_p, T_i, T_d) from ultimate gain K_u = 15.0 and ultimate period T_u = 4.0 s.",
    references: ["Åström, K. J., & Hägglund, T., Advanced PID Control, ISA."],
    learningObjectives: [
      "Map Proportional, Integral, and Derivative terms to rise speed, zero steady-state error, and phase-lead damping.",
      "Implement low-pass derivative filtering K_d s / (1 + τ_f s) and derivative-on-measurement to prevent noise saturation and setpoint kick.",
      "Explain integrator windup during actuator saturation and apply anti-windup clamping/back-calculation.",
      "Apply Ziegler-Nichols closed-loop (K_u, T_u) tuning rules and interpret quarter-amplitude decay.",
    ],
    foundationalConcepts: [
      "Parallel PID: C(s) = K_p + K_i/s + K_d s/(1 + τ_f s).",
      "Anti-windup: prevents integrator accumulation when u(t) hits physical actuator rails.",
      "Ziegler-Nichols PID: K_p = 0.6 K_u, T_i = 0.5 T_u, T_d = 0.125 T_u.",
    ],
    detailedTheory: [
      {
        heading: "Practical Filtered PID and Anti-Windup",
        body: "An ideal differentiator K_d s has infinite high-frequency gain, saturating actuators on sensor noise. Adding a pole τ_f = T_d/N (N ≈ 8–20) bounds high-frequency gain, while differentiating −y(t) instead of e(t) eliminates derivative kick on step setpoints. Anti-windup freezes or bleeds the integrator whenever the actuator saturates.",
        assumptions: "Proper realizable PID controller with bounded actuator range.",
      },
      {
        heading: "Ziegler-Nichols Closed-Loop Tuning",
        body: "Increasing pure proportional gain K_p until sustained neutral oscillation yields ultimate gain K_u and period T_u. Setting K_p = 0.6 K_u, T_i = 0.5 T_u, T_d = 0.125 T_u targets quarter-amplitude decay (~25% overshoot) as an empirical starting point.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 9.1 — Practical PID structure with filtered derivative N/(s+N) and anti-windup clamping.",
    },
    equations: [
      {
        label: "Filtered PID & Ziegler-Nichols Rules",
        latex: "C(s) = K_p + \\frac{K_i}{s} + \\frac{K_d s}{1 + \\tau_f s}, \\qquad K_p = 0.6 K_u, \\quad T_i = 0.5 T_u, \\quad T_d = 0.125 T_u",
        variables: [
          { symbol: "K_p, K_i, K_d", meaning: "Proportional, integral, derivative gains", unit: "control/error" },
          { symbol: "τ_f", meaning: "Derivative low-pass filter constant (T_d/N)", unit: "s" },
          { symbol: "K_u, T_u", meaning: "Ultimate gain and oscillation period", unit: "gain, s" },
        ],
      },
    ],
    derivationSteps: [
      "Compute K_p = 0.6 · K_u.",
      "Compute T_i = 0.5 · T_u and parallel K_i = K_p / T_i.",
      "Compute T_d = 0.125 · T_u and parallel K_d = K_p · T_d.",
    ],
    workedExample: {
      title: "Ziegler-Nichols PID Tuning from Ultimate Gain",
      given: "Sustained proportional oscillation observed at K_u = 15.0 with period T_u = 4.0 s.",
      required: "PID parameters (K_p, T_i, T_d) and parallel gains (K_i, K_d).",
      formulaLatex: "K_p = 0.6 K_u, \\quad K_i = \\frac{K_p}{0.5 T_u}, \\quad K_d = K_p (0.125 T_u)",
      substitution: "K_p = 0.6 × 15.0 = 9.0; T_i = 0.5 × 4.0 = 2.0 s; T_d = 0.125 × 4.0 = 0.50 s",
      calculation: "K_i = 9.0 / 2.0 = 4.5 s⁻¹; K_d = 9.0 × 0.50 = 4.5 s",
      finalAnswer: "K_p = 9.0, T_i = 2.0 s (K_i = 4.5), T_d = 0.50 s (K_d = 4.5)",
      interpretation: "Gives fast disturbance recovery with ~25% overshoot; reduce K_p toward 0.35–0.45 K_u if <5% overshoot is needed.",
    },
    applications: [
      "Rapid Thermal Processing (RTP) lamp temperature control.",
      "Laser-cavity piezo frequency locking.",
    ],
    commonMistakes: [
      "Deploying unfiltered K_d s on noisy sensor measurements.",
      "Omitting anti-windup when large setpoint steps saturate the actuator.",
    ],
    summary: [
      "PID balances proportional speed, integral zero-offset tracking, and filtered derivative damping.",
      "Anti-windup and Ziegler-Nichols tuning bridge theory to reliable hardware deployment.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-09-1",
        type: "conceptual",
        prompt: "Which PID term eliminates steady-state error to a constant step setpoint in a Type-0 plant?",
        options: ["Integral (I)", "Proportional (P)", "Derivative (D)", "Derivative filter τ_f"],
        correctIndex: 0,
        explanation: "Integral action adds a pole at s = 0, making K_p = ∞.",
        wrongReason: "Proportional and derivative terms leave finite step offset in Type-0 plants.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-14-09-2",
        type: "conceptual",
        prompt: "Why is a low-pass pole 1/(1 + τ_f s) added to the derivative term in practical PID controllers?",
        options: [
          "To limit high-frequency amplification of sensor noise",
          "To increase steady-state error",
          "To induce integrator windup",
          "To remove the proportional term",
        ],
        correctIndex: 0,
        explanation: "Pure differentiation has gain ∝ ω, amplifying high-frequency measurement noise.",
        wrongReason: "τ_f bounds high-frequency gain without affecting DC offset.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-14-09-3",
        type: "numerical",
        prompt: "If Ziegler-Nichols testing gives K_u = 20 and T_u = 2.0 s, what is the recommended PID proportional gain K_p?",
        options: ["12.0", "20.0", "10.0", "6.0"],
        correctIndex: 0,
        explanation: "K_p = 0.6 × 20 = 12.0.",
        wrongReason: "0.5·K_u is used for PI, not PID.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-14-09-4",
        type: "conceptual",
        prompt: "What happens if the integrator keeps integrating error while the actuator is saturated at its maximum limit?",
        options: [
          "Integrator windup causes large overshoot and delayed recovery",
          "The plant becomes infinitely fast",
          "Derivative kick is eliminated",
          "Phase margin increases to 90°",
        ],
        correctIndex: 0,
        explanation: "Excess stored integral state keeps the actuator saturated long after the setpoint is crossed.",
        wrongReason: "Saturation degrades transient recovery rather than improving margins.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-14-09-5",
        type: "application",
        prompt: "How do engineers eliminate 'derivative kick' when an operator applies a step change in setpoint r(t)?",
        options: [
          "Compute the derivative on the measured output −dy/dt instead of de/dt",
          "Remove the integral term",
          "Double K_p",
          "Use positive feedback",
        ],
        correctIndex: 0,
        explanation: "Plant output y(t) is continuous, avoiding the impulse spike from differentiating a step in r(t).",
        wrongReason: "Removing I or doubling P does not remove dr/dt impulses.",
        chapterRef: "Ch.9 Sec.9.1",
      },
    ],
    furtherExploration: "Continue to Chapter 10 for Nyquist stability and Gain/Phase Margin robustness verification.",
  },
  {
    id: "ch-10-phase-margin-gain-margin-and-clo",
    number: 10,
    title: "Phase Margin, Gain Margin and Closed-Loop Performance",
    readingMinutes: 18,
    badgeTitle: "NYQUIST ROBUSTNESS MASTER",
    introduction: {
      overview:
        "Stability is a continuous margin, not a binary flag. Nyquist's criterion (Z = N + P) and Bode Gain/Phase Margins quantify how much unmodeled gain drift, phase lag, or time delay a loop can survive before oscillating.",
      whyItMatters:
        "Phase Margin directly predicts closed-loop damping ratio (ζ ≈ PM°/100) and maximum tolerable compute/transport delay T_dm = PM(rad)/ω_gc.",
      realWorldConnection:
        "Switched-mode power converters and flight-control laws are certified against strict GM ≥ 6 dB and PM ≥ 45° targets.",
      prerequisites: "Course 14 Chapters 8 and 9.",
    },
    prerequisiteBridge:
      "Applies Cauchy's argument principle to derive Z = N + P, then connects Bode GM, PM, and sensitivity peak M_s to closed-loop damping.",
    equationIds: ["CTRL-MARG-001", "CTRL-MARG-002"],
    labPredictionPrompt:
      "Compute GM (dB and linear), PM, delay margin T_dm, and estimated ζ from ω_gc = 25,000 rad/s (∠L = −128°) and ω_pc = 75,000 rad/s (|L| = −9.5 dB).",
    references: [
      "Franklin, G. F., Powell, J. D., & Emami-Naeini, A., Feedback Control of Dynamic Systems, Pearson.",
      "Ogata, K., Modern Control Engineering, Prentice Hall.",
    ],
    learningObjectives: [
      "Apply Nyquist stability Z = N + P relating closed-loop RHP poles Z, encirclements N of (−1,0), and open-loop RHP poles P.",
      "Compute Gain Margin (GM) at ω_pc and Phase Margin (PM) at ω_gc.",
      "Estimate closed-loop damping ζ ≈ PM(°)/100 and delay margin T_dm = PM(rad)/ω_gc.",
      "Interpret minimum distance 1/M_s from L(jω) to (−1, 0) as a combined robustness metric.",
    ],
    foundationalConcepts: [
      "Nyquist Stability: Z = N + P (clockwise encirclements N of −1+j0); stability requires Z = 0 ⇒ N = −P.",
      "Gain & Phase Margins: GM = 1/|L(jω_pc)|, PM = 180° + ∠L(jω_gc).",
      "Damping & Delay: ζ ≈ PM(°)/100 (for PM ≤ 70°), T_dm = PM(rad)/ω_gc.",
    ],
    detailedTheory: [
      {
        heading: "Nyquist Stability Criterion (Z = N + P)",
        body: "Mapping the clockwise D-contour around the RHP through 1 + L(s) shows that Z (closed-loop RHP poles) equals N (clockwise encirclements of −1 + j0 by L(jω)) plus P (open-loop RHP poles). For open-loop stable plants (P = 0), no encirclements of (−1, 0) may occur; for unstable plants (P > 0), P counter-clockwise encirclements are required.",
        assumptions: "No open-loop poles inside the indented jω contour.",
      },
      {
        heading: "Margins, Delay Tolerance, and Sensitivity Peak",
        body: "Targeting GM ≥ 6 dB and PM ∈ [45°, 65°] ensures well-damped transients (ζ ≈ PM°/100) and keeps the Nyquist curve outside the circle of radius 1/M_s ≤ 0.5 around (−1, 0).",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 10.1 — Nyquist polar plot of L(jω) around (−1, 0) showing GM, PM, and minimum distance 1/M_s.",
    },
    equations: [
      {
        label: "Nyquist Criterion, Margins & Damping Approximation",
        latex: "Z = N + P, \\quad \\text{GM}_{\\text{dB}} = -20\\log_{10}|L(j\\omega_{pc})|, \\quad \\text{PM} = 180^\\circ + \\angle L(j\\omega_{gc}), \\quad \\zeta \\approx \\frac{\\text{PM}(^\\circ)}{100}",
        variables: [
          { symbol: "Z, P", meaning: "Closed-loop and open-loop RHP pole counts", unit: "count" },
          { symbol: "GM, PM", meaning: "Gain margin (dB) and Phase margin (deg)", unit: "dB, deg" },
          { symbol: "T_dm", meaning: "Delay margin PM(rad)/ω_gc", unit: "s" },
        ],
      },
    ],
    derivationSteps: [
      "Convert |L(jω_pc)|_dB = −9.5 dB to GM_dB = +9.5 dB and linear 10^(9.5/20).",
      "Compute PM = 180° + (−128°) = 52° and convert to radians.",
      "Divide PM(rad) by ω_gc for T_dm and estimate ζ ≈ PM°/100.",
    ],
    workedExample: {
      title: "Computing Gain, Phase, and Delay Margins",
      given: "ω_gc = 25,000 rad/s with ∠L = −128°; ω_pc = 75,000 rad/s with |L| = −9.5 dB.",
      required: "GM (dB and linear), PM, delay margin T_dm, and estimated ζ.",
      formulaLatex: "\\text{PM} = 180^\\circ + \\angle L(j\\omega_{gc}), \\qquad T_{dm} = \\frac{\\text{PM}(\\text{rad})}{\\omega_{gc}}",
      substitution: "GM_dB = +9.5 dB (10^(9.5/20) = 2.99×); PM = 180° − 128° = 52° = 0.9076 rad",
      calculation: "T_dm = 0.9076 / 25,000 = 36.3 μs; ζ ≈ 52 / 100 = 0.52",
      finalAnswer: "GM = +9.5 dB (2.99×), PM = 52°, T_dm = 36.3 μs, ζ ≈ 0.52",
      interpretation: "Healthy margins (>6 dB, >45°) allow up to 36.3 μs of unmodeled PWM/ADC delay before oscillation.",
    },
    applications: [
      "Type-II and Type-III op-amp loop compensation in power converters.",
      "Aerospace and robotics stability margin certification.",
    ],
    commonMistakes: [
      "Assuming positive PM alone guarantees stability when P > 0 (open-loop unstable plants).",
      "Ignoring sensitivity peak M_s in conditionally stable loops.",
    ],
    summary: [
      "Nyquist Z = N + P generalizes closed-loop stability to open-loop unstable and delayed plants.",
      "GM, PM, and Delay Margin quantify robustness and predict closed-loop damping ζ.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-10-1",
        type: "numerical",
        prompt: "An open-loop stable system (P = 0) has 1 clockwise encirclement of (−1, 0) on its Nyquist plot. How many unstable closed-loop poles exist?",
        options: ["1", "0", "2", "−1"],
        correctIndex: 0,
        explanation: "Z = N + P = 1 + 0 = 1 closed-loop RHP pole.",
        wrongReason: "Clockwise encirclements add positively to Z.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-14-10-2",
        type: "numerical",
        prompt: "If ∠L(jω_gc) = −135° at the 0 dB gain crossover ω_gc = 100 rad/s, what is the Phase Margin and estimated ζ?",
        options: ["PM = 45°, ζ ≈ 0.45", "PM = 135°, ζ ≈ 0.90", "PM = −45°, unstable", "PM = 90°, ζ ≈ 0.90"],
        correctIndex: 0,
        explanation: "PM = 180° + (−135°) = 45°, and ζ ≈ 45/100 = 0.45.",
        wrongReason: "Forgetting 180° + ∠L gives −135° or 135°.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-14-10-3",
        type: "numerical",
        prompt: "At ω_pc, |L(jω_pc)| = 0.25. What is the Gain Margin in dB?",
        options: ["+12.04 dB", "−12.04 dB", "+4.0 dB", "+6.02 dB"],
        correctIndex: 0,
        explanation: "GM = 1/0.25 = 4; 20·log₁₀(4) = +12.04 dB.",
        wrongReason: "Using 10·log₁₀ instead of 20·log₁₀ gives +6.02 dB.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-14-10-4",
        type: "conceptual",
        prompt: "What does 1/M_s = 1/max|S(jω)| represent geometrically on the Nyquist plot?",
        options: [
          "The minimum Euclidean distance from the L(jω) curve to the critical point (−1, 0)",
          "The distance from the origin to ω_pc",
          "The DC gain of the plant",
          "The number of open-loop integrators",
        ],
        correctIndex: 0,
        explanation: "S(jω) = 1/(1 + L(jω)), so max|S| = 1 / min|L(jω) − (−1)|.",
        wrongReason: "M_s measures proximity to (−1, 0), not to the origin.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-14-10-5",
        type: "application",
        prompt: "An open-loop unstable magnetic levitation system has P = 1 RHP pole. For closed-loop stability (Z = 0), what must the Nyquist plot of L(jω) do?",
        options: [
          "Encircle (−1, 0) once counter-clockwise (N = −1)",
          "Not encircle (−1, 0) at all (N = 0)",
          "Encircle (−1, 0) once clockwise (N = +1)",
          "Pass directly through (−1, 0)",
        ],
        correctIndex: 0,
        explanation: "Z = N + P = 0 requires N = −P = −1 (one net counter-clockwise encirclement).",
        wrongReason: "N = 0 leaves Z = 1 (still unstable).",
        chapterRef: "Ch.10 Sec.10.1",
      },
    ],
    furtherExploration: "Open LAB-14: Control Systems to test PID tuning, Bode margins, and step response interactively.",
  },
];
