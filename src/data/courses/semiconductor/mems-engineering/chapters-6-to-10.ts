import { ChapterContent } from "@/types/learning";

export const MEMS_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-resonant-frequency-and-damping",
    number: 6,
    title: "Resonant Frequency and Damping",
    readingMinutes: 17,
    badgeTitle: "RESONATOR & Q ENGINEER",
    introduction: {
      overview:
        "Every MEMS accelerometer, gyroscope, and timing oscillator behaves as a second-order resonator characterized by natural frequency f_0 and Quality Factor Q.",
      whyItMatters:
        "Air trapped in narrow micrometre gaps suffers squeeze-film damping (∝ 1/g³) that crushes Q below 10 at atmosphere, making vacuum packaging mandatory for high-Q gyroscopes.",
      realWorldConnection:
        "MEMS timing oscillators achieve Q > 50,000 in vacuum to replace quartz crystals, while air-damped accelerometers target Q ≈ 0.707.",
      prerequisites: "Course 15 Chapter 5 and Course 14 Chapter 4.",
    },
    prerequisiteBridge:
      "Combines Euler-Bernoulli stiffness k with Rayleigh effective mass 0.2427·m_b and quantifies squeeze-film vs. slide-film gas damping.",
    equationIds: ["MEMS-RES-001"],
    labPredictionPrompt:
      "Compute natural frequency f_0, Quality Factor Q, and −3 dB bandwidth Δf for M_p = 0.20 μg, k = 8.0 N/m, and b = 2.5 × 10⁻⁹ N·s/m.",
    references: ["Bao, M., Analysis and Design Principles of MEMS Devices, Elsevier."],
    learningObjectives: [
      "Compute f_0 = (1/2π)√(k/m_eff) using Rayleigh's 0.2427·m_b effective beam mass.",
      "Relate Q = 1/(2ζ) to resonant amplification and −3 dB bandwidth Δf = f_0/Q.",
      "Contrast squeeze-film pumping (∝ 1/g³) against Couette slide-film shear (∝ 1/g).",
      "Explain why vacuum sealing leaves thermoelastic damping (TED) and anchor loss as ultimate Q bounds.",
    ],
    foundationalConcepts: [
      "Rayleigh effective tip mass: m_eff = M_tip + 0.2427·m_beam.",
      "Quality factor Q = √(k·m_eff)/b = 1/(2ζ) = f_0 / Δf_(-3dB).",
      "Squeeze-film damping b_sq ∝ μA²/g³: halving air gap g increases damping 8×!",
    ],
    detailedTheory: [
      {
        heading: "Effective Mass and Fundamental Resonance",
        body: "For a lumped proof mass M_p, ω_0 = √(k/M_p). For a distributed cantilever of mass m_b, integrating kinetic energy along the fundamental mode shape gives effective tip mass 0.2427·m_b.",
        assumptions: "Linear single-DOF mode; Q >> 1 for Δf = f_0/Q.",
      },
      {
        heading: "Squeeze-Film, Slide-Film, and Vacuum Damping",
        body: "Out-of-plane parallel plates pump gas sideways (b_sq ∝ 1/g³), whereas lateral comb drives shear gas (b_sl ∝ 1/g) for higher Q in air. Evacuating the cavity removes gas damping, leaving thermoelastic damping (TED) and anchor loss.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 6.1 — Resonator magnitude peak (Q×) and narrow −3 dB bandwidth Δf = f_0/Q.",
    },
    equations: [
      {
        label: "MEMS Resonant Frequency & Quality Factor",
        latex: "f_0 = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m_{\\text{eff}}}}, \\qquad Q = \\frac{\\sqrt{k\\,m_{\\text{eff}}}}{b} = \\frac{1}{2\\zeta} = \\frac{f_0}{\\Delta f_{-3\\text{dB}}}",
        variables: [
          { symbol: "f_0", meaning: "Natural resonant frequency", unit: "Hz" },
          { symbol: "m_eff", meaning: "Effective modal mass", unit: "kg" },
          { symbol: "b, Q", meaning: "Damping coefficient and Quality Factor", unit: "N·s/m, dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ω_0 = √(k/M_p) and f_0 = ω_0/(2π).",
      "Compute Q = √(k·M_p) / b and Δf = f_0 / Q.",
    ],
    workedExample: {
      title: "Resonant Frequency and Vacuum Bandwidth of a Polysilicon Resonator",
      given: "M_p = 2.0 × 10⁻¹⁰ kg, k = 8.0 N/m, vacuum damping b = 2.5 × 10⁻⁹ N·s/m.",
      required: "Natural frequency f_0, Quality Factor Q, and −3 dB bandwidth Δf.",
      formulaLatex: "f_0 = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{M_p}}, \\qquad Q = \\frac{\\sqrt{k M_p}}{b}",
      substitution: "ω_0 = √(8.0 / 2.0×10⁻¹⁰) = 2.0×10⁵ rad/s; √(kM_p) = 4.0×10⁻⁵",
      calculation: "f_0 = 2.0×10⁵/(2π) = 31.83 kHz; Q = 4.0×10⁻⁵ / 2.5×10⁻⁹ = 16,000; Δf = 31,831/16,000 = 1.99 Hz",
      finalAnswer: "f_0 = 31.83 kHz, Q = 16,000, Δf = 1.99 Hz",
      interpretation: "High Q delivers huge resonant gain and low phase noise for oscillators, with a narrow 2 Hz passband.",
    },
    applications: [
      "Vacuum-packaged MEMS timing oscillators replacing quartz.",
      "Critically damped (ζ ≈ 0.7) air-gap accelerometers.",
    ],
    commonMistakes: [
      "Using full beam mass m_b instead of 0.2427·m_b for an unloaded cantilever.",
      "Forgetting the 1/g³ squeeze-film penalty when shrinking parallel-plate gaps.",
    ],
    summary: [
      "f_0 = (1/2π)√(k/m_eff) and Q = √(k·m_eff)/b govern resonator bandwidth and thermal noise.",
      "Squeeze-film damping scales as 1/g³, motivating vacuum encapsulation for high-Q MEMS.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-06-1",
        type: "numerical",
        prompt: "If a resonator has f_0 = 50 kHz and Q = 2500, what is its −3 dB bandwidth Δf?",
        options: ["20 Hz", "2 Hz", "125 Hz", "50 Hz"],
        correctIndex: 0,
        explanation: "Δf = f_0 / Q = 50,000 / 2,500 = 20 Hz.",
        wrongReason: "Multiplying or misplacing a zero gives 2 Hz or 125 Hz.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-15-06-2",
        type: "conceptual",
        prompt: "In Rayleigh's approximation for an unloaded uniform cantilever of mass m_b, what effective tip mass m_eff is used?",
        options: ["0.2427 · m_b", "1.0 · m_b", "0.50 · m_b", "0.10 · m_b"],
        correctIndex: 0,
        explanation: "Kinetic energy integration gives m_eff ≈ 0.2427·m_b.",
        wrongReason: "Using full m_b underestimates f_0 by ~2×.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-15-06-3",
        type: "numerical",
        prompt: "If the air gap g of a parallel-plate squeeze-film damper is halved, by what factor does damping b_sq increase?",
        options: ["8×", "2×", "4×", "16×"],
        correctIndex: 0,
        explanation: "b_sq ∝ 1/g³ ⇒ 2³ = 8×.",
        wrongReason: "Slide-film scales as 1/g, not squeeze-film.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-15-06-4",
        type: "numerical",
        prompt: "A MEMS accelerometer targets ζ = 0.707 for flat bandwidth. What Quality Factor Q corresponds to ζ = 0.707?",
        options: ["0.707", "1.414", "10.0", "0.50"],
        correctIndex: 0,
        explanation: "Q = 1/(2ζ) = 1/(2×0.707) = 0.707.",
        wrongReason: "1/ζ gives 1.414, forgetting the factor of 2.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-15-06-5",
        type: "application",
        prompt: "Why do lateral comb-drive resonators achieve much higher Q in air than parallel-plate out-of-plane resonators?",
        options: [
          "Lateral motion creates low-loss Couette slide-film shear (∝ 1/g) rather than squeeze-film pumping (∝ 1/g³)",
          "Comb drives have zero mass",
          "Air viscosity disappears horizontally",
          "Comb drives operate above the speed of sound",
        ],
        correctIndex: 0,
        explanation: "Sliding parallel fingers shear air without compressing and pumping it out of the gap.",
        wrongReason: "Air viscosity is isotropic; geometry determines pumping vs. shearing.",
        chapterRef: "Ch.6 Sec.6.2",
      },
    ],
    furtherExploration: "Continue to Chapter 7 for parallel-plate 1/3-gap pull-in instability and lateral comb-drive actuation.",
  },
  {
    id: "ch-07-electrostatic-actuation-and-pull",
    number: 7,
    title: "Electrostatic Actuation and Pull-In Voltage",
    readingMinutes: 17,
    badgeTitle: "ELECTROSTATIC ACTUATOR ARCHITECT",
    introduction: {
      overview:
        "Electrostatic actuation delivers fast, near-zero-DC-power micro-motion, but parallel plates suffer a sudden snap-down instability once displacement exceeds one-third of the initial gap.",
      whyItMatters:
        "Knowing the exact pull-in threshold V_pi separates safe analog varactor tuning (x < g_0/3) from reliable digital RF MEMS switching (V > V_pi), while comb drives bypass pull-in altogether.",
      realWorldConnection:
        "RF MEMS capacitive switches and long-stroke optical comb scanners rely on these exact electrostatic force laws.",
      prerequisites: "Course 15 Chapter 5 and Course 12 Chapter 5 capacitance.",
    },
    prerequisiteBridge:
      "Derives electrostatic force via co-energy ½(dC/dx)V², proves the x = g_0/3 pull-in limit, and contrasts constant-force comb drives.",
    equationIds: ["MEMS-ELEC-001", "MEMS-ELEC-002"],
    labPredictionPrompt:
      "Compute maximum stable analog deflection x_pi and pull-in voltage V_pi for an RF MEMS bridge (A = 10⁻⁸ m², g_0 = 2.4 μm, k = 12.0 N/m).",
    references: ["Senturia, S. D., Microsystem Design, Springer."],
    learningObjectives: [
      "Derive parallel-plate force F_e = ½ε_0 A V² / (g_0 − x)² from co-energy.",
      "Prove static pull-in occurs at x_pi = g_0/3 with V_pi = √(8 k g_0³ / (27 ε_0 A)).",
      "Explain electrostatic spring softening (k_eff = k − |k_e|) under DC bias.",
      "Contrast gap-closing parallel plates against pull-in-free lateral comb drives.",
    ],
    foundationalConcepts: [
      "1/3-gap pull-in: beyond x = g_0/3, electrostatic force grows faster than linear spring restoring force.",
      "Electrostatic softening: DC bias lowers resonant frequency via negative stiffness k_e < 0.",
      "Comb drive: F_comb = (N_f ε_0 t / g_f) V² is independent of displacement x.",
    ],
    detailedTheory: [
      {
        heading: "Parallel-Plate Pull-In Instability",
        body: "Balancing F_e = ½ε_0 A V²/(g_0 − x)² against k·x gives V² = (2k/ε_0 A) x(g_0 − x)². Maximizing V(x) via dV/dx = 0 yields x_pi = g_0/3 and V_pi = √(8kg_0³/(27ε_0 A)). Beyond V_pi, the movable plate snaps down.",
        assumptions: "Voltage-driven flat rigid plates, negligible fringing fields.",
      },
      {
        heading: "Electrostatic Softening and Comb Drives",
        body: "Differentiating F_e(x) yields negative stiffness k_e = −ε_0 A V²/(g_0 − x_0)³, tuning ω_0 downward. Lateral comb drives keep gap g_f fixed while varying overlap length, making dC/dx constant and eliminating axial pull-in.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 7.1 — Parallel-plate equilibrium curve V(x) peaking at x_pi = g_0/3 vs. constant-force comb fingers.",
    },
    equations: [
      {
        label: "Parallel-Plate Pull-In Voltage & Comb-Drive Force",
        latex: "V_{\\text{pi}} = \\sqrt{\\frac{8\\,k\\,g_0^3}{27\\,\\varepsilon_0 A}}, \\quad x_{\\text{pi}} = \\frac{g_0}{3}, \\qquad F_{\\text{comb}} = \\frac{N_f\\,\\varepsilon_0\\,t}{g_f} V^2",
        variables: [
          { symbol: "k, g_0, A", meaning: "Spring constant, initial gap, plate area", unit: "N/m, m, m²" },
          { symbol: "N_f, t, g_f", meaning: "Comb finger count, thickness, side gap", unit: "count, m, m" },
        ],
      },
    ],
    derivationSteps: [
      "Compute x_pi = g_0 / 3.",
      "Substitute k, g_0, ε_0, and A into V_pi = √(8kg_0³/(27ε_0 A)).",
    ],
    workedExample: {
      title: "Pull-In Voltage of an RF MEMS Shunt Switch",
      given: "A = 1.0 × 10⁻⁸ m², g_0 = 2.4 μm, k = 12.0 N/m, ε_0 = 8.854 × 10⁻¹² F/m.",
      required: "Maximum analog travel x_pi and pull-in voltage V_pi.",
      formulaLatex: "V_{\\text{pi}} = \\sqrt{\\frac{8\\,k\\,g_0^3}{27\\,\\varepsilon_0 A}}",
      substitution: "8kg_0³ = 8×12×(2.4×10⁻⁶)³ = 1.3271×10⁻¹⁵; 27ε_0 A = 2.3906×10⁻¹⁸",
      calculation: "x_pi = 2.4/3 = 0.80 μm; V_pi = √(1.3271×10⁻¹⁵ / 2.3906×10⁻¹⁸) = √555.1 = 23.56 V",
      finalAnswer: "x_pi = 0.80 μm; V_pi = 23.56 V",
      interpretation: "Applying >23.6 V snaps the bridge closed into its RF shunt state; analog varactors must stay <0.80 μm.",
    },
    applications: [
      "RF MEMS capacitive switches (>30 dB isolation, <0.1 dB loss).",
      "Long-stroke electrostatic comb-drive optical scanners.",
    ],
    commonMistakes: [
      "Assuming pull-in occurs at g_0/2 instead of g_0/3.",
      "Omitting the factor of 2 in comb-drive capacitance (two side gaps per movable finger).",
    ],
    summary: [
      "Voltage-controlled parallel plates snap down at x_pi = g_0/3 and V_pi = √(8kg_0³/(27ε_0 A)).",
      "Comb drives maintain constant dC/dx for pull-in-free linear translation.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-07-1",
        type: "numerical",
        prompt: "A parallel-plate MEMS actuator has initial gap g_0 = 3.0 μm. What is the maximum stable displacement before pull-in?",
        options: ["1.0 μm", "1.5 μm", "2.0 μm", "0.5 μm"],
        correctIndex: 0,
        explanation: "x_pi = g_0 / 3 = 3.0 / 3 = 1.0 μm.",
        wrongReason: "1.5 μm is g_0/2, already past the instability point.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-15-07-2",
        type: "numerical",
        prompt: "If initial gap g_0 is doubled while k and A stay fixed, how does pull-in voltage V_pi change?",
        options: ["Increases by 2√2 ≈ 2.83×", "Doubles (2×)", "Quadruples (4×)", "Increases by 8×"],
        correctIndex: 0,
        explanation: "V_pi ∝ g_0^(3/2) ⇒ 2^(3/2) = 2√2.",
        wrongReason: "Forgetting the square root over g_0³ gives 8×.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-15-07-3",
        type: "conceptual",
        prompt: "How does a DC bias voltage across a parallel-plate MEMS resonator affect its resonant frequency?",
        options: [
          "Lowers resonant frequency via negative electrostatic spring softening",
          "Raises resonant frequency",
          "Has zero effect",
          "Doubles Quality Factor Q",
        ],
        correctIndex: 0,
        explanation: "Attractive electrostatic gradient adds negative stiffness k_e < 0, reducing k_eff.",
        wrongReason: "Parallel-plate bias softens rather than stiffens the spring.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-15-07-4",
        type: "conceptual",
        prompt: "Why does a lateral comb-drive actuator avoid axial pull-in instability?",
        options: [
          "Its capacitance C(x) is linear in x, making electrostatic force independent of displacement",
          "It uses magnetic repulsion",
          "Its spring constant grows exponentially",
          "It has zero gap between fingers",
        ],
        correctIndex: 0,
        explanation: "Constant dC/dx keeps F_e = ½(dC/dx)V² constant across displacement.",
        wrongReason: "Comb drives are purely electrostatic.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-15-07-5",
        type: "application",
        prompt: "How can an RF MEMS switch be prevented from shorting the DC electrode after pull-in?",
        options: [
          "Deposit a thin high-k dielectric isolation layer (e.g., Si₃N₄) over the bottom electrode",
          "Remove the spring suspension",
          "Operate in reverse polarity",
          "Increase V_pi to 1000 V",
        ],
        correctIndex: 0,
        explanation: "A thin dielectric stop prevents DC shorting and defines high down-state capacitance.",
        wrongReason: "Reverse polarity still pulls down because F_e ∝ V².",
        chapterRef: "Ch.7 Sec.7.1",
      },
    ],
    furtherExploration: "Continue to Chapter 8 to build differential capacitive MEMS accelerometers and evaluate Brownian noise.",
  },
  {
    id: "ch-08-capacitive-accelerometer-archite",
    number: 8,
    title: "Capacitive Accelerometer Architecture",
    readingMinutes: 17,
    badgeTitle: "INERTIAL SENSOR ARCHITECT",
    introduction: {
      overview:
        "Capacitive MEMS accelerometers measure linear acceleration by converting nanometre proof-mass shifts x = a/ω_0² into linear differential bridge voltages.",
      whyItMatters:
        "Differential sensing cancels the nonlinear 1/(g_0 − x) capacitance curve into exact linearity while Brownian thermal collisions set the ultimate μg/√Hz noise floor.",
      realWorldConnection:
        "Automotive airbag sensors (±100g) and seismic accelerometers rely on differential SOI combs and closed-loop force balancing.",
      prerequisites: "Course 15 Chapters 6 and 7.",
    },
    prerequisiteBridge:
      "Couples second-order proof-mass dynamics x = a/ω_0² to differential AC bridge readout and Brownian thermal noise √(4k_B T ω_0/(mQ)).",
    equationIds: ["MEMS-ACC-001", "MEMS-ACC-002"],
    labPredictionPrompt:
      "Compute displacement per 1g, ideal V_out/g (V_exc = 2.5 V, g_0 = 2.0 μm), and Brownian floor a_n for f_0 = 2.0 kHz, m = 50 μg, Q = 2.0.",
    references: ["Yazdi, N., Ayazi, F., & Najafi, K., 'Micromachined inertial sensors,' Proc. IEEE."],
    learningObjectives: [
      "Evaluate the sensitivity-bandwidth trade-off x/a = 1/ω_0².",
      "Derive linear differential readout V_out = V_exc·(C_1 − C_2)/(C_1 + C_2) = V_exc·(x/g_0).",
      "Calculate Brownian mechanical noise equivalent acceleration √(4k_B T ω_0 / (mQ)).",
      "Explain how closed-loop force feedback extends dynamic range.",
    ],
    foundationalConcepts: [
      "Static displacement x = a / ω_0²: doubling bandwidth f_0 cuts displacement sensitivity 4×.",
      "Differential bridge: (C_1 − C_2)/(C_1 + C_2) = x/g_0 cancels gap-closing nonlinearity.",
      "Brownian noise: larger proof mass m and higher vacuum Q lower thermal noise floor.",
    ],
    detailedTheory: [
      {
        heading: "Mechanical Sensitivity and Differential Bridge Linearity",
        body: "With opposite stators at gap g_0 around each movable finger, C_1 = C_0/(1 − x/g_0) and C_2 = C_0/(1 + x/g_0). Opposite AC carriers ±V_exc produce midpoint voltage V_out = V_exc·(x/g_0), strictly linear in acceleration a = ω_0² x.",
        assumptions: "Symmetric initial gaps, negligible stray pad capacitance, ω << ω_0.",
      },
      {
        heading: "Brownian Thermal Noise and Force Feedback",
        body: "Thermal agitation imparts white force noise S_F = 4k_B T b, yielding acceleration floor a_n = √(4k_B T ω_0/(mQ)). Precision accelerometers add sigma-delta electrostatic force balancing to hold x ≈ 0.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 8.1 — Differential lateral comb accelerometer and AC bridge cancellation of gap nonlinearity.",
    },
    equations: [
      {
        label: "Differential Capacitive Bridge & Brownian Noise Floor",
        latex: "V_{\\text{out}} = V_{\\text{exc}}\\frac{x}{g_0}, \\quad x = \\frac{a}{\\omega_0^2}, \\qquad a_n = \\sqrt{\\frac{4\\,k_B T\\,\\omega_0}{m\\,Q}}",
        variables: [
          { symbol: "V_exc, g_0", meaning: "Carrier excitation and nominal gap", unit: "V, m" },
          { symbol: "a_n", meaning: "Brownian noise equivalent acceleration", unit: "(m/s²)/√Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Compute x = 9.81 / (2π f_0)².",
      "Compute V_out = V_exc · (x / g_0).",
      "Compute a_n = √(4 k_B T ω_0 / (m Q)) and divide by 9.81 for μg/√Hz.",
    ],
    workedExample: {
      title: "Sensitivity and Brownian Floor of a MEMS Accelerometer",
      given: "f_0 = 2.0 kHz (ω_0 = 12,566 rad/s), m = 5.0 × 10⁻⁸ kg, g_0 = 2.0 μm, Q = 2.0, V_exc = 2.5 V, T = 300 K.",
      required: "Displacement/g, ideal V_out/g, and Brownian noise a_n in μg/√Hz.",
      formulaLatex: "x = \\frac{a}{\\omega_0^2}, \\qquad a_n = \\sqrt{\\frac{4 k_B T \\omega_0}{m Q}}",
      substitution: "x = 9.81 / (12,566)² = 62.1 nm/g; V_out = 2.5 × (62.1 nm / 2000 nm) = 77.7 mV/g",
      calculation: "a_n = √[(4×1.381×10⁻²³×300×12,566)/(5×10⁻⁸×2)] = 4.56×10⁻⁵ (m/s²)/√Hz = 4.65 μg/√Hz",
      finalAnswer: "x = 62.1 nm/g, V_out = 77.7 mV/g, a_n = 4.65 μg/√Hz",
      interpretation: "Sub-100 nm shifts still yield tens of millivolts and sub-10 μg/√Hz resolution.",
    },
    applications: [
      "Automotive airbag crash sensors with electrostatic self-test.",
      "Seismic and structural health monitoring arrays.",
    ],
    commonMistakes: [
      "Ignoring parasitic sense-node capacitance C_p, which attenuates V_out.",
      "Raising f_0 without accounting for the 1/f_0² sensitivity drop.",
    ],
    summary: [
      "Differential comb bridges linearize capacitive acceleration readout into V_out = V_exc·(x/g_0).",
      "Brownian thermal noise sets the physical floor, improved by larger mass m and higher Q.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-08-1",
        type: "numerical",
        prompt: "If an accelerometer's natural frequency f_0 is tripled, what happens to static displacement sensitivity x/a?",
        options: ["Decreases by 9×", "Decreases by 3×", "Increases by 9×", "Unchanged"],
        correctIndex: 0,
        explanation: "x/a = 1/ω_0² ∝ 1/f_0², so tripling f_0 cuts displacement by 9×.",
        wrongReason: "Sensitivity scales with 1/f_0², not 1/f_0.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-15-08-2",
        type: "conceptual",
        prompt: "Why does (C_1 − C_2)/(C_1 + C_2) yield exact linearity in x/g_0 despite C_1 = C_0/(1 − x/g_0) being nonlinear?",
        options: [
          "The (1 − x²/g_0²) denominator cancels cleanly between numerator and denominator",
          "C_1 and C_2 are lateral comb drives",
          "Capacitors become resistors at AC",
          "x/g_0 is always > 1",
        ],
        correctIndex: 0,
        explanation: "[1/(1−u) − 1/(1+u)] / [1/(1−u) + 1/(1+u)] = 2u/2 = u = x/g_0.",
        wrongReason: "Gap-closing capacitors are nonlinear individually, only their differential ratio is linear.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-15-08-3",
        type: "numerical",
        prompt: "To cut Brownian acceleration noise a_n in half at fixed ω_0 and Q, by what factor must proof mass m increase?",
        options: ["4×", "2×", "8×", "1.414×"],
        correctIndex: 0,
        explanation: "a_n ∝ 1/√m, so halving noise requires 4× larger mass.",
        wrongReason: "2× mass only cuts noise by √2.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-15-08-4",
        type: "conceptual",
        prompt: "What is the role of electrostatic self-test electrodes in automotive airbag accelerometers?",
        options: [
          "To apply a known electrostatic force at startup and verify the proof mass moves freely",
          "To increase Brownian noise",
          "To seal the vacuum cavity",
          "To replace the proof mass",
        ],
        correctIndex: 0,
        explanation: "Self-test verifies mechanical freedom and readout integrity on every ignition.",
        wrongReason: "Self-test is a diagnostic actuator, not a seal.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-15-08-5",
        type: "application",
        prompt: "How does closed-loop electrostatic force feedback extend an accelerometer's dynamic range?",
        options: [
          "It holds proof-mass displacement near zero, eliminating gap-closing nonlinearity and pull-in",
          "It removes the proof mass",
          "It operates the sensor at resonance",
          "It turns capacitive sensing into piezoresistive sensing",
        ],
        correctIndex: 0,
        explanation: "Holding x ≈ 0 prevents hitting mechanical stops and nonlinear distortion at high g.",
        wrongReason: "Force feedback still uses capacitive sensing.",
        chapterRef: "Ch.8 Sec.8.2",
      },
    ],
    furtherExploration: "Continue to Chapter 9 for vibratory Coriolis MEMS gyroscopes and quadrature rejection.",
  },
  {
    id: "ch-09-mems-gyroscopes-and-inertial-sen",
    number: 9,
    title: "MEMS Gyroscopes and Inertial Sensing",
    readingMinutes: 17,
    badgeTitle: "CORIOLIS GYRO DESIGNER",
    introduction: {
      overview:
        "Silicon MEMS gyroscopes measure angular rotation without bearings by coupling an oscillating drive mass into an orthogonal sense axis via the Coriolis force.",
      whyItMatters:
        "Sub-nanometre Coriolis displacements require vacuum Q amplification and phase-sensitive I/Q demodulation to reject 90°-shifted fabrication quadrature errors.",
      realWorldConnection:
        "Camera Optical Image Stabilization (OIS) and automotive Electronic Stability Control (ESC) rely on tuning-fork Coriolis gyroscopes.",
      prerequisites: "Course 15 Chapter 8 capacitive sensing.",
    },
    prerequisiteBridge:
      "Extends 1-DOF accelerometers into 2-DOF coupled vibratory gyroscopes, deriving F_c = −2m(Ω × v_d), mode-matching gain, and quadrature separation.",
    equationIds: ["MEMS-GYRO-001"],
    labPredictionPrompt:
      "Calculate peak Coriolis force and mode-matched sense displacement y_matched for f_d = 20 kHz, x_d = 5.0 μm, m = 0.10 μg, Q_s = 5000, and Ω_z = 100 °/s.",
    references: ["Acar, C., & Shkel, A., MEMS Vibratory Gyroscopes, Springer."],
    learningObjectives: [
      "Derive vibratory Coriolis force F_c(t) = −2m Ω_z ω_d x_d cos(ω_d t).",
      "Compare mode-matched (ω_s = ω_d, Q_s× gain) vs. mode-split (Δf ~ 300 Hz, flat thermal stability) operation.",
      "Separate in-phase Coriolis signal (∝ v_d) from 90°-shifted mechanical quadrature (∝ x_d).",
      "Explain how anti-phase tuning-fork dual masses reject external linear shock.",
    ],
    foundationalConcepts: [
      "Coriolis force tracks drive velocity v_d = ω_d x_d cos(ω_d t), whereas quadrature tracks displacement x_d sin(ω_d t) (90° apart).",
      "Mode-matching boosts sense amplitude by Q_s but increases thermal scale-factor sensitivity.",
      "Tuning-fork dual masses cancel common-mode linear acceleration differentially.",
    ],
    detailedTheory: [
      {
        heading: "Vibratory Coriolis Coupling",
        body: "Driving mass m along x at x(t) = x_d sin(ω_d t) creates velocity v_x = ω_d x_d cos(ω_d t). External rotation Ω_z generates y-axis Coriolis force F_c = −2m Ω_z v_x oscillating at ω_d.",
        assumptions: "Sinusoidal drive, small sense displacement, rigid frame rotation.",
      },
      {
        heading: "Mode-Matching vs. Mode-Splitting & Quadrature",
        body: "When ω_s = ω_d, sense amplitude reaches y_matched = 2 Q_s x_d Ω_z / ω_d. Consumer gyros often split ω_s and ω_d by ~300 Hz for flat thermal gain, while synchronous I/Q demodulation rejects 90°-shifted quadrature from DRIE sidewall slant.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 9.1 — 2-DOF vibratory gyroscope coupling x-drive velocity and Ω_z into y-sense Coriolis motion.",
    },
    equations: [
      {
        label: "Coriolis Force & Mode-Matched Sense Amplitude",
        latex: "F_c(t) = -2\\,m\\,\\Omega_z\\,\\omega_d x_d \\cos(\\omega_d t), \\qquad y_{\\text{matched}} = \\frac{2\\,Q_s\\,x_d\\,\\Omega_z}{\\omega_d}",
        variables: [
          { symbol: "x_d, ω_d", meaning: "Drive amplitude and angular frequency", unit: "m, rad/s" },
          { symbol: "Ω_z", meaning: "Angular rotation rate", unit: "rad/s" },
          { symbol: "Q_s", meaning: "Sense-mode quality factor", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Convert Ω_z = 100 °/s to 1.745 rad/s and compute v_d,peak = ω_d x_d.",
      "Compute F_c,peak = 2 m Ω_z v_d,peak and y_matched = 2 Q_s x_d Ω_z / ω_d.",
    ],
    workedExample: {
      title: "Coriolis Force and Sense Displacement in a Mode-Matched Gyroscope",
      given: "f_d = 20 kHz (ω_d = 1.257×10⁵ rad/s), x_d = 5.0 μm, m = 1.0×10⁻⁷ kg, Q_s = 5000, Ω_z = 100 °/s (1.745 rad/s).",
      required: "Peak Coriolis force F_c,peak and mode-matched sense displacement y_matched.",
      formulaLatex: "F_{c,\\text{peak}} = 2m\\Omega_z\\omega_d x_d, \\qquad y_{\\text{matched}} = \\frac{2Q_s x_d \\Omega_z}{\\omega_d}",
      substitution: "v_d = 1.257×10⁵ × 5×10⁻⁶ = 0.6285 m/s; F_c = 2×10⁻⁷×1.745×0.6285",
      calculation: "F_c,peak = 219.3 nN; y_matched = (2×5000×5×10⁻⁶×1.745)/(1.257×10⁵) = 694 nm",
      finalAnswer: "F_c,peak = 219.3 nN; y_matched = 694 nm",
      interpretation: "Without vacuum Q_s = 5000 amplification, sense displacement would be ~0.14 nm.",
    },
    applications: [
      "Smartphone camera Optical Image Stabilization (OIS).",
      "Automotive yaw-rate tuning-fork ESC sensors.",
    ],
    commonMistakes: [
      "Forgetting to convert °/s into rad/s before computing Coriolis force.",
      "Confusing 90°-shifted quadrature (proportional to x_d) with true Coriolis signal (proportional to v_d).",
    ],
    summary: [
      "Vibratory gyroscopes convert angular rate into oscillating Coriolis force F_c = −2m(Ω × v_d).",
      "Vacuum Q, tuning-fork shock rejection, and I/Q demodulation enable precision angular-rate sensing.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-09-1",
        type: "conceptual",
        prompt: "If drive velocity is v_x(t) = ω_d x_d cos(ω_d t), what is the phase relationship between the Coriolis force and drive displacement x(t) = x_d sin(ω_d t)?",
        options: ["90° out of phase", "In phase (0°)", "180° out of phase", "45° out of phase"],
        correctIndex: 0,
        explanation: "Coriolis force tracks cos(ω_d t), 90° ahead of displacement sin(ω_d t).",
        wrongReason: "Mechanical quadrature is in phase with x(t), not v(t).",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-15-09-2",
        type: "numerical",
        prompt: "A mode-matched gyroscope has Q_s = 4000, x_d = 4.0 μm, ω_d = 10⁵ rad/s, and Ω_z = 1.0 rad/s. What is y_matched?",
        options: ["320 nm", "32 nm", "3.2 μm", "160 nm"],
        correctIndex: 0,
        explanation: "y_matched = 2 × 4000 × 4×10⁻⁶ × 1.0 / 10⁵ = 320 nm.",
        wrongReason: "Omitting the factor of 2 gives 160 nm.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-15-09-3",
        type: "conceptual",
        prompt: "Why do commercial MEMS gyroscopes use two anti-phase oscillating proof masses (tuning-fork architecture)?",
        options: [
          "Linear acceleration moves both masses identically (common-mode) while Coriolis moves them oppositely (differential)",
          "It doubles quadrature error",
          "It eliminates the need for capacitors",
          "It allows operation without a drive oscillator",
        ],
        correctIndex: 0,
        explanation: "Differential readout cancels linear shock while adding anti-phase Coriolis signals.",
        wrongReason: "Tuning forks still require drive and sense capacitors.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-15-09-4",
        type: "conceptual",
        prompt: "Why do many consumer gyroscopes intentionally split ω_s and ω_d by ~300 Hz instead of operating mode-matched?",
        options: [
          "To keep scale-factor gain flat and insensitive to temperature-induced frequency shifts",
          "To eliminate the Coriolis force",
          "To reduce vacuum requirements to zero",
          "To make the gyroscope sensitive to DC acceleration",
        ],
        correctIndex: 0,
        explanation: "Operating on the flat skirt trades peak gain for wide bandwidth and thermal robustness.",
        wrongReason: "Mode-splitting still requires vacuum for drive Q.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-15-09-5",
        type: "application",
        prompt: "What physical defect primarily causes mechanical quadrature error in a DRIE-etched gyroscope?",
        options: [
          "Off-diagonal spring stiffness k_xy from slightly non-vertical etched sidewalls",
          "Excessive vacuum inside the package",
          "Zero drive amplitude",
          "High CMOS supply voltage",
        ],
        correctIndex: 0,
        explanation: "Slanted sidewalls couple drive displacement directly into the sense axis.",
        wrongReason: "Vacuum improves Q and does not create k_xy coupling.",
        chapterRef: "Ch.9 Sec.9.2",
      },
    ],
    furtherExploration: "Continue to Chapter 10 for wafer-level vacuum packaging, getters, Allan variance, and IMU calibration.",
  },
  {
    id: "ch-10-mems-packaging-calibration-and-a",
    number: 10,
    title: "MEMS Packaging, Calibration and Applications",
    readingMinutes: 16,
    badgeTitle: "MEMS PACKAGING & TEST ENGINEER",
    introduction: {
      overview:
        "MEMS packaging accounts for 50–80% of unit cost because microstructures must stay mechanically free inside hermetic vacuum cavities while isolated from plastic-mold thermal stress.",
      whyItMatters:
        "Wafer-level capping protects beams before dicing, thin-film getters sustain millitorr vacuum, and multi-position tumble calibration removes raw mechanical offsets.",
      realWorldConnection:
        "Chip-scale MEMS timing oscillators and calibrated 6-axis drone/AR IMUs rely on wafer-level hermetic capping and NVM trim.",
      prerequisites: "Course 15 Chapter 9 gyroscopes.",
    },
    prerequisiteBridge:
      "Completes the MEMS lifecycle from wafer-level hermetic bonding and NEG getters through Allan Variance drift analysis and 6-position calibration.",
    equationIds: ["MEMS-PKG-001"],
    labPredictionPrompt:
      "Extract zero-g bias b_0 and scale-factor correction k_s from a ±1g tumble reading a_+ = +1.032 g and a_- = −0.988 g.",
    references: [
      "Senturia, S. D., Microsystem Design, Springer.",
      "IEEE Std 952, Allan Variance Methodology for Inertial Sensors.",
    ],
    learningObjectives: [
      "Compare anodic, glass-frit, and eutectic wafer-level bonding for hermetic capping.",
      "Explain how non-evaporable getters (NEGs) preserve millitorr cavity vacuum.",
      "Read Angle Random Walk (−1/2 slope) and Bias Instability (valley floor) from an Allan Deviation plot.",
      "Compute offset and scale-factor trim from ±1g gravity tumble measurements.",
    ],
    foundationalConcepts: [
      "Wafer-level capping MUST precede dicing to protect suspended beams from saw water jets.",
      "Thin-film Ti/Zr/V getters chemisorb outgassed H₂O/H₂/N₂ inside sealed cavities.",
      "Allan Deviation σ(τ): −1/2 slope = ARW, flat valley = Bias Instability.",
    ],
    detailedTheory: [
      {
        heading: "Wafer-Level Hermetic Capping and Stress Isolation",
        body: "Cap wafers bond via anodic, glass-frit, or eutectic seals before dicing. Activated NEG films maintain <10 mTorr vacuum, while soft elastomeric die-attach and single-anchor islands isolate PCB CTE warpage from the MEMS sense gaps.",
        assumptions: "Hermetic seal integrity and thermal getter activation.",
      },
      {
        heading: "Allan Variance and Multi-Position Calibration",
        body: "Allan Deviation σ(τ) separates short-term white noise (−1/2 slope) from minimum Bias Instability (0-slope valley). Factory ±1g tumble and rate-table tests program NVM coefficients for offset, scale factor, and cross-axis matrix M.",
      },
    ],
    diagram: {
      kind: "mems-beam",
      caption: "Figure 10.1 — Wafer-level hermetic MEMS cap with NEG getter, stress-relief anchor, and ASIC stack.",
    },
    equations: [
      {
        label: "3-Axis Linear Calibration Model",
        latex: "\\mathbf{a}_{\\text{cal}} = \\mathbf{M}\\,(\\mathbf{a}_{\\text{raw}} - \\mathbf{b}_0 - \\mathbf{b}_T(T))",
        variables: [
          { symbol: "a_raw, a_cal", meaning: "Raw and calibrated 3-axis vectors", unit: "g or m/s²" },
          { symbol: "b_0, b_T(T)", meaning: "Zero-g offset and thermal drift", unit: "g or m/s²" },
          { symbol: "M", meaning: "3×3 scale-factor and misalignment matrix", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute midpoint b_0 = (a_+ + a_-)/2.",
      "Compute scale factor correction k_s = 2.000 / (a_+ − a_-).",
    ],
    workedExample: {
      title: "Offset and Scale Factor from ±1g Tumble Calibration",
      given: "a_+ = +1.032 g (true +1.000 g), a_- = −0.988 g (true −1.000 g).",
      required: "Zero-g bias b_0 and scale-factor correction k_s.",
      formulaLatex: "b_0 = \\frac{a_+ + a_-}{2}, \\qquad k_s = \\frac{2.000}{a_+ - a_-}",
      substitution: "b_0 = (1.032 − 0.988)/2 = +0.022 g; span = 1.032 − (−0.988) = 2.020 g",
      calculation: "k_s = 2.000 / 2.020 = 0.9901",
      finalAnswer: "b_0 = +22 mg; k_s = 0.9901",
      interpretation: "Flipping ±1g separates offset from gain error cleanly using Earth's gravity.",
    },
    applications: [
      "Chip-scale vacuum-packaged MEMS oscillators.",
      "Factory-trimmed 6-axis IMUs for drones and AR/VR.",
    ],
    commonMistakes: [
      "Overmolding an uncapped MEMS die in rigid epoxy.",
      "Evaluating Allan Deviation at one fixed τ instead of locating the valley floor.",
    ],
    summary: [
      "Wafer-level hermetic capping and getters protect and evacuate MEMS cavities before dicing.",
      "Allan variance and ±1g tumble calibration deliver low-drift, orthogonally trimmed inertial outputs.",
    ],
    knowledgeCheck: [
      {
        id: "q-15-10-1",
        type: "conceptual",
        prompt: "Why must MEMS wafers be capped at the wafer level BEFORE dicing?",
        options: [
          "Dicing-saw water jets and silicon slurry would break or contaminate exposed suspended microstructures",
          "Dicing blades cannot cut uncapped silicon",
          "Capping increases wafer thickness for CMOS",
          "Getters only work in open air",
        ],
        correctIndex: 0,
        explanation: "High-pressure cooling water during sawing destroys fragile cantilevers and induces stiction.",
        wrongReason: "Dicing blades cut silicon easily; the hazard is mechanical shock and slurry.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-15-10-2",
        type: "numerical",
        prompt: "An accelerometer reads +1.05 g at +1.00 g and −0.95 g at −1.00 g. What is its zero-g bias b_0?",
        options: ["+0.05 g", "−0.05 g", "+1.00 g", "0.00 g"],
        correctIndex: 0,
        explanation: "b_0 = (1.05 + (−0.95))/2 = +0.05 g.",
        wrongReason: "Subtracting instead of averaging gives +1.00 g.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-15-10-3",
        type: "conceptual",
        prompt: "What is the purpose of a sputtered thin-film non-evaporable getter (NEG) inside a sealed MEMS gyroscope cavity?",
        options: [
          "To chemically absorb outgassed molecules and maintain low-pressure vacuum over device lifetime",
          "To increase squeeze-film air damping",
          "To conduct electrical current across the glass cap",
          "To lower the silicon melting point",
        ],
        correctIndex: 0,
        explanation: "Activated NEG films chemisorb H₂O, CO, and H₂ released from cavity walls, preserving high Q.",
        wrongReason: "Getters reduce cavity pressure rather than increasing damping.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-15-10-4",
        type: "conceptual",
        prompt: "On an Allan Deviation log-log plot σ(τ) vs. τ, which feature represents the gyroscope's Bias Instability?",
        options: [
          "The minimum flat valley (0 slope)",
          "The initial −1/2 slope at short τ",
          "The +1 slope at very long τ",
          "The y-intercept at τ = 0",
        ],
        correctIndex: 0,
        explanation: "The minimum valley of σ(τ) quantifies Bias Instability (in °/hr).",
        wrongReason: "The −1/2 slope represents white Angle Random Walk.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-15-10-5",
        type: "application",
        prompt: "Why are soft elastomeric die-attach adhesives and single-anchor stress-relief frames used when mounting MEMS dies?",
        options: [
          "To isolate PCB/plastic-package thermal expansion warping from distorting the MEMS spring gap",
          "To maximize mechanical shock transmission",
          "To eliminate electrical grounding",
          "To increase parasitic capacitance",
        ],
        correctIndex: 0,
        explanation: "Package warpage creates asymmetric gap shifts that appear as large zero-g thermal drift.",
        wrongReason: "Soft die attach isolates stress rather than transmitting shock.",
        chapterRef: "Ch.10 Sec.10.1",
      },
    ],
    furtherExploration: "Open LAB-15: MEMS Engineering to simulate microcantilever resonance, pull-in voltage, and capacitive sensing.",
  },
];
