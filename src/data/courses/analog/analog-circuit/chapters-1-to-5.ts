import { ChapterContent } from "@/types/learning";

export const ANALOG_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-electrical-circuit-fundamentals",
    number: 1,
    title: "Electrical Circuit Fundamentals",
    readingMinutes: 15,
    badgeTitle: "NODAL & THEVENIN ANALYST",
    introduction: {
      overview:
        "Lumped-element analog circuit analysis rests on two topological conservation laws—Kirchhoff's Current Law (charge conservation) and Kirchhoff's Voltage Law (energy conservation)—enabling arbitrary linear networks to collapse into two-element Thevenin or Norton equivalents.",
      whyItMatters:
        "Sensors, battery supplies, and amplifier outputs all exhibit nonzero internal impedance; matching loads cleanly without collapsing voltage rails requires Thevenin modeling.",
      realWorldConnection:
        "Every microphone preamp, Wheatstone bridge sensor, and RF 50 Ω transmission feed models source loading through Thevenin equivalent voltage V_th and resistance R_th.",
      prerequisites: "Basic Ohm's law (V = I·R) and linear algebra (2×2 systems).",
    },
    prerequisiteBridge:
      "Establishes VOLT FORGE's foundational lumped-element network framework for School C (Analog & Electronics), keeping circuit analysis distinct from semiconductor drift-diffusion in LAB-02.",
    equationIds: ["ANA-THEV-001"],
    labPredictionPrompt:
      "Determine what load resistor R_L draws the maximum possible continuous power from a sensor modeled by V_th = 9.0 V and R_th = 3.0 kΩ.",
    learningObjectives: [
      "Apply KCL at circuit nodes and KVL around closed loops under the lumped-element assumption (λ ≫ circuit size).",
      "Formulate systematic Nodal Analysis equations using conductance matrices.",
      "Reduce any linear two-terminal resistive network into its Thevenin (V_th, R_th) and Norton (I_N, R_th) equivalents.",
      "Apply the Maximum Power Transfer Theorem P_max = V_th² / (4 R_th) when R_L = R_th.",
    ],
    foundationalConcepts: [
      "Kirchhoff's Laws: ∑I_entering = ∑I_leaving at any node (KCL); algebraic voltage drops around any closed loop sum to zero (KVL).",
      "Thevenin Equivalence: any linear resistive one-port behaves identically at its terminals to an open-circuit voltage V_th in series with passive equivalent resistance R_th.",
      "Voltage Efficiency vs. Maximum Power Transfer: R_L = R_th extracts maximum absolute power (50% efficiency), whereas precision voltage sensing picks R_L ≫ R_th.",
    ],
    detailedTheory: [
      {
        heading: "Nodal Analysis and Source Superposition",
        body: "Selecting a reference ground node (0 V) leaves N − 1 independent node voltages. Writing KCL ∑(V_node − V_neighbor)/R = I_in at each non-reference node transforms schematic topology into linear matrix G·v = i. Superposition proves equally powerful: because linear resistors obey scaling and additivity, individual independent sources can be analyzed separately (zeroing other voltage sources as shorts and current sources as opens) before summing responses—though NEVER superpose power directly since P = I²R is quadratic!",
        assumptions: "Linear time-invariant lumped resistors and independent DC/AC sources.",
      },
      {
        heading: "Thevenin Reduction and Maximum Power Transfer",
        body: "To find V_th, measure open-circuit terminal voltage with load disconnected. To find R_th (for networks with independent sources only), deactivate voltage sources (short) and current sources (open) and compute equivalent resistance looking into the port—or divide V_th / I_sc cleanly even when dependent sources exist. Connecting load R_L delivers power P_L = R_L · [V_th / (R_th + R_L)]², whose derivative dP_L/dR_L equals zero strictly at R_L = R_th.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 1.1 — Resistive voltage divider network collapsed into series Thevenin source (V_th, R_th) driving variable load R_L.",
    },
    equations: [
      {
        label: "Thevenin Port Equivalence & Maximum Power Transfer",
        latex: "V_{\\text{th}} = V_{oc}, \\qquad R_{\\text{th}} = \\frac{V_{oc}}{I_{sc}}, \\qquad P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} \\;(\\text{at } R_L = R_{\\text{th}})",
        variables: [
          { symbol: "V_{\\text{th}}", meaning: "Open-circuit Thevenin voltage", unit: "V" },
          { symbol: "R_{\\text{th}}", meaning: "Equivalent output port resistance", unit: "Ω" },
          { symbol: "P_{\\max}", meaning: "Maximum deliverable load power", unit: "W" },
        ],
      },
    ],
    derivationSteps: [
      "Express load power P_L(R_L) = V_th² R_L / (R_th + R_L)².",
      "Differentiate dP_L / dR_L = V_th² [(R_th + R_L)² − 2 R_L (R_th + R_L)] / (R_th + R_L)⁴ = 0.",
      "Cancel nonzero factors leaving R_th + R_L − 2 R_L = 0 → R_L = R_th, giving P_max = V_th² / (4 R_th).",
    ],
    workedExample: {
      title: "Thevenin Reduction & Load Power Optimization",
      given: "A 12.0 V DC source feeds a resistor divider with series R_1 = 4.0 kΩ and shunt R_2 = 12.0 kΩ to ground across the output port.",
      required: "Thevenin equivalent (V_th, R_th), optimal matched load R_L, and maximum deliverable power P_max.",
      formulaLatex: "V_{\\text{th}} = 12.0 \\frac{12}{4 + 12}, \\qquad R_{\\text{th}} = R_1 \\parallel R_2, \\qquad P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}",
      substitution: "V_th = 12.0 × (12/16) = 9.0 V;  R_th = (4 × 12) / (4 + 12) = 48 / 16 = 3.0 kΩ",
      calculation: "Optimal R_L = R_th = 3.0 kΩ;  P_max = (9.0)² / (4 × 3000) = 81 / 12000 = 0.00675 W",
      finalAnswer: "V_th = 9.0 V,  R_th = 3.0 kΩ,  P_max = 6.75 mW (at R_L = 3.0 kΩ)",
      interpretation:
        "Even though the source is 12 V, loading the divider draws current through R_1, capping maximum extracted load power at 6.75 mW (with equal 6.75 mW dissipated internally).",
    },
    applications: [
      "Voltage-sensing ADCs require input impedance ≥ 100× R_th so loading error stays under 1%.",
      "Solar PV Maximum Power Point Trackers (MPPT) dynamically match converter input impedance to panel internal slope impedance.",
    ],
    commonMistakes: [
      "Applying Superposition directly to calculate total resistor power P = P_1 + P_2 instead of finding total current/voltage first.",
      "Zeroing a voltage source by making it an open circuit instead of a short circuit when finding R_th.",
    ],
    summary: [
      "KCL and KVL reduce arbitrary linear circuits to nodal matrices or clean two-element Thevenin/Norton equivalents.",
      "Maximum load power transfer occurs at R_L = R_th (50% efficiency), whereas voltage transfer maximizes as R_L → ∞.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch1-q1",
        type: "numerical",
        prompt: "A sensor has V_th = 5.0 V and R_th = 500 Ω. What maximum power can be delivered to a matched load R_L = 500 Ω?",
        options: ["12.5 mW", "25.0 mW", "50.0 mW"],
        correctIndex: 0,
        explanation: "P_max = V_th² / (4 R_th) = 25 / (4 × 500) = 25 / 2000 = 12.5 mW.",
        wrongReason: "Include the factor of 4 in the denominator (half voltage across R_L yields (V_th/2)² / R_th).",
        chapterRef: "ch-01-electrical-circuit-fundamentals",
      },
      {
        id: "ana-ch1-q2",
        type: "conceptual",
        prompt: "When computing passive Thevenin resistance R_th by deactivating independent sources, how should an independent ideal current source be treated?",
        options: ["Replaced with an open circuit (0 A)", "Replaced with a short circuit (0 V)", "Left active at half current"],
        correctIndex: 0,
        explanation: "Zero current corresponds to an open circuit, whereas zero voltage (voltage source) corresponds to a short circuit.",
        wrongReason: "Voltage source → short (0 V); current source → open (0 A).",
        chapterRef: "ch-01-electrical-circuit-fundamentals",
      },
      {
        id: "ana-ch1-q3",
        type: "mcq",
        prompt: "At maximum power transfer (R_L = R_th) with a fixed Thevenin source, what is the power efficiency delivered to the load (P_L / P_total)?",
        options: ["50%", "100%", "25%"],
        correctIndex: 0,
        explanation: "Half the total power heats R_th and half reaches R_L (which is why power grids avoid impedance matching!).",
        wrongReason: "Because I flows equally through R_th and R_L = R_th, losses equal output power.",
        chapterRef: "ch-01-electrical-circuit-fundamentals",
      },
      {
        id: "ana-ch1-q4",
        type: "conceptual",
        prompt: "Why is Superposition INVALID for summing power dissipated in a resistor from two separate AC/DC sources?",
        options: [
          "Power depends quadratically on voltage/current (P = V²/R), whereas superposition applies only to linear variables (V and I)",
          "Resistors become capacitors under superposition",
          "KCL fails when two sources exist",
        ],
        correctIndex: 0,
        explanation: "(V_1 + V_2)² ≠ V_1² + V_2² whenever cross-term 2 V_1 V_2 ≠ 0.",
        wrongReason: "Superpose voltages or currents first, then compute P = V_total² / R once.",
        chapterRef: "ch-01-electrical-circuit-fundamentals",
      },
      {
        id: "ana-ch1-q5",
        type: "application",
        prompt: "To measure the true open-circuit voltage of a pH probe (R_th = 1 MΩ) with < 1% loading drop, what minimum input impedance must the amplifier have?",
        options: ["≥ 99 MΩ", "1 MΩ", "10 kΩ"],
        correctIndex: 0,
        explanation: "V_meas / V_th = R_in / (R_in + R_th) ≥ 0.99 requires R_in ≥ 99 R_th = 99 MΩ.",
        wrongReason: "A 1 MΩ load drops voltage to 50% (50% measurement error!).",
        chapterRef: "ch-01-electrical-circuit-fundamentals",
      },
    ],
    references: [
      "Alexander, C. K., & Sadiku, M. N. O. Fundamentals of Electric Circuits.",
      "Nilsson, J. W., & Riedel, S. A. Electric Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 2 to add energy-storing dynamic elements: capacitors and inductors.",
  },
  {
    id: "ch-02-resistors-capacitors-and-inducto",
    number: 2,
    title: "Resistors, Capacitors and Inductors",
    readingMinutes: 15,
    badgeTitle: "REACTIVE COMPONENT SPECIALIST",
    introduction: {
      overview:
        "While resistors dissipate energy instantaneously as Joule heat, capacitors store energy in electric fields (resisting instantaneous voltage jumps) and inductors store energy in magnetic fields (resisting instantaneous current jumps).",
      whyItMatters:
        "Every filter cutoff, power-supply decoupling network, and switching voltage spike originates from finite capacitor dv/dt and inductor L(di/dt) energy inertia.",
      realWorldConnection:
        "Interrupting current abruptly through even a tiny 100 nH PCB trace inductance creates high-voltage inductive kickback spikes that can destroy un-clamped switches.",
      prerequisites: "Chapter 1 KVL/KCL and basic calculus derivatives/integrals.",
    },
    prerequisiteBridge:
      "Expands Chapter 1's memoryless resistive networks into time-differential constitutive laws and lossless reactive energy storage.",
    equationIds: ["ANA-REAC-001"],
    labPredictionPrompt:
      "Predict the voltage spike across a 2.2 mH relay coil if current changes smoothly at 500 A/s—and what happens if a switch tries to force di/dt → ∞.",
    learningObjectives: [
      "Apply capacitor i_C = C (dv_C/dt) and inductor v_L = L (di_L/dt) constitutive laws cleanly.",
      "State continuity rules: capacitor voltage v_C(t) and inductor current i_L(t) cannot jump instantaneously under finite sources.",
      "Combine series/parallel capacitors and inductors properly (noting opposite combination rules to resistors).",
      "Compute stored electrostatic energy E_C = ½ C V² and magnetostatic energy E_L = ½ L I².",
    ],
    foundationalConcepts: [
      "Capacitor Voltage Continuity: jumping v_C by ΔV in Δt → 0 would require infinite impulse current i = C(ΔV/Δt); in DC steady state, ideal capacitors act as open circuits (dv/dt = 0 → i = 0).",
      "Inductor Current Continuity: jumping i_L instantaneously generates destructive infinite voltage v_L = L(di/dt); in DC steady state, ideal inductors act as zero-ohm shorts (di/dt = 0 → v_L = 0).",
      "Opposite Combination Algebra: parallel capacitors add (C_eq = C_1 + C_2), whereas series inductors add (L_eq = L_1 + L_2).",
    ],
    detailedTheory: [
      {
        heading: "Differential Constitutive Equations and DC Steady State",
        body: "For a parallel-plate dielectric capacitor of area A, spacing d, and permittivity ε, capacitance C = εA/d links stored charge q = C·v_C. Differentiating yields i_C(t) = C (dv_C/dt). Dually, coiled turns N wrapping magnetic core reluctance ℛ give inductance L = N²/ℛ linking flux linkage λ = L·i_L, so Faraday induction yields v_L(t) = L (di_L/dt). Under unchanging DC steady state, derivatives vanish: capacitors draw zero current (open circuit) and inductors drop zero voltage (short circuit).",
        assumptions: "Ideal lossless linear time-invariant C and L (neglecting real component ESR, winding DCR, and self-resonance).",
      },
      {
        heading: "Energy Storage and Inductive Flyback Protection",
        body: "Integrating instantaneous power p(t) = v·i over charging yields E_C = ∫ C v dv = ½ C V² and E_L = ∫ L i di = ½ L I². Because stored magnetic energy cannot vanish instantaneously when a MOSFET opens an inductive motor or relay load, inductor current forces whatever high voltage is needed to push through stray air/junction breakdown unless a parallel freewheeling flyback diode provides a safe circulating loop.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 2.1 — Differential i-v behavior and stored electric/magnetic field energy of ideal C and L elements.",
    },
    equations: [
      {
        label: "Reactive i-v Laws & Stored Energy",
        latex: "i_C = C\\frac{dv_C}{dt}, \\quad E_C = \\frac{1}{2}CV^2, \\qquad v_L = L\\frac{di_L}{dt}, \\quad E_L = \\frac{1}{2}LI^2",
        variables: [
          { symbol: "C", meaning: "Capacitance", unit: "F" },
          { symbol: "L", meaning: "Inductance", unit: "H" },
          { symbol: "E_C, E_L", meaning: "Stored electrostatic and magnetic energy", unit: "J" },
        ],
      },
    ],
    derivationSteps: [
      "Multiply capacitor current by voltage: p_C(t) = v_C · C(dv_C/dt) = d/dt (½ C v_C²).",
      "Integrate from uncharged state v_C = 0 to V to obtain E_C = ½ C V².",
      "Perform dual integration on p_L(t) = i_L · L(di_L/dt) to obtain E_L = ½ L I².",
    ],
    workedExample: {
      title: "Capacitor Bank Energy and Inductor Ramp Voltage",
      given: "A 470 µF electrolytic capacitor charges to 24.0 V; separately, a 2.2 mH power inductor carries a linear current ramp of +500 A/s up to I = 4.0 A.",
      required: "Stored capacitor energy E_C, inductor voltage v_L during the ramp, and peak stored magnetic energy E_L at 4.0 A.",
      formulaLatex: "E_C = \\frac{1}{2} C V^2, \\qquad v_L = L\\frac{di_L}{dt}, \\qquad E_L = \\frac{1}{2} L I^2",
      substitution: "E_C = 0.5 × (470×10⁻⁶) × (24)²;  v_L = (2.2×10⁻³) × 500;  E_L = 0.5 × (2.2×10⁻³) × (4.0)²",
      calculation: "E_C = 0.5 × 470×10⁻⁶ × 576 = 0.1354 J (135.4 mJ);  v_L = 1.10 V;  E_L = 0.0176 J (17.6 mJ)",
      finalAnswer: "E_C = 135.4 mJ,  v_L = 1.10 V,  E_L = 17.6 mJ",
      interpretation:
        "During constant-slope current ramping, the inductor sustains a flat 1.10 V potential while accumulating 17.6 mJ in its magnetic core.",
    },
    applications: [
      "Flyback/freewheeling diodes clamp negative inductive spikes whenever solenoids or DC motors turn off.",
      "DC-blocking coupling capacitors isolate stage DC bias points while passing AC audio/RF signals freely.",
    ],
    commonMistakes: [
      "Using parallel resistance formula R1 || R2 to compute parallel capacitors instead of adding C1 + C2.",
      "Treating an inductor as an open circuit at DC steady state instead of a short circuit.",
    ],
    summary: [
      "Capacitors oppose sudden voltage changes and become open circuits at DC steady state.",
      "Inductors oppose sudden current changes and become short circuits at DC steady state.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch2-q1",
        type: "numerical",
        prompt: "What current flows into a 10 µF capacitor if voltage across it rises linearly at 50 V/ms (50,000 V/s)?",
        options: ["0.50 A", "5.0 A", "0.05 A"],
        correctIndex: 0,
        explanation: "i_C = C (dv/dt) = (10 × 10⁻⁶ F) × (50,000 V/s) = 0.50 A.",
        wrongReason: "Convert both µF to F and ms to seconds consistently.",
        chapterRef: "ch-02-resistors-capacitors-and-inducto",
      },
      {
        id: "ana-ch2-q2",
        type: "conceptual",
        prompt: "Which variable CANNOT jump instantaneously in an ordinary lumped circuit containing finite resistances and sources?",
        options: [
          "Inductor current i_L and capacitor voltage v_C",
          "Capacitor current i_C and resistor voltage v_R",
          "Inductor voltage v_L",
        ],
        correctIndex: 0,
        explanation: "v_C and i_L are continuous state variables storing physical energy; resistor voltage, i_C, and v_L CAN jump instantaneously.",
        wrongReason: "State variables (v_C, i_L) enforce continuity across t = 0⁻ → 0⁺.",
        chapterRef: "ch-02-resistors-capacitors-and-inducto",
      },
      {
        id: "ana-ch2-q3",
        type: "numerical",
        prompt: "Two 10 µF capacitors connected in SERIES yield what equivalent total capacitance?",
        options: ["5.0 µF", "20.0 µF", "10.0 µF"],
        correctIndex: 0,
        explanation: "Series capacitors combine reciprocally like parallel resistors: (10 × 10)/(10 + 10) = 5.0 µF.",
        wrongReason: "Parallel capacitors add to 20 µF; series capacitors halve.",
        chapterRef: "ch-02-resistors-capacitors-and-inducto",
      },
      {
        id: "ana-ch2-q4",
        type: "mcq",
        prompt: "Why does opening a mechanical switch carrying DC current through an un-clamped inductor cause severe arcing across the switch contacts?",
        options: [
          "Sudden drop di/dt → −∞ produces a massive voltage spike v_L = L(di/dt) ionizing the air gap",
          "Capacitors release infinite charge instantaneously",
          "Copper turns into an insulator",
        ],
        correctIndex: 0,
        explanation: "Magnetic energy ½ L I² forces voltage arbitrarily high across the opening gap to keep current flowing momentarily.",
        wrongReason: "Always provide a flyback diode or RC snubber path across switched inductive loads.",
        chapterRef: "ch-02-resistors-capacitors-and-inducto",
      },
      {
        id: "ana-ch2-q5",
        type: "application",
        prompt: "After a DC circuit containing resistors, capacitors, and inductors settles completely for many seconds (DC steady state), how do ideal C and L act?",
        options: [
          "Capacitor acts as an open circuit; inductor acts as a short circuit",
          "Both act as open circuits",
          "Capacitor acts as a short circuit; inductor acts as an open circuit",
        ],
        correctIndex: 0,
        explanation: "At DC steady state dv/dt = 0 (i_C = 0 → open) and di/dt = 0 (v_L = 0 → short).",
        wrongReason: "Remember i_C = C(dv/dt) and v_L = L(di/dt) at zero frequency.",
        chapterRef: "ch-02-resistors-capacitors-and-inducto",
      },
    ],
    references: [
      "Alexander, C. K., & Sadiku, M. N. O. Fundamentals of Electric Circuits.",
      "Horowitz, P., & Hill, W. The Art of Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 3 to pair resistors with single capacitors or inductors and solve first-order time constants and cutoff frequencies.",
  },
  {
    id: "ch-03-first-order-rc-and-rl-circuits",
    number: 3,
    title: "First-Order RC and RL Circuits",
    readingMinutes: 15,
    badgeTitle: "FIRST-ORDER FILTER ANALYST",
    introduction: {
      overview:
        "Combining any resistive Thevenin network with one capacitor (RC) or one inductor (RL) yields a first-order linear differential equation characterized by a single universal time constant τ and single-pole frequency corner f_c.",
      whyItMatters:
        "RC time constants govern microcontroller reset timers, low-pass anti-aliasing filters, and on-chip gate interconnects, while RL time constants shape motor/relay response.",
      realWorldConnection:
        "Every ADC input pin sits behind a passive RC kick-back filter sized to pass signal frequencies cleanly below f_c while attenuating high-frequency switching noise.",
      prerequisites: "Chapter 1 Thevenin resistance R_th and Chapter 2 C/L constitutive equations.",
    },
    prerequisiteBridge:
      "Joins Chapter 1 R_th with Chapter 2 single storage elements to derive characteristic time constants τ = R_th·C and τ = L/R_th plus −3 dB frequency filtering.",
    equationIds: ["ANA-RC-001"],
    labPredictionPrompt:
      "Compare the −3 dB low-pass cutoff frequency f_c if resistance doubles from 3.3 kΩ to 6.6 kΩ while capacitance stays fixed at 22 nF.",
    learningObjectives: [
      "Calculate equivalent time constant τ = R_th · C (RC) and τ = L / R_th (RL) from arbitrary resistor networks.",
      "Explain why −3 dB attenuation corresponds to 1/√2 ≈ 0.7071 in voltage amplitude and 0.50 in power.",
      "Distinguish RC low-pass (output across C) vs. RC high-pass (output across R) topologies.",
      "Derive natural decay waveforms x(t) = x(0)·exp(−t/τ) from homogeneous differential equations.",
    ],
    foundationalConcepts: [
      "Thevenin Time Constant: replace everything connected to the capacitor/inductor (sources zeroed) by R_th to find τ = R_th C or τ = L / R_th instantly.",
      "−3 dB Cutoff Frequency (f_c = 1 / (2π R C) = 1 / (2π τ)): frequency where capacitive reactance magnitude |X_C| = 1/(ωC) equals R, splitting voltage 1/√2 and cutting signal power cleanly in half.",
      "20 dB/decade Roll-off: well past f_c, an RC low-pass filter attenuates amplitude linearly as 1/f (−20 dB per 10× frequency increase).",
    ],
    detailedTheory: [
      {
        heading: "Time-Domain First-Order ODE and Natural Decay",
        body: "Applying KCL to a source-free parallel RC loop gives C(dv/dt) + v/R_th = 0, whose unique exponential solution is v(t) = V_0 exp(−t / τ) with τ = R_th C. At t = τ, voltage decays to e⁻¹ ≈ 36.8% of initial value; after 5τ, less than 0.67% remains. Dually, in a source-free RL loop, L(di/dt) + R_th i = 0 yields i(t) = I_0 exp(−t / τ) with τ = L / R_th.",
        assumptions: "Single independent energy storage element (multiple parallel/series C combined into one equivalent C_eq).",
      },
      {
        heading: "Sinusoidal Filtering: Low-Pass vs. High-Pass",
        body: "Using phasor impedance Z_C = 1 / (jωC), an RC voltage divider with output across C gives H(jω) = 1 / (1 + j ω R C). At ω_c = 1/(R C), real and imaginary parts tie in magnitude: |H(jω_c)| = 1 / √(1 + 1) = 1/√2 = 0.7071 (−3.01 dB) and phase lags by −45°. Swapping R and C places the output across R, yielding high-pass H_HP(jω) = j(ω/ω_c) / (1 + j ω/ω_c).",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 3.1 — RC low-pass topology showing exponential discharge τ = RC and frequency-domain −3 dB corner f_c.",
    },
    equations: [
      {
        label: "First-Order Time Constants & RC Cutoff Frequency",
        latex: "\\tau_{RC} = R_{\\text{th}} C, \\qquad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}, \\qquad f_c = \\frac{1}{2\\pi R C}",
        variables: [
          { symbol: "τ_{RC}, τ_{RL}", meaning: "Exponential decay/rise time constant", unit: "s" },
          { symbol: "R_{\\text{th}}", meaning: "Thevenin resistance seen by storage element", unit: "Ω" },
          { symbol: "f_c", meaning: "−3 dB half-power cutoff frequency", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Find R_th across capacitor/inductor terminals with independent sources turned off to compute τ.",
      "Write voltage divider ratio across C in frequency domain: H(jω) = (1/(jωC)) / (R + 1/(jωC)) = 1 / (1 + jωRC).",
      "Set |H(jω_c)| = 1/√2 → ω_c RC = 1 → f_c = 1 / (2π R C).",
    ],
    workedExample: {
      title: "Passive RC Anti-Aliasing Low-Pass Filter Design Check",
      given: "An ADC anti-aliasing front-end uses series resistor R = 3.30 kΩ and shunt capacitor C = 22.0 nF.",
      required: "Circuit time constant τ and −3 dB cutoff frequency f_c.",
      formulaLatex: "\\tau = R C, \\qquad f_c = \\frac{1}{2\\pi R C}",
      substitution: "τ = (3.30 × 10³ Ω) × (22.0 × 10⁻⁹ F);  f_c = 1 / (2π × τ)",
      calculation: "τ = 7.26 × 10⁻⁵ s = 72.6 µs;  f_c = 1 / (2π × 72.6×10⁻⁶) = 2192.1 Hz",
      finalAnswer: "τ = 72.6 µs,  f_c = 2.19 kHz",
      interpretation:
        "Signals up to ~200 Hz pass essentially untouched, 2.19 kHz drops by −3 dB (0.707× amplitude), and 21.9 kHz noise attenuates by −20 dB (10× reduction).",
    },
    applications: [
      "Switch debouncing pairs a 10 kΩ pull-up with 100 nF (τ = 1 ms) so mechanical contact chatter never falsely triggers edge-interrupts.",
      "Interconnect RC delay in VLSI chips obeys the exact same τ = R C scaling (Chapter 2 of Course 04).",
    ],
    commonMistakes: [
      "Forgetting the 2π factor when converting angular cutoff ω_c = 1/(RC) rad/s to Hertz f_c = 1/(2πRC).",
      "Using only one resistor instead of Thevenin parallel combination R1 || R2 when finding τ in resistor-divider circuits.",
    ],
    summary: [
      "Single-storage circuits relax exponentially with time constant τ = R_th C (RC) or L / R_th (RL).",
      "Half-power −3 dB cutoff sits at ω_c = 1/τ, where capacitive/inductive reactance equals R.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch3-q1",
        type: "numerical",
        prompt: "What is the time constant τ of an RL circuit having L = 150 mH and R_th = 30 Ω?",
        options: ["5.0 ms", "4.5 s", "200 ms"],
        correctIndex: 0,
        explanation: "τ_RL = L / R_th = 0.150 H / 30 Ω = 0.005 s = 5.0 ms.",
        wrongReason: "Remember τ_RL = L / R, NOT L × R.",
        chapterRef: "ch-03-first-order-rc-and-rl-circuits",
      },
      {
        id: "ana-ch3-q2",
        type: "conceptual",
        prompt: "At the −3 dB cutoff frequency f_c of an RC low-pass filter, what fraction of input power reaches a resistive load (power ratio) and what is voltage amplitude ratio?",
        options: [
          "50% power (1/2) and ~70.7% voltage (1/√2)",
          "70.7% power and 50% voltage",
          "30% voltage and 30% power",
        ],
        correctIndex: 0,
        explanation: "10 log10(0.5) = −3.01 dB in power, matching 20 log10(1/√2) = −3.01 dB in voltage.",
        wrongReason: "Power scales as voltage squared.",
        chapterRef: "ch-03-first-order-rc-and-rl-circuits",
      },
      {
        id: "ana-ch3-q3",
        type: "numerical",
        prompt: "If an RC circuit has f_c = 1.0 kHz and you want to shift f_c up to 4.0 kHz without changing R, how should C change?",
        options: ["Quarter C (C / 4)", "Quadruple C (4 C)", "Halve C (C / 2)"],
        correctIndex: 0,
        explanation: "Since f_c = 1/(2π R C), increasing f_c by 4× requires dividing C by 4.",
        wrongReason: "Cutoff frequency is inversely proportional to R·C.",
        chapterRef: "ch-03-first-order-rc-and-rl-circuits",
      },
      {
        id: "ana-ch3-q4",
        type: "mcq",
        prompt: "After how many time constants (t = N·τ) has a natural RC decay dropped below 1% of its starting voltage?",
        options: ["~4.6τ (commonly rounded to 5τ = 0.67%)", "1.0τ", "2.0τ"],
        correctIndex: 0,
        explanation: "exp(−4.605) = 0.01 (1%); 5τ leaves exp(−5) = 0.0067 (0.67%).",
        wrongReason: "1τ leaves 36.8% and 2τ leaves 13.5%.",
        chapterRef: "ch-03-first-order-rc-and-rl-circuits",
      },
      {
        id: "ana-ch3-q5",
        type: "application",
        prompt: "An RC circuit charges from a 5 V supply through R_1 = 2 kΩ while a parallel bleeder R_2 = 2 kΩ sits across the capacitor. What is the effective RC charging time constant?",
        options: ["(1 kΩ) · C", "(4 kΩ) · C", "(2 kΩ) · C"],
        correctIndex: 0,
        explanation: "With the 5 V supply zeroed (shorted to ground), the capacitor sees R_1 and R_2 in parallel: R_th = 2 kΩ || 2 kΩ = 1 kΩ.",
        wrongReason: "Always compute R_th across capacitor terminals rather than looking only at R_1.",
        chapterRef: "ch-03-first-order-rc-and-rl-circuits",
      },
    ],
    references: [
      "Alexander, C. K., & Sadiku, M. N. O. Fundamentals of Electric Circuits.",
      "Nilsson, J. W., & Riedel, S. A. Electric Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 4 to solve general complete step responses with nonzero initial conditions.",
  },
  {
    id: "ch-04-transient-response-and-time-const",
    number: 4,
    title: "Transient Response and Time Constants",
    readingMinutes: 16,
    badgeTitle: "TRANSIENT DYNAMICS ANALYST",
    introduction: {
      overview:
        "Real switching events rarely begin from completely empty zero-energy states. The universal complete first-order response formula seamlessly joins nonzero initial condition x(0⁺), final steady-state value x(∞), and time constant τ into one closed-form trajectory.",
      whyItMatters:
        "Designing power-on-reset timers, microcontroller comparator trip delays, and PWM ripple estimators relies on solving exact threshold-crossing times t_trip rather than just asymptotic limits.",
      realWorldConnection:
        "555 astable/monostable timers and brown-out supervisor chips measure precise voltage crossing intervals between 1/3 VCC and 2/3 VCC using the exact logarithmic step formula.",
      prerequisites: "Chapter 2 continuity of v_C/i_L and Chapter 3 Thevenin time constant τ.",
    },
    prerequisiteBridge:
      "Generalizes Chapter 3's zero-input decay into forced step transitions with arbitrary nonzero initial energy, plus exact inverse time-to-threshold solving.",
    equationIds: ["ANA-TRAN-001"],
    labPredictionPrompt:
      "Calculate how long it takes a capacitor starting at 2.0 V to charge up to a 9.0 V comparator trip threshold when driven toward 10.0 V with τ = 5.0 ms.",
    learningObjectives: [
      "Separate the complete response into initial state x(0⁺) (fixed by continuity at t = 0⁻), forced steady state x(∞), and transient decay.",
      "Write complete waveform equations for arbitrary step changes using x(t) = x(∞) + [x(0⁺) − x(∞)] e^(−t/τ).",
      "Invert exponential transients cleanly to solve exact comparator threshold-crossing times t_trip.",
      "Relate 10%–90% step rise time t_r = τ ln(9) ≈ 2.197 τ directly to −3 dB bandwidth f_c (t_r · f_c ≈ 0.35).",
    ],
    foundationalConcepts: [
      "Three-Anchor Recipe: ANY linear first-order transient requires finding strictly three numbers—x(0⁺) from t = 0⁻ continuity, x(∞) at DC steady state, and post-switch τ.",
      "Initial Slope Tangent: the initial rate of change (dx/dt)|_0 equals [x(∞) − x(0⁺)] / τ; projecting that tangent hits x(∞) cleanly at t = τ.",
      "Rise-Time Bandwidth Rule (t_r ≈ 0.35 / f_c): for first-order steps, 10%-to-90% rise time spans ln(0.9/0.1)·τ = 2.197 τ = 0.35 / f_c.",
    ],
    detailedTheory: [
      {
        heading: "Universal First-Order Step Solution",
        body: "Solving τ(dx/dt) + x(t) = x(∞) cleanly combines the homogeneous natural mode A e^(−t/τ) with constant particular solution x(∞). Applying continuity at t = 0⁺ sets x(0⁺) = x(∞) + A → A = x(0⁺) − x(∞), producing x(t) = x(∞) + [x(0⁺) − x(∞)] e^(−t/τ). This single equation governs every RC charging/discharging waveform and RL current ramp regardless of circuit complexity around it.",
        assumptions: "Step excitation switching at t = 0 with constant post-switch topology (t > 0).",
      },
      {
        heading: "Time-to-Threshold Inversion and Rise-Time Bandwidth",
        body: "Comparator timers and relaxation oscillators need the exact elapsed time t to reach threshold V_th. Rearranging gives exp(−t/τ) = [x(∞) − V_th] / [x(∞) − x(0⁺)], so t = τ ln([x(∞) − x(0⁺)] / [x(∞) − V_th]). Applying this to 10% and 90% step levels yields t_r = t_90 − t_10 = τ [ln(1/0.1) − ln(1/0.9)] = τ ln(9) ≈ 2.197 τ. Substituting τ = 1/(2π f_c) produces the classic oscilloscope rule of thumb: t_r ≈ 0.35 / f_c.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 4.1 — Nonzero initial step response x(t) transitioning from x(0⁺) toward x(∞) with tangent slope hitting x(∞) at t = τ.",
    },
    equations: [
      {
        label: "Complete First-Order Transient & Rise-Time Rule",
        latex: "x(t) = x(\\infty) + \\left[x(0^+) - x(\\infty)\\right] e^{-t/\\tau}, \\qquad t_r = \\tau \\ln(9) \\approx \\frac{0.35}{f_c}",
        variables: [
          { symbol: "x(0^+)", meaning: "State variable right after switch (equals x(0⁻))", unit: "V or A" },
          { symbol: "x(\\infty)", meaning: "Final post-switch DC steady state", unit: "V or A" },
          { symbol: "t_r", meaning: "10%-to-90% step rise time", unit: "s" },
        ],
      },
    ],
    derivationSteps: [
      "Sum particular steady-state solution x_p = x(∞) and homogeneous mode A e^(−t/τ).",
      "Substitute t = 0⁺ to find integration constant A = x(0⁺) − x(∞).",
      "Solve x(t_trip) = V_th algebraically by isolating exp(−t/τ) and taking natural log.",
    ],
    workedExample: {
      title: "Pre-Charged Capacitor Threshold Timing Calculation",
      given: "A capacitor starts at v_C(0⁻) = 2.0 V when a switch connects it to a 10.0 V Thevenin step source with τ = 5.00 ms.",
      required: "Voltage v_C(t) at t = 5.00 ms, and exact elapsed time t_trip for v_C(t) to reach a 9.00 V comparator threshold.",
      formulaLatex: "v_C(t) = 10.0 + (2.0 - 10.0)e^{-t/5\\text{ ms}}, \\qquad t_{\\text{trip}} = 5.00\\text{ ms} \\cdot \\ln\\!\\left(\\frac{10.0 - 2.0}{10.0 - 9.0}\\right)",
      substitution: "At 5 ms: v_C = 10.0 − 8.0 × exp(−1);  At 9 V: 10.0 − 8.0 exp(−t/5) = 9.0 → exp(−t/5) = 1.0/8.0",
      calculation: "v_C(5 ms) = 10.0 − 8.0(0.36788) = 7.057 V;  t_trip = 5.00 ms × ln(8) = 5.00 × 2.0794 = 10.40 ms",
      finalAnswer: "v_C(5 ms) = 7.06 V,  t_trip = 10.40 ms",
      interpretation:
        "Notice v_C(τ) = 7.06 V equals 2.0 + 0.632 × (10.0 − 2.0)—always stepping 63.2% of the remaining voltage gap during the first time constant.",
    },
    applications: [
      "Oscilloscope probe/front-end bandwidth verification estimates f_BW ≈ 0.35 / t_r directly from fast square-wave rise time.",
      "Soft-start circuits slow DC rail slew rates deliberately via RC ramp timers to cap capacitor inrush current spikes.",
    ],
    commonMistakes: [
      "Using V_final × (1 − exp(−t/τ)) blindly even when initial voltage v_C(0) ≠ 0.",
      "Evaluating R_th from the pre-switch topology instead of the post-switch (t > 0) topology.",
    ],
    summary: [
      "Any single-storage linear step response follows x(t) = x(∞) + [x(0⁺) − x(∞)] exp(−t/τ) using post-switch R_th.",
      "Bandwidth and 10%–90% step rise time obey t_r · f_c ≈ 0.35 cleanly for single-pole networks.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch4-q1",
        type: "numerical",
        prompt: "An amplifier shows a single-pole 10%–90% step rise time of 7.0 ns on an oscilloscope. Estimate its −3 dB bandwidth.",
        options: ["~50 MHz", "~143 MHz", "~35 MHz"],
        correctIndex: 0,
        explanation: "f_c ≈ 0.35 / t_r = 0.35 / (7.0 × 10⁻⁹ s) = 50 MHz.",
        wrongReason: "Divide 0.35 by rise time in seconds.",
        chapterRef: "ch-04-transient-response-and-time-const",
      },
      {
        id: "ana-ch4-q2",
        type: "conceptual",
        prompt: "A capacitor sits at 4 V and switches toward a 10 V final value. At t = τ, what voltage does it reach?",
        options: ["~7.79 V (4 + 63.2% of the 6 V step)", "6.32 V", "10.0 V"],
        correctIndex: 0,
        explanation: "v(τ) = 4 + 0.6321 × (10 − 4) = 4 + 3.793 = 7.79 V.",
        wrongReason: "63.2% applies to the CHANGE (x(∞) − x(0)), not 63.2% of 10 V alone.",
        chapterRef: "ch-04-transient-response-and-time-const",
      },
      {
        id: "ana-ch4-q3",
        type: "numerical",
        prompt: "Starting from 0 V toward 5.0 V with τ = 10 ms, how long until v_C reaches 2.50 V (halfway)?",
        options: ["6.93 ms", "5.00 ms", "10.00 ms"],
        correctIndex: 0,
        explanation: "Halfway means exp(−t/τ) = 0.5 → t = τ ln(2) = 10 ms × 0.6931 = 6.93 ms.",
        wrongReason: "Because exponential charge rate slows continuously, reaching 50% takes 0.693τ rather than 0.50τ.",
        chapterRef: "ch-04-transient-response-and-time-const",
      },
      {
        id: "ana-ch4-q4",
        type: "mcq",
        prompt: "Which topology determines the time constant τ in x(t) = x(∞) + [x(0⁺) − x(∞)] exp(−t/τ)?",
        options: [
          "The post-switch circuit configuration active for t > 0",
          "The pre-switch configuration active for t < 0",
          "Always the larger of the two",
        ],
        correctIndex: 0,
        explanation: "Pre-switch conditions only fix x(0⁻) = x(0⁺); after t = 0, dynamics obey solely the t > 0 topology.",
        wrongReason: "Switches often connect/disconnect bleed resistors at t = 0, changing τ for t > 0.",
        chapterRef: "ch-04-transient-response-and-time-const",
      },
      {
        id: "ana-ch4-q5",
        type: "application",
        prompt: "In an RC relaxation oscillator switching a Schmitt trigger between V_L = 1/3 VCC and V_H = 2/3 VCC, each half-cycle interval equals τ ln(2). What is total oscillation period T?",
        options: ["2 τ ln(2) ≈ 1.386 RC", "τ", "2π τ"],
        correctIndex: 0,
        explanation: "Charging from 1/3 to 2/3 of VCC crosses half the remaining gap to VCC (ratio 2/3 ÷ 1/3 → t = τ ln 2), and discharging reverses identically.",
        wrongReason: "Check (VCC − 1/3 VCC)/(VCC − 2/3 VCC) = (2/3)/(1/3) = 2 → ln(2) per half cycle.",
        chapterRef: "ch-04-transient-response-and-time-const",
      },
    ],
    references: [
      "Alexander, C. K., & Sadiku, M. N. O. Fundamentals of Electric Circuits.",
      "Sedra, A. S., & Smith, K. C. Microelectronic Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 5 to couple both inductors and capacitors together into resonant second-order RLC networks.",
  },
  {
    id: "ch-05-rlc-resonance-and-damping",
    number: 5,
    title: "RLC Resonance and Damping",
    readingMinutes: 17,
    badgeTitle: "RESONANCE & DAMPING ANALYST",
    introduction: {
      overview:
        "When an inductor and capacitor exchange stored magnetic and electric energy through finite circuit resistance, second-order differential dynamics emerge—exhibiting frequency-selective resonance and overdamped, critically damped, or underdamped ringing transients.",
      whyItMatters:
        "Every PCB power-supply decoupling path has parasitic L and C that can ring destructively under fast load steps unless damped properly, while RF bandpass tuners exploit high-Q resonance to pick out narrow frequency channels.",
      realWorldConnection:
        "Quartz crystal references, wireless charging coils, and switching buck converter output LC filters all rely on exact ω_0 and damping factor ζ tuning.",
      prerequisites: "Chapter 2 C/L energy exchange and Chapter 4 differential transient methods.",
    },
    prerequisiteBridge:
      "Couples Chapter 2's electrostatic and magnetostatic storage elements simultaneously into second-order ODE roots, damping ratio ζ, and resonance quality factor Q.",
    equationIds: ["ANA-RLC-001"],
    labPredictionPrompt:
      "Predict whether a series RLC network with L = 10 mH, C = 100 nF, and R = 40 Ω will settle smoothly or ring sinusoidally after a voltage step.",
    learningObjectives: [
      "Derive characteristic polynomial s² + 2α s + ω_0² = 0 for series and parallel RLC networks.",
      "Classify overdamped (ζ > 1), critically damped (ζ = 1), and underdamped (0 < ζ < 1) transient responses.",
      "Calculate undamped resonant frequency ω_0 = 1/√(LC), series damping ζ = (R/2)√(C/L), and Quality Factor Q = 1/(2ζ).",
      "Relate Quality Factor Q directly to bandpass −3 dB bandwidth BW = f_0 / Q.",
    ],
    foundationalConcepts: [
      "Resonant Energy Cancellation (ω_0 = 1/√(LC)): at ω_0, inductive reactance +jω_0 L and capacitive reactance −j/(ω_0 C) cancel identically, making series RLC purely resistive (Z = R).",
      "Damping Ratio ζ: compares dissipative rate α against natural oscillation rate ω_0; ζ < 1 produces damped ringing at ω_d = ω_0 √(1 − ζ²).",
      "Quality Factor Q = 1/(2ζ): equals 2π × (Peak Stored Energy / Energy Dissipated per Cycle); sharp high-Q peaks achieve narrow frequency selectivity BW = f_0 / Q.",
    ],
    detailedTheory: [
      {
        heading: "Characteristic Equation and Damping Regimes",
        body: "Writing KVL around a series RLC loop and differentiating yields L(d²i/dt²) + R(di/dt) + i/C = 0, giving s² + (R/L)s + 1/(LC) = 0. Defining undamped frequency ω_0 = 1/√(LC) and Neper frequency α = R/(2L) sets damping ratio ζ = α/ω_0 = (R/2)√(C/L). Roots s_(1,2) = −α ± √(α² − ω_0²) create two real decaying modes when ζ > 1 (overdamped), repeated fastest non-oscillatory settling at ζ = 1 (critical damping), and complex conjugate ringing e^(−αt) cos(ω_d t) when ζ < 1 (underdamped).",
        assumptions: "Series RLC excitation with ideal L, C, and R (parallel RLC swaps α = 1/(2RC) and Q = R√(C/L)).",
      },
      {
        heading: "Series Resonance, Selectivity, and Voltage Magnification",
        body: "At resonance f_0 = ω_0 / (2π), current in a series RLC peaks cleanly at I_max = V_s / R. Remarkably, individual inductor and capacitor voltages reach |V_L| = |V_C| = Q · V_s—magnifying input voltage Q-fold across reactive elements even while their opposing 180° phases cancel in the outer loop! Half-power −3 dB frequencies bracket resonance tightly with bandwidth BW = f_2 − f_1 = f_0 / Q.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 5.1 — Underdamped ringing vs. critical/overdamped step response alongside series RLC impedance magnitude dip at f_0.",
    },
    equations: [
      {
        label: "Series RLC Resonance, Damping Ratio & Quality Factor",
        latex: "\\omega_0 = \\frac{1}{\\sqrt{L C}}, \\qquad \\zeta = \\frac{R}{2}\\sqrt{\\frac{C}{L}}, \\qquad Q = \\frac{1}{2\\zeta} = \\frac{f_0}{\\text{BW}}",
        variables: [
          { symbol: "\\omega_0", meaning: "Undamped natural resonant angular frequency", unit: "rad/s" },
          { symbol: "\\zeta", meaning: "Dimensionless damping ratio", unit: "dimensionless" },
          { symbol: "Q", meaning: "Series resonance quality factor", unit: "dimensionless" },
          { symbol: "\\text{BW}", meaning: "−3 dB half-power resonance bandwidth", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Identify series characteristic equation s² + (R/L)s + 1/(LC) = s² + 2ζω_0 s + ω_0².",
      "Equate 2ζω_0 = R/L with ω_0 = 1/√(LC) to solve ζ = (R/2)√(C/L).",
      "Compute Q = ω_0 L / R = 1/(2ζ) and resonant selectivity BW = f_0 / Q = R / (2π L).",
    ],
    workedExample: {
      title: "Series RLC Resonance, Damping Classification, and Bandwidth",
      given: "Series RLC filter with L = 10.0 mH, C = 100 nF (10⁻⁷ F), and total series resistance R = 40.0 Ω.",
      required: "Resonant frequency f_0, damping ratio ζ, damping class, Quality Factor Q, and −3 dB bandwidth BW.",
      formulaLatex: "f_0 = \\frac{1}{2\\pi\\sqrt{L C}}, \\qquad \\zeta = \\frac{R}{2}\\sqrt{\\frac{C}{L}}, \\qquad Q = \\frac{1}{2\\zeta}",
      substitution: "LC = 10⁻² × 10⁻⁷ = 10⁻⁹ s² → √(LC) = 3.1623 × 10⁻⁵ s;  √(C/L) = √(10⁻⁵) = 3.1623 × 10⁻³ Ω⁻¹",
      calculation: "ω_0 = 31,623 rad/s → f_0 = 5,032.9 Hz (5.03 kHz);  ζ = 20 × 3.1623×10⁻³ = 0.06325 (< 1, underdamped);  Q = 1 / 0.1265 = 7.91;  BW = 5032.9 / 7.91 = 636.6 Hz",
      finalAnswer: "f_0 = 5.03 kHz,  ζ = 0.0632 (Underdamped),  Q = 7.91,  BW = 636.6 Hz",
      interpretation:
        "Low 40 Ω resistance keeps ζ = 0.063, causing sustained ringing during step transients while sharply passing a 637 Hz band around 5.03 kHz.",
    },
    applications: [
      "Checking series R_crit = 2√(L/C) prevents damaging voltage overshoot ringing on inductive power cables.",
      "High-Q tank circuits in Colpitts/LC RF oscillators sustain clean low-phase-noise carrier waves.",
    ],
    commonMistakes: [
      "Using the series damping formula ζ = (R/2)√(C/L) on a PARALLEL RLC circuit (parallel damping is opposite: ζ_parallel = 1/(2R)√(L/C)!).",
      "Forgetting that reactive voltages |V_L| = |V_C| = Q · V_in can exceed supply voltage many times over in high-Q series resonance.",
    ],
    summary: [
      "Inductor-capacitor resonance occurs at ω_0 = 1/√(LC) where reactive impedances cancel.",
      "Damping ratio ζ separates oscillatory ringing (ζ < 1) from smooth decay (ζ ≥ 1), with quality factor Q = 1/(2ζ) governing selectivity.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch5-q1",
        type: "numerical",
        prompt: "What resistance R produces exact Critical Damping (ζ = 1) in a series RLC circuit with L = 40 mH and C = 1.0 µF?",
        options: ["400 Ω", "200 Ω", "100 Ω"],
        correctIndex: 0,
        explanation: "ζ = (R/2)√(C/L) = 1 → R_crit = 2√(L/C) = 2 √(0.040 / 10⁻⁶) = 2 √40000 = 2 × 200 = 400 Ω.",
        wrongReason: "Remember the factor of 2 in R_crit = 2√(L/C).",
        chapterRef: "ch-05-rlc-resonance-and-damping",
      },
      {
        id: "ana-ch5-q2",
        type: "conceptual",
        prompt: "In a series RLC circuit at exact resonance ω = ω_0 powered by a 10 V_rms sine source with Q = 15, what is the voltage magnitude across the capacitor?",
        options: ["150 V_rms", "10 V_rms", "0.67 V_rms"],
        correctIndex: 0,
        explanation: "At resonance |V_C| = I_res · X_C = (V_s/R)(1/(ω_0 C)) = Q · V_s = 15 × 10 = 150 V_rms (canceled by −150 V across L!).",
        wrongReason: "High-Q series resonance magnifies individual L and C terminal voltages by Q!",
        chapterRef: "ch-05-rlc-resonance-and-damping",
      },
      {
        id: "ana-ch5-q3",
        type: "numerical",
        prompt: "A radio IF bandpass filter resonates at f_0 = 10.7 MHz with −3 dB bandwidth BW = 200 kHz. What is its Quality Factor Q?",
        options: ["53.5", "5.35", "214"],
        correctIndex: 0,
        explanation: "Q = f_0 / BW = 10.7 MHz / 0.20 MHz = 53.5.",
        wrongReason: "Make sure both f_0 and BW are converted into identical frequency units (MHz or kHz).",
        chapterRef: "ch-05-rlc-resonance-and-damping",
      },
      {
        id: "ana-ch5-q4",
        type: "mcq",
        prompt: "Increasing resistance R in a PARALLEL RLC tank circuit affects its quality factor Q_p how?",
        options: [
          "Increases Q_p (less parallel shunt loss, sharper resonance)",
          "Decreases Q_p",
          "Shifts resonant frequency f_0 downward by half",
        ],
        correctIndex: 0,
        explanation: "For parallel RLC, Q_p = R √(C/L), so a larger parallel resistance draws less dissipative current (whereas series Q_s = (1/R)√(L/C)).",
        wrongReason: "Think physically: an ideal lossless parallel tank has R_parallel = ∞!",
        chapterRef: "ch-05-rlc-resonance-and-damping",
      },
      {
        id: "ana-ch5-q5",
        type: "application",
        prompt: "Which transient response reaches steady state fastest WITHOUT any oscillatory overshoot?",
        options: ["Critically damped (ζ = 1)", "Underdamped (ζ = 0.2)", "Heavily overdamped (ζ = 10)"],
        correctIndex: 0,
        explanation: "ζ = 1 gives the fastest possible settling curve guaranteed to have zero overshoot.",
        wrongReason: "ζ = 0.2 rings past target; ζ = 10 settles sluggishly via its slow dominant pole.",
        chapterRef: "ch-05-rlc-resonance-and-damping",
      },
    ],
    references: [
      "Alexander, C. K., & Sadiku, M. N. O. Fundamentals of Electric Circuits.",
      "Nilsson, J. W., & Riedel, S. A. Electric Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 6 to visualize complex transfer functions H(jω) cleanly across decades via asymptotic Bode plots.",
  },
];
