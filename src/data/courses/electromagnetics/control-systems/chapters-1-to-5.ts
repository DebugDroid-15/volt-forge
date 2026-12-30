import { ChapterContent } from "@/types/learning";

export const CONTROL_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-control-engineer",
    number: 1,
    title: "Introduction to Control Engineering",
    readingMinutes: 16,
    badgeTitle: "FEEDBACK LOOP ARCHITECT",
    introduction: {
      overview:
        "Control engineering regulates dynamic physical systems—from wafer-stage nanopositioners and PLL frequency synthesizers to buck-converter voltage loops—so measured outputs track desired references despite plant uncertainty and external disturbances.",
      whyItMatters:
        "Whereas an open-loop controller drives an actuator blindly from a pre-calibrated schedule, a closed-loop negative-feedback controller continuously compares the measured output against the reference to attenuate plant drift and load disturbances by the loop gain.",
      realWorldConnection:
        "Sub-nanometre lithography wafer stages, low-dropout voltage regulators, and laser-cavity locks all depend on high-gain negative feedback.",
      prerequisites: "Course 05 first-order RC/RL circuits and Course 06 LTI systems.",
    },
    prerequisiteBridge:
      "Transitions from passive LTI circuit analysis into active closed-loop feedback architecture, deriving the Sensitivity Function S(s) = 1/(1 + L(s)) and Complementary Sensitivity T(s).",
    equationIds: ["CTRL-INTRO-001"],
    labPredictionPrompt:
      "Calculate the closed-loop DC gain T_0 and fractional drift when a thermal chuck (G_0 = 8.0 °C/V, ±25% drift) is wrapped in unity feedback with K_p = 12.0 V/°C.",
    references: [
      "Ogata, K., Modern Control Engineering, Prentice Hall.",
      "Franklin, G. F., Powell, J. D., & Emami-Naeini, A., Feedback Control of Dynamic Systems, Pearson.",
    ],
    learningObjectives: [
      "Distinguish open-loop feedforward architectures from closed-loop negative-feedback architectures in disturbance rejection and parameter sensitivity.",
      "Derive the closed-loop transfer function T(s) = C(s)G(s)/(1 + C(s)G(s)H(s)) and sensitivity function S(s) = 1/(1 + L(s)).",
      "Quantify how loop gain |L(jω)| compresses steady-state sensitivity to plant parameter drift and load disturbances.",
      "Explain the S(s) + T(s) = 1 waterbed trade-off between disturbance rejection and sensor-noise attenuation.",
    ],
    foundationalConcepts: [
      "Open-loop vs. closed-loop: open-loop error scales 1:1 with plant drift ΔG/G; negative feedback divides sensitivity by (1 + L(s)).",
      "Sensitivity S(s) = 1/(1 + L(s)): governs both plant-variation sensitivity (ΔT/T ≈ S·ΔG/G) and output disturbance transmission.",
      "Complementary Sensitivity T(s) = L(s)/(1 + L(s)): governs reference tracking and sensor-noise feedthrough, obeying S(s) + T(s) = 1.",
    ],
    detailedTheory: [
      {
        heading: "Open-Loop Calibration vs. Closed-Loop Negative Feedback",
        body: "In an open-loop system, u(s) = C(s)r(s) drives y(s) = G(s)u(s) + d(s) without observing y(s). Any thermal drift ΔG or load disturbance d(s) appears directly at the output. Closing a negative-feedback loop through sensor H(s) sets e(s) = r(s) - H(s)y(s), yielding y(s) = [C(s)G(s)/(1 + L(s))]r(s) + [1/(1 + L(s))]d(s) where L(s) = C(s)G(s)H(s).",
        assumptions: "Linear time-invariant (LTI) blocks, zero initial conditions, negative summing junction.",
      },
      {
        heading: "Sensitivity Trade-Off and Feedback Bandwidth Limits",
        body: "While |L(jω)| >> 1 attenuates disturbances and plant drift by 1/|L(jω)|, sensor noise n(s) passes through T(s) = L(s)/(1 + L(s)) ≈ 1/H(s). Furthermore, physical plants exhibit phase lag at high frequencies; pushing |L(jω)| above 1 where ∠L approaches −180° causes oscillation, bounding achievable feedback bandwidth.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 1.1 — Canonical negative-feedback loop with reference r(t), controller C(s), plant G(s), disturbance d(t), and sensor H(s).",
    },
    equations: [
      {
        label: "Closed-Loop Transfer Function & Sensitivity Function",
        latex: "T(s) = \\frac{C(s)G(s)}{1 + C(s)G(s)H(s)}, \\qquad S(s) = \\frac{1}{1 + L(s)}, \\qquad S(s) + T(s) = 1",
        variables: [
          { symbol: "T(s)", meaning: "Closed-loop reference-to-output transfer function", unit: "dimensionless" },
          { symbol: "S(s)", meaning: "Sensitivity function", unit: "dimensionless" },
          { symbol: "L(s)", meaning: "Open-loop transfer function C(s)G(s)H(s)", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute open-loop DC gain L_0 = K_p · G_0 · H.",
      "Evaluate nominal closed-loop gain T_0 = L_0 / (1 + L_0) and sensitivity S_0 = 1 / (1 + L_0).",
      "Compare exact perturbed closed-loop gain T_1 against linear sensitivity estimate S_0 · (ΔG / G_0).",
    ],
    workedExample: {
      title: "Sensitivity Reduction in a DC Thermal Chamber Loop",
      given: "Nominal plant DC gain G_0 = 8.0 °C/V with +25% drift (G_1 = 10.0 °C/V), unity feedback H = 1, K_p = 12.0 V/°C.",
      required: "Nominal closed-loop DC gain T_0, sensitivity S_0, and resulting closed-loop drift (%).",
      formulaLatex: "T_0 = \\frac{L_0}{1 + L_0}, \\qquad S_0 = \\frac{1}{1 + L_0}",
      substitution: "L_0 = 12.0 × 8.0 = 96.0; L_1 = 12.0 × 10.0 = 120.0",
      calculation: "T_0 = 96/97 = 0.9897; S_0 = 1/97 = 0.01031; T_1 = 120/121 = 0.99174; ΔT/T_0 = +0.207%",
      finalAnswer: "T_0 = 0.9897, S_0 = 0.01031, closed-loop drift = +0.207% (down from +25%)",
      interpretation: "Closing the loop with gain 96 compressed a 25% plant variation into ~0.21% output error.",
    },
    applications: [
      "Wafer-stage laser interferometer positioning loops rejecting floor vibration.",
      "Low-dropout (LDO) linear voltage regulators holding V_out steady across load steps.",
    ],
    commonMistakes: [
      "Assuming feedback eliminates sensor errors: sensor drift in H(s) maps directly to the output as 1/H(s).",
      "Ignoring summing-junction sign: positive feedback flips the denominator to 1 − L(s).",
    ],
    summary: [
      "Negative feedback compresses plant sensitivity and output disturbances via S(s) = 1/(1 + L(s)).",
      "S(s) + T(s) = 1 enforces a fundamental trade-off between disturbance rejection and sensor-noise immunity.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-01-1",
        type: "numerical",
        prompt: "If open-loop gain |L(jω)| at a disturbance frequency is 49, what fraction of an output disturbance d(jω) reaches the output?",
        options: ["2%", "49%", "98%", "100%"],
        correctIndex: 0,
        explanation: "|S(jω)| = 1/|1 + L| ≈ 1/50 = 2%.",
        wrongReason: "49% and 98% confuse S(s) with L(s) or T(s).",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-14-01-2",
        type: "numerical",
        prompt: "A unity-feedback loop has forward DC gain G·C = 19. What is the closed-loop DC gain T(0)?",
        options: ["0.95", "0.05", "1.05", "19.0"],
        correctIndex: 0,
        explanation: "T(0) = 19/(1 + 19) = 0.95.",
        wrongReason: "0.05 is the sensitivity S(0), not T(0).",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-14-01-3",
        type: "conceptual",
        prompt: "Which identity always holds between sensitivity S(s) and complementary sensitivity T(s) in a SISO feedback loop?",
        options: ["S(s) + T(s) = 1", "S(s) · T(s) = 1", "S(s) − T(s) = 1", "S(s) / T(s) = 1"],
        correctIndex: 0,
        explanation: "1/(1 + L) + L/(1 + L) = (1 + L)/(1 + L) = 1.",
        wrongReason: "Products or differences do not cancel the 1 + L denominator.",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-14-01-4",
        type: "conceptual",
        prompt: "Why does an open-loop controller fail to reject an unmeasured load disturbance?",
        options: [
          "It has no feedback path from the disturbed output to the summing junction",
          "Open-loop controllers always have zero DC gain",
          "Open-loop systems cannot use integrators",
          "Disturbances only exist in closed-loop systems",
        ],
        correctIndex: 0,
        explanation: "Without output sensing, the controller cannot detect or counteract disturbance deviations.",
        wrongReason: "Open-loop systems can have high gain and integrators, yet still cannot see disturbances.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-14-01-5",
        type: "application",
        prompt: "In a precision feedback loop with |L(0)| = 1000, the feedback sensor gain H drifts by +2%. Approximately how much does the closed-loop output change?",
        options: ["−2%", "+2%", "+0.002%", "0%"],
        correctIndex: 0,
        explanation: "For large |L|, T ≈ 1/H, so a +2% increase in H causes an approximate −2% change in output.",
        wrongReason: "High loop gain does not attenuate sensor errors; it forces the output to track 1/H.",
        chapterRef: "Ch.1 Sec.1.2",
      },
    ],
    furtherExploration: "Continue to Chapter 2 to derive differential equation models of mechanical and electromechanical plants.",
  },
  {
    id: "ch-02-mathematical-modelling-of-dynami",
    number: 2,
    title: "Mathematical Modelling of Dynamic Systems",
    readingMinutes: 17,
    badgeTitle: "DYNAMIC PLANT MODELLER",
    introduction: {
      overview:
        "Before synthesizing a controller, physical plants must be expressed as ordinary differential equations (ODEs) linking actuation inputs to measured outputs across mechanical, electrical, and electromechanical domains.",
      whyItMatters:
        "Accurate lumped-parameter ODEs and local Jacobian linearizations reveal natural time constants, back-EMF damping, and operating-point dependencies before any hardware is powered.",
      realWorldConnection:
        "Armature-controlled DC motors, MEMS piezo actuators, and semiconductor mass-flow controllers all rely on linearized perturbation models.",
      prerequisites: "Course 14 Chapter 1 and Course 05 RLC resonance.",
    },
    prerequisiteBridge:
      "Applies Newton's second law, Kirchhoff's laws, and first-order Taylor expansion around steady-state equilibria to produce LTI control models.",
    equationIds: ["CTRL-MOD-001", "CTRL-MOD-002"],
    labPredictionPrompt:
      "Find the equilibrium flow u_0 and linearized time constant τ for C_v·(dP/dt) = u − k_v√P at P_0 = 16 kPa (C_v = 2.0, k_v = 4.0).",
    references: ["Nise, N. S., Control Systems Engineering, Wiley."],
    learningObjectives: [
      "Derive second-order linear ODEs for translational and rotational mechanical systems.",
      "Formulate coupled electromechanical equations for an armature-controlled DC motor.",
      "Linearize nonlinear plant ODEs about a steady-state equilibrium via Jacobian partial derivatives.",
      "Map mechanical elements (m, b, k) to electrical RLC equivalents (L, R, 1/C).",
    ],
    foundationalConcepts: [
      "Translational & rotational ODEs: m x'' + b x' + k x = f(t) and J θ'' + b_r θ' + k_t θ = τ(t).",
      "DC motor coupling: back-EMF K_e ω opposes armature voltage v_a, adding electromagnetic damping (K_t K_e / R_a)ω.",
      "Jacobian linearization: δx' ≈ (∂f/∂x)|_0 δx + (∂f/∂u)|_0 δu around equilibrium f(x_0, u_0) = 0.",
    ],
    detailedTheory: [
      {
        heading: "Translational, Rotational, and Electromechanical Coupling",
        body: "In an armature-controlled DC motor, KVL gives L_a i_a' + R_a i_a + K_e ω = v_a while rotor Newton's law gives J ω' + b ω = K_t i_a. When electrical time constant L_a/R_a << mechanical J/b, substituting i_a = (v_a - K_e ω)/R_a yields a first-order velocity plant with effective damping b + K_t K_e / R_a.",
        assumptions: "Constant field flux, linear magnetic circuit, negligible cogging torque.",
      },
      {
        heading: "Operating-Point Linearization",
        body: "Nonlinearities such as valve square-root flow (√P), magnetic levitation (i²/x²), or pendulum gravity (sin θ) are handled by solving f(x_0, u_0) = 0 for equilibrium and expanding perturbations δx = x - x_0, δu = u - u_0 via first-order Taylor series.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 2.1 — Coupled armature-controlled DC motor and linearized perturbation block representation.",
    },
    equations: [
      {
        label: "Mass-Spring-Damper & DC Motor Coupled ODEs",
        latex: "m\\ddot{x} + b\\dot{x} + kx = f(t), \\qquad L_a\\frac{di_a}{dt} + R_a i_a + K_e\\omega = v_a, \\quad J\\frac{d\\omega}{dt} + b\\omega = K_t i_a",
        variables: [
          { symbol: "m, b, k", meaning: "Mass, viscous damping, spring stiffness", unit: "kg, N·s/m, N/m" },
          { symbol: "R_a, L_a", meaning: "Armature resistance and inductance", unit: "Ω, H" },
          { symbol: "K_e, K_t", meaning: "Back-EMF and torque constants", unit: "V·s/rad, N·m/A" },
        ],
      },
    ],
    derivationSteps: [
      "Set dP/dt = 0 to solve equilibrium flow u_0 = k_v √P_0.",
      "Compute partial derivatives ∂f/∂P and ∂f/∂u at (P_0, u_0).",
      "Write perturbation ODE δP' + (1/τ)δP = b_0 δu and read time constant τ.",
    ],
    workedExample: {
      title: "Linearizing a Nonlinear Valve-Flow Plant",
      given: "C_v·(dP/dt) = u − k_v√P with C_v = 2.0 sccm·s/kPa, k_v = 4.0 sccm/√kPa, P_0 = 16.0 kPa.",
      required: "Equilibrium flow u_0 and linearized first-order perturbation ODE.",
      formulaLatex: "\\delta\\dot{P} = \\left.\\frac{\\partial f}{\\partial P}\\right|_0 \\delta P + \\left.\\frac{\\partial f}{\\partial u}\\right|_0 \\delta u",
      substitution: "u_0 = 4.0√16.0 = 16.0 sccm; ∂f/∂P|_0 = −4.0/(2×2.0×4.0) = −0.25 s⁻¹; ∂f/∂u|_0 = 1/2.0 = 0.50",
      calculation: "δP'(t) + 0.25·δP(t) = 0.50·δu(t) ⇒ τ = 1/0.25 = 4.0 s",
      finalAnswer: "u_0 = 16.0 sccm; δP' + 0.25·δP = 0.50·δu (τ = 4.0 s)",
      interpretation: "Because τ = 2·C_v·√P_0 / k_v grows with √P_0, controllers tuned at low pressure become slower at higher pressures.",
    },
    applications: [
      "Mass-flow controller (MFC) pressure manifolds in semiconductor epitaxy tools.",
      "Armature-controlled DC servo motors in robotic pick-and-place stages.",
    ],
    commonMistakes: [
      "Evaluating derivatives before substituting equilibrium values or forgetting the u_0 offset.",
      "Confusing rotational inertia J (kg·m²) with mass m (kg).",
    ],
    summary: [
      "Physical conservation laws produce lumped ODEs isomorphic across mechanical and electrical domains.",
      "Jacobian linearization yields accurate small-signal LTI models around steady-state equilibria.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-02-1",
        type: "conceptual",
        prompt: "In the force-voltage analogy between a translational mechanical system and a series RLC circuit, which electrical parameter corresponds to viscous damping b?",
        options: ["Resistance R", "Inductance L", "Capacitance C", "Inverse capacitance 1/C"],
        correctIndex: 0,
        explanation: "Damping force b·v corresponds to resistive drop R·i.",
        wrongReason: "L maps to mass m and 1/C maps to spring stiffness k.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-14-02-2",
        type: "numerical",
        prompt: "A DC motor has R_a = 2.0 Ω and K_e = K_t = 0.5 V·s/rad. If v_a = 10 V at stall (ω = 0), what is the starting torque?",
        options: ["2.5 N·m", "5.0 N·m", "1.25 N·m", "10.0 N·m"],
        correctIndex: 0,
        explanation: "i_a = 10 / 2.0 = 5.0 A ⇒ τ_m = 0.5 × 5.0 = 2.5 N·m.",
        wrongReason: "Forgetting to divide by R_a or multiply by K_t gives 5.0 or 10.0 N·m.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-14-02-3",
        type: "numerical",
        prompt: "When linearizing g(x) = x³ around x_0 = 2, what is the linearized slope dg/dx|_{x_0}?",
        options: ["12", "8", "6", "4"],
        correctIndex: 0,
        explanation: "dg/dx = 3x²; at x_0 = 2, 3(2)² = 12.",
        wrongReason: "8 is g(2), not its derivative.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-14-02-4",
        type: "conceptual",
        prompt: "Why does back-EMF K_e·ω effectively increase the damping of a DC motor?",
        options: [
          "As speed ω rises, back-EMF opposes v_a, reducing armature current and torque",
          "Back-EMF increases rotor inertia J",
          "Back-EMF eliminates armature resistance R_a",
          "Back-EMF reverses the magnetic field polarity",
        ],
        correctIndex: 0,
        explanation: "i_a = (v_a - K_e·ω)/R_a adds a velocity-opposing torque term (K_t K_e / R_a)ω.",
        wrongReason: "Back-EMF does not alter physical inertia J or resistance R_a.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-14-02-5",
        type: "application",
        prompt: "When is a linearized control model most likely to lose accuracy?",
        options: [
          "During large-signal excursions far from the equilibrium operating point",
          "At steady state when δx = 0",
          "When input frequency is below the bandwidth",
          "When sensor noise is zero",
        ],
        correctIndex: 0,
        explanation: "First-order Taylor series neglects O(δx²) terms that grow rapidly during large excursions.",
        wrongReason: "At δx = 0, the linearization is exact.",
        chapterRef: "Ch.2 Sec.2.2",
      },
    ],
    furtherExploration: "Continue to Chapter 3 to convert ODEs into Laplace transfer functions and reduce multi-loop block diagrams.",
  },
  {
    id: "ch-03-transfer-functions-and-block-dia",
    number: 3,
    title: "Transfer Functions and Block Diagrams",
    readingMinutes: 16,
    badgeTitle: "SIGNAL-FLOW REDUCTIONIST",
    introduction: {
      overview:
        "The unilateral Laplace transform turns linear constant-coefficient ODEs into rational algebraic functions G(s) = N(s)/D(s), enabling systematic multi-loop reduction via block-diagram algebra and Mason's Gain Formula.",
      whyItMatters:
        "Real control systems feature nested inner current/velocity loops inside outer voltage/position loops; Mason's formula extracts exact closed-loop transfer functions without error-prone junction shifting.",
      realWorldConnection:
        "Cascaded current-voltage loops in buck converters and dual-loop servo drives rely on inner feedback to damp fast plant poles before outer-loop closure.",
      prerequisites: "Course 14 Chapter 2 dynamic ODE models.",
    },
    prerequisiteBridge:
      "Transforms time-domain ODEs into s-domain pole-zero ratios and formalizes Mason's Gain Formula for nested signal-flow graphs.",
    equationIds: ["CTRL-TF-001", "CTRL-TF-002"],
    labPredictionPrompt:
      "Reduce a two-loop servo with G_1 = 2/s, G_2 = 1/(s+3), inner feedback H_1 = 4, and outer unity feedback H_2 = 1 using Mason's Gain Formula.",
    references: ["Ogata, K., Modern Control Engineering, Prentice Hall."],
    learningObjectives: [
      "Compute transfer functions G(s) = Y(s)/U(s) from LTI ODEs under zero initial conditions.",
      "Distinguish poles (natural response modes) from zeros (mode residue weights).",
      "Reduce cascade, parallel, and single-loop feedback diagrams algebraically.",
      "Apply Mason's Gain Formula T(s) = (1/Δ) Σ P_k Δ_k to multi-loop signal-flow graphs.",
    ],
    foundationalConcepts: [
      "Zero initial conditions: mandatory for linearity of G(s) = Y(s)/U(s).",
      "Poles vs. zeros: denominator roots p_i govern stability and exponential modes e^(p_i t); numerator roots z_j shape transient weights.",
      "Mason's Determinant Δ = 1 − ΣL_i + Σ(non-touching L_i L_j) − … handles arbitrary nested loops.",
    ],
    detailedTheory: [
      {
        heading: "Laplace Transfer Functions, Poles, and Zeros",
        body: "Replacing d^k/dt^k with s^k under zero initial conditions gives G(s) = N(s)/D(s). Roots of D(s) = 0 are poles; roots of N(s) = 0 are zeros. Never cancel an unstable RHP pole against a zero without verifying internal stability.",
        assumptions: "Zero initial conditions; proper physical system (deg N ≤ deg D).",
      },
      {
        heading: "Block-Diagram Algebra and Mason's Gain Formula",
        body: "Cascade blocks multiply (G_1 G_2), parallel blocks sum (G_1 ± G_2), and negative feedback collapses to G/(1 + GH). For nested loops, Mason's Gain Formula sums each forward path P_k weighted by its cofactor Δ_k (removing loops touching P_k) divided by graph determinant Δ.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 3.1 — Nested inner rate loop and outer position loop represented as a signal-flow graph.",
    },
    equations: [
      {
        label: "Mason's Gain Formula & Graph Determinant",
        latex: "T(s) = \\frac{1}{\\Delta}\\sum_k P_k\\Delta_k, \\qquad \\Delta = 1 - \\sum_i L_i + \\sum_{i,j\\text{ non-touching}} L_i L_j - \\cdots",
        variables: [
          { symbol: "P_k", meaning: "k-th forward path gain", unit: "dimensionless" },
          { symbol: "L_i", meaning: "i-th loop gain (including negative feedback sign)", unit: "dimensionless" },
          { symbol: "Δ_k", meaning: "Determinant Δ with loops touching P_k removed", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "List forward path P_1 = G_1 G_2 and signed loop gains L_1 = −G_2 H_1, L_2 = −G_1 G_2 H_2.",
      "Verify whether L_1 and L_2 share nodes (touching ⇒ no L_1 L_2 product).",
      "Compute Δ = 1 − (L_1 + L_2) and evaluate T(s) = P_1·Δ_1 / Δ.",
    ],
    workedExample: {
      title: "Multi-Loop Reduction via Mason's Gain Formula",
      given: "G_1(s) = 2/s, G_2(s) = 1/(s+3), inner loop H_1 = 4, outer unity loop H_2 = 1.",
      required: "Overall closed-loop transfer function T(s) = Y(s)/R(s).",
      formulaLatex: "T(s) = \\frac{P_1 \\Delta_1}{1 - (L_1 + L_2)}",
      substitution: "P_1 = 2/[s(s+3)], L_1 = −4/(s+3), L_2 = −2/[s(s+3)], Δ_1 = 1",
      calculation: "Δ = 1 + 4/(s+3) + 2/[s(s+3)] = (s² + 7s + 2)/[s(s+3)] ⇒ T(s) = 2/(s² + 7s + 2)",
      finalAnswer: "T(s) = 2 / (s² + 7s + 2)",
      interpretation: "Inner feedback H_1 = 4 boosted the s-coefficient from 3 to 7, damping the inner stage before outer closure.",
    },
    applications: [
      "Cascaded current-and-voltage loops in DC-DC power converters.",
      "Dual-loop tachometer + encoder motor servo drives.",
    ],
    commonMistakes: [
      "Dropping the minus sign on negative-feedback loop gains L_i in Mason's formula.",
      "Canceling RHP poles with zeros without checking internal stability.",
    ],
    summary: [
      "Transfer functions represent zero-initial-condition LTI dynamics as s-plane pole-zero ratios.",
      "Mason's Gain Formula systematically reduces arbitrary multi-loop feedback topologies.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-03-1",
        type: "conceptual",
        prompt: "What assumption is strictly required when defining G(s) = Y(s)/U(s) from a differential equation?",
        options: [
          "All initial conditions are zero",
          "The input u(t) must be a unit step",
          "The system must have no zeros",
          "The damping ratio must exceed 1",
        ],
        correctIndex: 0,
        explanation: "Non-zero initial conditions introduce extra terms independent of U(s).",
        wrongReason: "Transfer functions apply to arbitrary inputs and zeros, provided initial conditions are zero.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-14-03-2",
        type: "numerical",
        prompt: "For G(s) = 5(s + 2) / [(s + 1)(s + 4)], what is the DC gain G(0)?",
        options: ["2.5", "5.0", "1.25", "10.0"],
        correctIndex: 0,
        explanation: "G(0) = 5(2)/(1×4) = 10/4 = 2.5.",
        wrongReason: "Forgetting the zero factor (s+2) or denominator factor (s+4) gives 1.25 or 5.0.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-14-03-3",
        type: "conceptual",
        prompt: "In Mason's Gain Formula, if a signal-flow graph has two loops L_1 and L_2 that do NOT share any nodes, what is Δ?",
        options: ["1 − L_1 − L_2 + L_1 L_2", "1 − L_1 − L_2", "1 + L_1 + L_2 + L_1 L_2", "1 − L_1 L_2"],
        correctIndex: 0,
        explanation: "Non-touching loop pairs contribute +L_1 L_2 to Δ.",
        wrongReason: "Omitting +L_1 L_2 treats non-touching loops as touching.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-14-03-4",
        type: "conceptual",
        prompt: "Which part of G(s) = N(s)/D(s) determines the exponential decay or growth rates of the natural response?",
        options: ["The poles (roots of D(s))", "The zeros (roots of N(s))", "The DC gain G(0)", "The order of N(s) alone"],
        correctIndex: 0,
        explanation: "Each pole p_i generates a natural mode e^(p_i t).",
        wrongReason: "Zeros alter mode amplitudes (residues), not exponential rates.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-14-03-5",
        type: "application",
        prompt: "Why do control engineers use an inner feedback loop around a sluggish actuator before closing an outer position loop?",
        options: [
          "To shift the inner plant's poles faster and add damping before outer-loop closure",
          "To eliminate all zeros from the plant",
          "To make the system open-loop",
          "To reduce sensor count",
        ],
        correctIndex: 0,
        explanation: "Inner velocity/current loops speed up and damp inner dynamics, simplifying outer-loop stabilization.",
        wrongReason: "Inner loops actually require an additional sensor, not fewer.",
        chapterRef: "Ch.3 Sec.3.2",
      },
    ],
    furtherExploration: "Continue to Chapter 4 to map s-plane poles to canonical first- and second-order step responses.",
  },
  {
    id: "ch-04-first-and-second-order-systems",
    number: 4,
    title: "First- and Second-Order Systems",
    readingMinutes: 17,
    badgeTitle: "S-PLANE POLE MAPPER",
    introduction: {
      overview:
        "Most high-order engineering plants are governed by one dominant real pole or one dominant complex-conjugate pole pair, making canonical first- and second-order models the core vocabulary of control design.",
      whyItMatters:
        "Every coordinate in the complex s-plane—radial distance ω_n, angle cos⁻¹(ζ), and real part σ—maps directly to physical rise rate, oscillation frequency, and damping.",
      realWorldConnection:
        "Oscilloscope probe compensation (ζ ≈ 0.707) and piezo nanopositioner seek servos are tuned directly via dominant pole geometry.",
      prerequisites: "Course 14 Chapter 3 transfer functions.",
    },
    prerequisiteBridge:
      "Connects s-domain pole coordinates s = −ζω_n ± jω_n√(1−ζ²) to time-domain exponential decay and underdamped oscillation.",
    equationIds: ["CTRL-ORD-001", "CTRL-ORD-002"],
    labPredictionPrompt:
      "Extract ω_n, ζ, pole locations, ω_d, and damped period T_d from T(s) = 100 / (s² + 12s + 100).",
    references: ["Franklin, G. F., Powell, J. D., & Emami-Naeini, A., Feedback Control of Dynamic Systems, Pearson."],
    learningObjectives: [
      "Relate first-order time constant τ to pole s = −1/τ and 63.2% step rise.",
      "Parameterize canonical second-order dynamics by undamped natural frequency ω_n and damping ratio ζ.",
      "Classify responses as undamped (ζ=0), underdamped (0<ζ<1), critically damped (ζ=1), or overdamped (ζ>1).",
      "Interpret constant-ζ rays, constant-ω_n circles, and constant-σ vertical lines in the s-plane.",
    ],
    foundationalConcepts: [
      "First-order step: y(t) = K(1 − e^(−t/τ)) reaches 63.2% at t = τ and 98.2% at t = 4τ.",
      "Second-order poles: s = −ζω_n ± jω_n√(1 − ζ²) = −σ ± jω_d for 0 ≤ ζ < 1.",
      "s-Plane geometry: radius = ω_n, horizontal distance = σ = ζω_n, ray angle cos θ = ζ.",
    ],
    detailedTheory: [
      {
        heading: "First-Order Time Constant and Pole Placement",
        body: "For G(s) = K/(τs + 1), a single real pole sits at s = −1/τ. Moving the pole further left shrinks τ and speeds up the exponential approach to steady state (4τ for 2% settling).",
        assumptions: "No finite zeros; step input at t = 0.",
      },
      {
        heading: "Second-Order Damping Regimes and s-Plane Geometry",
        body: "For G(s) = Kω_n²/(s² + 2ζω_n s + ω_n²), 0 < ζ < 1 yields complex-conjugate poles oscillating at ω_d = ω_n√(1 − ζ²) inside envelope e^(−σt) where σ = ζω_n. At ζ = 1, repeated poles at −ω_n give the fastest non-oscillatory step; for ζ > 1, the slower real pole dominates settling.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 4.1 — Complex s-plane pole coordinates (σ, ω_d, ω_n, ζ) mapped to damping regimes.",
    },
    equations: [
      {
        label: "Canonical Second-Order Transfer Function & Damped Frequency",
        latex: "G(s) = \\frac{K\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}, \\qquad \\sigma = \\zeta\\omega_n, \\quad \\omega_d = \\omega_n\\sqrt{1 - \\zeta^2}",
        variables: [
          { symbol: "ω_n", meaning: "Undamped natural frequency", unit: "rad/s" },
          { symbol: "ζ", meaning: "Damping ratio", unit: "dimensionless" },
          { symbol: "ω_d", meaning: "Damped oscillation frequency", unit: "rad/s" },
        ],
      },
    ],
    derivationSteps: [
      "Identify ω_n = √(constant term) from s² + 2ζω_n s + ω_n².",
      "Solve ζ from the s-coefficient 2ζω_n.",
      "Compute σ = ζω_n, ω_d = ω_n√(1 − ζ²), and T_d = 2π/ω_d.",
    ],
    workedExample: {
      title: "Extracting ω_n, ζ, and Damped Period from a Servo Transfer Function",
      given: "Closed-loop piezo nanopositioner T(s) = 100 / (s² + 12s + 100).",
      required: "ω_n, ζ, pole locations, ω_d, and damped period T_d.",
      formulaLatex: "s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = s^2 + 12s + 100",
      substitution: "ω_n² = 100 ⇒ ω_n = 10.0 rad/s; 2ζ(10.0) = 12 ⇒ ζ = 0.60",
      calculation: "σ = 0.60×10 = 6.0 s⁻¹; ω_d = 10√(1 − 0.36) = 8.0 rad/s; T_d = 2π/8.0 = 0.785 s",
      finalAnswer: "ω_n = 10.0 rad/s, ζ = 0.60, poles = −6.0 ± j8.0 s⁻¹, ω_d = 8.0 rad/s, T_d = 0.785 s",
      interpretation: "ζ = 0.60 sits in the classic 0.5–0.7 servo sweet spot, balancing rapid rise with modest ringing.",
    },
    applications: [
      "Oscilloscope probe compensation tuned near ζ = 0.707.",
      "Wafer-stage seek servos using dominant pole placement.",
    ],
    commonMistakes: [
      "Confusing ω_n with ω_d: actual ringing frequency ω_d is always slower than ω_n.",
      "Applying zero-free second-order formulas blindly when a nearby finite zero exists.",
    ],
    summary: [
      "First-order poles at −1/τ govern 63.2% rise; second-order poles at −σ ± jω_d encode damping and oscillation.",
      "Moving poles left accelerates decay σ; keeping angle cos⁻¹(ζ) fixed preserves damping ratio.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-04-1",
        type: "numerical",
        prompt: "A first-order thermal system has G(s) = 4 / (2s + 1). How long does it take to reach 63.2% of its final step value?",
        options: ["2.0 s", "0.5 s", "4.0 s", "8.0 s"],
        correctIndex: 0,
        explanation: "Standard form K/(τs + 1) gives τ = 2.0 s.",
        wrongReason: "0.5 s inverts τ; 4.0 s is the DC gain.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-14-04-2",
        type: "numerical",
        prompt: "For T(s) = 25 / (s² + 10s + 25), what is the damping ratio ζ?",
        options: ["1.0 (critically damped)", "0.5 (underdamped)", "2.0 (overdamped)", "0.0 (undamped)"],
        correctIndex: 0,
        explanation: "ω_n = 5 rad/s; 2ζ(5) = 10 ⇒ ζ = 1.0.",
        wrongReason: "Dividing 10 by 5 instead of 2×5 gives 2.0.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-14-04-3",
        type: "conceptual",
        prompt: "As complex-conjugate poles move vertically parallel to the imaginary axis (constant σ, increasing ω_d), what happens to the step response?",
        options: [
          "The exponential settling envelope stays the same while oscillation frequency increases",
          "The oscillation frequency stays constant while settling speeds up",
          "The system becomes overdamped",
          "The DC gain becomes zero",
        ],
        correctIndex: 0,
        explanation: "Envelope e^(−σt) depends only on σ, while ringing frequency equals ω_d.",
        wrongReason: "Settling rate does not speed up when σ is constant.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-14-04-4",
        type: "conceptual",
        prompt: "Which pole configuration corresponds to a pure sustained sinusoidal oscillation (undamped)?",
        options: [
          "Complex-conjugate poles on the imaginary axis (σ = 0)",
          "Repeated real poles on the negative real axis",
          "One pole in the left half-plane and one at the origin",
          "Two distinct negative real poles",
        ],
        correctIndex: 0,
        explanation: "When ζ = 0, s = ±jω_n lies on the imaginary axis, yielding undamped oscillation.",
        wrongReason: "Negative real poles produce decaying exponentials without oscillation.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-14-04-5",
        type: "application",
        prompt: "If an overdamped second-order system has poles at s = −1 and s = −50, which pole dominates its settling time?",
        options: ["s = −1", "s = −50", "Their average s = −25.5", "Neither; both decay equally"],
        correctIndex: 0,
        explanation: "e^(−50t) decays 50× faster than e^(−t), leaving s = −1 to dominate the tail.",
        wrongReason: "Fast poles vanish rapidly and do not govern long-term settling.",
        chapterRef: "Ch.4 Sec.4.2",
      },
    ],
    furtherExploration: "Continue to Chapter 5 to translate %OS, T_s, and steady-state error specs into pole bounds and system type.",
  },
  {
    id: "ch-05-time-domain-response-and-transie",
    number: 5,
    title: "Time-Domain Response and Transient Specifications",
    readingMinutes: 17,
    badgeTitle: "TRANSIENT SPEC ENGINEER",
    introduction: {
      overview:
        "Engineering requirements are specified in the time domain—maximum percent overshoot (%OS), 2% settling time T_s, peak time T_p, and steady-state tracking error e_ss.",
      whyItMatters:
        "Translating %OS into minimum damping ratio ζ and T_s into minimum decay rate σ defines the exact target region in the s-plane for controller synthesis.",
      realWorldConnection:
        "Laser beam-steering mirrors require <2% overshoot to avoid clipping adjacent optical fibers, while CNC axes use Type-1 integrators for zero step error.",
      prerequisites: "Course 14 Chapter 4 second-order poles.",
    },
    prerequisiteBridge:
      "Converts canonical second-order s-plane geometry into exact %OS, T_p, T_s formulas and Final Value Theorem steady-state error constants.",
    equationIds: ["CTRL-TIME-001", "CTRL-TIME-002"],
    labPredictionPrompt:
      "Find minimum ζ, σ, ω_n, and boundary T_p for a gimbal requiring %OS ≤ 4.32% and 2% settling time T_s ≤ 0.80 s.",
    references: ["Nise, N. S., Control Systems Engineering, Wiley."],
    learningObjectives: [
      "Compute %OS, peak time T_p, and 2% settling time T_s from ζ and ω_n.",
      "Invert %OS and T_s limits into s-plane pole bounds (ζ_min and σ_min).",
      "Evaluate steady-state error e_ss using K_p and K_v for step and ramp inputs.",
      "Explain why open-loop integrators (System Type) eliminate steady-state tracking errors.",
    ],
    foundationalConcepts: [
      "%OS = 100·exp(−ζπ/√(1−ζ²)) depends exclusively on damping ratio ζ.",
      "2% settling time T_s ≈ 4/(ζω_n) = 4/σ depends inversely on real decay rate σ.",
      "System Type N (integrators 1/s^N in L(s)): Type 1 gives zero step error and finite ramp lag 1/K_v.",
    ],
    detailedTheory: [
      {
        heading: "Overshoot, Peak Time, and Settling Time",
        body: "Differentiating the underdamped unit-step response places the first peak at T_p = π/ω_d and yields %OS = 100·exp(−ζπ/√(1 − ζ²)). Requiring e^(−σT_s) ≤ 0.02 gives T_s(2%) ≈ 4/σ = 4/(ζω_n).",
        assumptions: "Underdamped canonical second-order system (0 < ζ < 1), no nearby zeros.",
      },
      {
        heading: "System Type and Static Error Constants",
        body: "Applying the Final Value Theorem to E(s) = R(s)/(1 + L(s)) (valid only when closed-loop is stable) yields step error 1/(1 + K_p) with K_p = lim_{s→0} L(s) and ramp error 1/K_v with K_v = lim_{s→0} s·L(s). Each pure integrator 1/s raises K_p to ∞ and eliminates step offset.",
      },
    ],
    diagram: {
      kind: "control-pid",
      caption: "Figure 5.1 — Underdamped step response annotated with T_p, %OS, 2% settling band T_s, and steady-state error.",
    },
    equations: [
      {
        label: "Transient Metrics & Static Error Constants",
        latex: "\\%\\text{OS} = 100\\exp\\!\\left(-\\frac{\\zeta\\pi}{\\sqrt{1-\\zeta^2}}\\right), \\quad T_s(2\\%) \\approx \\frac{4}{\\zeta\\omega_n}, \\quad K_v = \\lim_{s\\to 0} sL(s)",
        variables: [
          { symbol: "%OS", meaning: "Percent overshoot", unit: "%" },
          { symbol: "T_s", meaning: "2% settling time", unit: "s" },
          { symbol: "K_v", meaning: "Velocity error constant (ramp e_ss = 1/K_v)", unit: "s⁻¹" },
        ],
      },
    ],
    derivationSteps: [
      "Invert %OS = 4.32% to solve ζ_min = 1/√2 = 0.707.",
      "Invert T_s ≤ 0.80 s to find σ_min = 4 / 0.80 = 5.0 s⁻¹.",
      "Compute ω_n,min = σ_min / ζ_min and boundary T_p = π / ω_d.",
    ],
    workedExample: {
      title: "Translating Transient Specs into Closed-Loop Pole Bounds",
      given: "%OS_max = 4.32%, T_s,max (2%) = 0.80 s.",
      required: "Minimum ζ, σ, ω_n, and boundary peak time T_p.",
      formulaLatex: "\\zeta = \\frac{-\\ln(\\%\\text{OS}/100)}{\\sqrt{\\pi^2 + \\ln^2(\\%\\text{OS}/100)}}, \\qquad \\sigma \\ge \\frac{4}{T_s}",
      substitution: "ln(0.0432) = −3.1419 ≈ −π ⇒ ζ = 0.707; σ_min = 4/0.80 = 5.0 s⁻¹",
      calculation: "ω_n = 5.0 / 0.707 = 7.07 rad/s; ω_d = 7.07×0.707 = 5.0 rad/s; T_p = π/5.0 = 0.628 s",
      finalAnswer: "ζ ≥ 0.707, σ ≥ 5.0 s⁻¹, ω_n ≥ 7.07 rad/s, boundary T_p = 0.628 s",
      interpretation: "4.32% overshoot corresponds cleanly to ζ = 0.707 (45° pole angle), a classic servo benchmark.",
    },
    applications: [
      "Optical fiber switching mirrors needing <2% overshoot and sub-10 ms settling.",
      "Type-1 CNC position loops guaranteeing zero steady-state step offset.",
    ],
    commonMistakes: [
      "Applying the Final Value Theorem to an unstable system.",
      "Assuming %OS depends on ω_n rather than ζ alone.",
    ],
    summary: [
      "%OS fixes ζ, 2% settling time fixes σ = ζω_n, and peak time fixes ω_d.",
      "Open-loop integrators (Type 1, Type 2) eliminate steady-state step and ramp errors.",
    ],
    knowledgeCheck: [
      {
        id: "q-14-05-1",
        type: "numerical",
        prompt: "If a second-order system has ζ = 0.5 and ω_n = 8.0 rad/s, what is its approximate 2% settling time T_s?",
        options: ["1.0 s", "0.5 s", "2.0 s", "4.0 s"],
        correctIndex: 0,
        explanation: "T_s ≈ 4 / (ζω_n) = 4 / (0.5 × 8.0) = 1.0 s.",
        wrongReason: "Using 2/σ instead of 4/σ gives 0.5 s.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-14-05-2",
        type: "conceptual",
        prompt: "What is the steady-state error of a stable Type-1 unity-feedback system to a unit step input?",
        options: ["0", "1/(1 + K_p)", "1/K_v", "Infinite"],
        correctIndex: 0,
        explanation: "An integrator makes K_p = ∞, so e_step = 1/(1 + ∞) = 0.",
        wrongReason: "1/K_v applies to a ramp input, not a step input.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-14-05-3",
        type: "numerical",
        prompt: "A unity-feedback system has L(s) = 20 / [s(s + 4)]. What is its steady-state error to a unit ramp r(t) = t?",
        options: ["0.20", "0.05", "0.0", "5.0"],
        correctIndex: 0,
        explanation: "K_v = lim_{s→0} s·L(s) = 20/4 = 5.0 s⁻¹ ⇒ e_ramp = 1/K_v = 0.20.",
        wrongReason: "5.0 is K_v itself rather than 1/K_v.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-14-05-4",
        type: "conceptual",
        prompt: "Which parameter alone determines the percent overshoot of a canonical second-order system without zeros?",
        options: ["Damping ratio ζ", "Natural frequency ω_n", "DC gain K", "Peak time T_p"],
        correctIndex: 0,
        explanation: "%OS = 100·exp(−ζπ/√(1−ζ²)) depends solely on ζ.",
        wrongReason: "ω_n scales time speed (T_p, T_s), not overshoot height.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-14-05-5",
        type: "application",
        prompt: "Why must we verify closed-loop stability before computing e_ss with the Final Value Theorem?",
        options: [
          "The Final Value Theorem yields false finite values for unstable poles in the RHP",
          "Unstable systems always have K_v = 0",
          "The Final Value Theorem only applies to Type-0 systems",
          "Unstable systems have zero overshoot",
        ],
        correctIndex: 0,
        explanation: "FVT requires all poles of sE(s) to lie in the open left half-plane; otherwise lim_{s→0} sE(s) is invalid.",
        wrongReason: "FVT applies to any stable system type.",
        chapterRef: "Ch.5 Sec.5.2",
      },
    ],
    furtherExploration: "Continue to Chapter 6 to determine exact closed-loop stability limits via the Routh-Hurwitz criterion.",
  },
];
