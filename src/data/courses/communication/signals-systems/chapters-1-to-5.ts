import { ChapterContent } from "@/types/learning";

export const SIGNALS_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-classification-of-signals",
    number: 1,
    title: "Classification of Signals",
    readingMinutes: 15,
    badgeTitle: "SIGNAL TAXONOMY ANALYST",
    introduction: {
      overview:
        "Before transforming waveforms into frequency spectra or designing filters, engineers must classify signals rigorously by domain (continuous vs. discrete), periodicity, even/odd symmetry, and whether total energy E or average power P remains finite.",
      whyItMatters:
        "Fourier integrals converge cleanly only for finite-energy pulses, whereas persistent sinusoids and power waveforms require average power spectra and Dirac impulses—confusing the two causes infinite integral blowups.",
      realWorldConnection:
        "Radar chirp bursts are analyzed as finite-energy pulses (Joules), while continuous RF carrier transmitters and 60 Hz power buses are quantified by average power (Watts) and Crest Factor.",
      prerequisites: "Single-variable integral calculus and complex exponentials e^(jθ).",
    },
    prerequisiteBridge:
      "Establishes the foundational signal-space definitions for School D (Signals & Communication), complementing Chapter 10 of Course 05 (Analog noise power).",
    equationIds: ["SIG-CLS-001"],
    labPredictionPrompt:
      "Determine whether an exponentially damped pulse x(t) = 4 e^(−2t) u(t) belongs to the Energy-Signal class or Power-Signal class.",
    learningObjectives: [
      "Classify signals along four orthogonal axes: Continuous vs. Discrete time, Analog vs. Digital amplitude, Deterministic vs. Random, and Periodic vs. Aperiodic.",
      "Decompose any real/complex signal uniquely into even (x_e(t) = [x(t)+x(−t)]/2) and odd (x_o(t) = [x(t)−x(−t)]/2) components.",
      "Compute total normalized energy E_∞ and average normalized power P_∞ to distinguish Energy Signals (0 < E < ∞, P = 0) from Power Signals (E = ∞, 0 < P < ∞).",
      "Check rational period ratios N/M when summing two periodic waveforms with periods T_1 and T_2.",
    ],
    foundationalConcepts: [
      "Normalized Energy vs. Power: taking 1 Ω reference resistance defines total energy E = ∫|x(t)|² dt and time-averaged power P = lim_(T→∞) (1/T) ∫|x(t)|² dt.",
      "Mutual Exclusivity: any finite-energy transient pulse averages out to zero power over infinite time (P = 0), while any nonzero steady periodic signal carries infinite cumulative energy (E = ∞).",
      "Sum of Periodics Condition: x_1(t) + x_2(t) is periodic if and only if T_1 / T_2 is a rational fraction p/q, giving fundamental period LCM(T_1, T_2).",
    ],
    detailedTheory: [
      {
        heading: "Energy Signals vs. Power Signals",
        body: "Decaying transients such as radar echoes, switched-capacitor discharges, and finite-duration symbols satisfy 0 < ∫|x(t)|² dt < ∞; dividing finite energy by T → ∞ forces average power P = 0. Conversely, eternal periodic waves like cos(ω_0 t) accumulate infinite integral energy over (−∞, ∞) yet settle to finite positive time-averaged power over one period T_0: P = (1/T_0) ∫₀^(T_0) |x(t)|² dt. Non-decaying diverging signals like t·u(t) belong to neither class.",
        assumptions: "1 Ω normalized reference load unless physical impedance R is specified explicitly.",
      },
      {
        heading: "Even-Odd Symmetry and Orthogonal Signal Decomposition",
        body: "Every signal splits identically into x(t) = x_e(t) + x_o(t), where even part x_e(t) = ½[x(t) + x(−t)] satisfies x_e(−t) = x_e(t) and odd part x_o(t) = ½[x(t) − x(−t)] satisfies x_o(−t) = −x_o(t). Because integrating an odd product over symmetric bounds vanishes, energy splits additively: E_total = E_even + E_odd with zero cross-term.",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 1.1 — Finite-energy decaying pulse x(t) = 4e^(−2t)u(t) contrasted against infinite-energy periodic power wave.",
    },
    equations: [
      {
        label: "Signal Energy, Average Power & Even/Odd Decomposition",
        latex: "E = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt, \\qquad P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|x(t)|^2\\,dt, \\qquad x_{e,o}(t) = \\frac{x(t) \\pm x(-t)}{2}",
        variables: [
          { symbol: "E", meaning: "Normalized signal total energy (1 Ω base)", unit: "J (V²·s)" },
          { symbol: "P", meaning: "Normalized average signal power", unit: "W (V²)" },
          { symbol: "x_e, x_o", meaning: "Even and odd symmetry parts", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate ∫₀^∞ |4 e^(−2t)|² dt = ∫₀^∞ 16 e^(−4t) dt for the one-sided exponential pulse.",
      "Integrate antiderivative −4 e^(−4t) from 0 to ∞ to extract finite energy E = 4.0 J and P = lim (4/T) = 0.",
      "Integrate one full cycle of periodic cosine x_2(t) = 10 cos(100π t) using cos²θ = ½(1 + cos 2θ) to get P = 10²/2 = 50.0 W.",
    ],
    workedExample: {
      title: "Energy vs. Power Classification of Exponential & Cosine Waveforms",
      given: "Signal A: x_A(t) = 4 e^(−2t) u(t) (one-sided decay); Signal B: x_B(t) = 10 cos(2π · 50 t) (continuous 50 Hz sine).",
      required: "Exact Energy E and Average Power P for both signals plus classification.",
      formulaLatex: "E_A = \\int_0^{\\infty} 16 e^{-4t}\\,dt, \\qquad P_B = \\frac{A^2}{2}",
      substitution: "E_A = [−4 e^(−4t)]₀^∞;  P_B = 10² / 2",
      calculation: "E_A = 0 − (−4) = 4.0 J (P_A = 0);  P_B = 100 / 2 = 50.0 W (E_B = ∞)",
      finalAnswer: "Signal A: Energy Signal (E = 4.0 J, P = 0);  Signal B: Power Signal (P = 50.0 W, E = ∞)",
      interpretation:
        "Even though Signal B has infinite cumulative energy over all eternity, its instantaneous mean-square power stays constant at 50 W (RMS = 7.07 V).",
    },
    applications: [
      "Check rational frequency ratios before synchronizing multi-tone audio tests: cos(t) + cos(π t) is NOT periodic because π is irrational!",
      "Orthogonal even/odd decomposition halves numerical Fourier integration effort on real waveforms.",
    ],
    commonMistakes: [
      "Claiming x(t) = cos(t) + cos(π t) has a finite fundamental period despite irrational ratio 1/π.",
      "Forgetting to square the amplitude (computing ∫x(t)dt instead of ∫|x(t)|²dt) when checking Energy.",
    ],
    summary: [
      "Physical signals fall cleanly into Energy Signals (finite pulses, P = 0), Power Signals (periodic/stationary waves, E = ∞), or neither.",
      "Every waveform decomposes uniquely into orthogonal even and odd parts whose energies add without interference.",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch1-q1",
        type: "numerical",
        prompt: "What is the normalized average power P of a 6.0 V_peak pure sinusoid x(t) = 6 cos(200 t)?",
        options: ["18.0 W", "36.0 W", "9.0 W"],
        correctIndex: 0,
        explanation: "P = A² / 2 = 36 / 2 = 18.0 W (normalized to 1 Ω).",
        wrongReason: "Remember average power of a sinusoid equals half peak-amplitude squared.",
        chapterRef: "ch-01-classification-of-signals",
      },
      {
        id: "sig-ch1-q2",
        type: "conceptual",
        prompt: "Is the composite waveform x(t) = cos(2π t) + sin(2 t) strictly periodic?",
        options: [
          "No, because period ratio T_1 / T_2 = 1 / π is irrational, so phases never align identically again",
          "Yes, with fundamental period T = π",
          "Yes, with fundamental period T = 1",
        ],
        correctIndex: 0,
        explanation: "T_1 = 1 s and T_2 = π s share no integer multiple k_1·1 = k_2·π.",
        wrongReason: "Sums of sinusoids are periodic only when f_1 / f_2 is rational.",
        chapterRef: "ch-01-classification-of-signals",
      },
      {
        id: "sig-ch1-q3",
        type: "mcq",
        prompt: "How is a finite-duration pulse (e.g., a 1 ms radar burst) classified?",
        options: [
          "Energy signal (0 < E < ∞ and average power P = 0)",
          "Power signal (E = ∞ and P > 0)",
          "Neither energy nor power signal",
        ],
        correctIndex: 0,
        explanation: "Any bounded signal supported over a finite time window integrates to finite energy and zero infinite-time average power.",
        wrongReason: "Power signals persist indefinitely without decaying to zero.",
        chapterRef: "ch-01-classification-of-signals",
      },
      {
        id: "sig-ch1-q4",
        type: "numerical",
        prompt: "Given x(t) = 3 at t = +2 and x(t) = −1 at t = −2, what is the value of its ODD component x_o(t) at t = +2?",
        options: ["+2.0", "+1.0", "−2.0"],
        correctIndex: 0,
        explanation: "x_o(2) = [x(2) − x(−2)] / 2 = [3 − (−1)] / 2 = 4 / 2 = +2.0.",
        wrongReason: "Subtract x(−t) from x(t) and divide by 2.",
        chapterRef: "ch-01-classification-of-signals",
      },
      {
        id: "sig-ch1-q5",
        type: "application",
        prompt: "Which operation preserves digital signal amplitude classification regardless of sampling interval?",
        options: [
          "Amplitude quantization onto discrete binary levels (making amplitude digital rather than continuous)",
          "Integrating over continuous time",
          "Shifting by irrational delay √2",
        ],
        correctIndex: 0,
        explanation: "Sampling discretizes TIME; quantization discretizes AMPLITUDE to create a true digital signal.",
        wrongReason: "Distinguish discrete-time (continuous amplitude) from digital (discrete time AND discrete amplitude).",
        chapterRef: "ch-01-classification-of-signals",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lathi, B. P. Linear Systems and Signals.",
    ],
    furtherExploration: "Proceed to Chapter 2 to classify the physical systems that process these signals by causality, stability, and memory.",
  },
  {
    id: "ch-02-continuous-and-discrete-time-sys",
    number: 2,
    title: "Continuous and Discrete-Time Systems",
    readingMinutes: 15,
    badgeTitle: "SYSTEM PROPERTIES ENGINEER",
    introduction: {
      overview:
        "A signal processing system transforms input waveform x(t) or sequence x[n] into output y(t) or y[n]. Evaluating six core system invariants—memory, invertibility, causality, BIBO stability, time-invariance, and linearity—predicts whether real hardware can physically implement and control it.",
      whyItMatters:
        "Unknowingly coding a non-causal filter (peeking at x[n+1]) prevents real-time streaming DSP, while ignoring poles causing BIBO instability produces runaway arithmetic saturation.",
      realWorldConnection:
        "Audio hearing-aid processors must stay strictly causal and BIBO-stable for real-time operation, whereas offline image enhancement filters can process neighboring future pixels non-causally.",
      prerequisites: "Chapter 1 continuous and discrete signal definitions.",
    },
    prerequisiteBridge:
      "Builds upon Chapter 1 signal domains to establish formal mathematical tests for system causality, invertibility, and Bounded-Input Bounded-Output (BIBO) stability.",
    equationIds: ["SIG-SYS-001"],
    labPredictionPrompt:
      "Check whether a discrete leaky accumulator y[n] = 0.8 y[n−1] + x[n] stays bounded forever when fed a unit step bounded by |x[n]| ≤ 1.",
    learningObjectives: [
      "Distinguish memoryless (static) systems from dynamic systems requiring delay/storage elements.",
      "Test real-time Causality (output depends strictly on present and past inputs only).",
      "Evaluate Invertibility (unique 1-to-1 input recovery from output) and find inverse operators.",
      "Prove Bounded-Input Bounded-Output (BIBO) stability rigorously via absolute impulse summability / bounded output gain.",
    ],
    foundationalConcepts: [
      "Causality: y(t_0) depends only on x(t) for t ≤ t_0; physical real-time hardware cannot react to future inputs before they arrive.",
      "BIBO Stability: every bounded input |x(t)| ≤ M_x < ∞ must guarantee a bounded output |y(t)| ≤ M_y < ∞; pure ideal integrators y(t) = ∫ x(τ)dτ fail BIBO under constant step inputs!",
      "Invertibility: squarers y = x² and hard clippers destroy sign/magnitude uniqueness and are non-invertible.",
    ],
    detailedTheory: [
      {
        heading: "Causality, Memory, and Invertibility",
        body: "A memoryless system like y[n] = 5 x[n] reacts solely to the current instant n. Introducing past taps y[n] = x[n] − x[n − 1] adds memory while remaining causal. Accessing future samples such as moving-average centered smoothers y[n] = (x[n−1] + x[n] + x[n+1])/3 makes the filter non-causal—feasible only on pre-recorded files (image processing, stored audio) or by buffering a causal 1-sample delay.",
        assumptions: "Deterministic input-output operator mapping starting from zero initial system energy ('initially at rest').",
      },
      {
        heading: "BIBO Stability Proof and Counterexamples",
        body: "To prove BIBO stability, assume an arbitrary bounded input |x[n]| ≤ M_x and compute a tight upper bound on |y[n]|. For discrete first-order IIR leaky accumulator y[n] = α y[n−1] + x[n] (|α| < 1), unrolling recursion yields y[n] = ∑_{k=0}^∞ α^k x[n−k]. Taking magnitudes gives |y[n]| ≤ M_x ∑ |α|^k = M_x / (1 − |α|) < ∞! Conversely, α = 1 gives ∑ x[n−k], which diverges linearly for a bounded constant step x[n] = u[n].",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 2.1 — BIBO-stable leaky feedback gain (|α| = 0.8 → max gain 5×) vs. unstable integrator growth (α = 1).",
    },
    equations: [
      {
        label: "BIBO Stability Gain Bound for Leaky Feedback",
        latex: "y[n] = \\alpha y[n-1] + x[n], \\qquad |\\alpha| < 1 \\implies |y[n]| \\le \\frac{M_x}{1 - |\\alpha|}",
        variables: [
          { symbol: "\\alpha", meaning: "Feedback decay pole coefficient", unit: "dimensionless" },
          { symbol: "M_x", meaning: "Uniform upper bound on input |x[n]|", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Unroll difference recursion y[n] = x[n] + α x[n−1] + α² x[n−2] + ... from rest.",
      "Apply triangle inequality assuming bounded |x[n − k]| ≤ M_x: |y[n]| ≤ M_x ∑_{k=0}^∞ |α|^k.",
      "Evaluate convergent geometric series 1 / (1 − |α|) strictly valid whenever |α| < 1.",
    ],
    workedExample: {
      title: "BIBO Stability Ceiling of a Discrete Leaky Integrator",
      given: "Causal discrete filter y[n] = 0.80 y[n − 1] + x[n] starting from rest, driven by an arbitrary bounded signal with |x[n]| ≤ 2.0 V.",
      required: "Determine BIBO stability and compute the worst-case output voltage ceiling |y[n]|_max.",
      formulaLatex: "|y[n]|_{\\max} = M_x \\sum_{k=0}^{\\infty} |0.80|^k = \\frac{M_x}{1 - 0.80}",
      substitution: "|y[n]|_max = 2.0 / (1 − 0.80)",
      calculation: "2.0 / 0.20 = 10.0 V",
      finalAnswer: "BIBO Stable,  Worst-case output bound = 10.0 V",
      interpretation:
        "Even under worst-case constant DC +2.0 V input forever, output settles asymptotically to +10.0 V rather than overflowing.",
    },
    applications: [
      "DC offset blockers pair a causal high-pass accumulator y[n] = x[n] − x[n−1] + 0.995 y[n−1] safely inside |α| < 1.",
      "Time-compression operations y(t) = x(2t) look ahead at t > 0 (for t = 1, needs x(2)), proving they are strictly non-causal!",
    ],
    commonMistakes: [
      "Mistaking an ideal integrator y(t) = ∫_{-∞}^t x(τ)dτ for BIBO stable (feeding a constant bounded 1 V step sends y(t) = t → ∞).",
      "Assuming y(t) = x(t + 1) becomes causal just because the formula looks simple—it predicts 1 second into the future.",
    ],
    summary: [
      "Real-time physical hardware requires causality (no future input dependence) and BIBO stability (bounded outputs for every bounded input).",
      "Feedback poles inside the unit circle (|α| < 1) ensure geometric convergence and bounded steady output.",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch2-q1",
        type: "conceptual",
        prompt: "Which system property is VIOLATED by the time-compression operation y(t) = x(2t)?",
        options: ["Causality", "Linearity", "Memorylessness everywhere"],
        correctIndex: 0,
        explanation: "At t = +3 s, y(3) requires future input x(6), violating causality.",
        wrongReason: "Time scaling preserves linearity (superposition), not causality or time-invariance.",
        chapterRef: "ch-02-continuous-and-discrete-time-sys",
      },
      {
        id: "sig-ch2-q2",
        type: "numerical",
        prompt: "If a causal filter follows y[n] = 0.5 y[n−1] + x[n] and input satisfies |x[n]| ≤ 3.0, what is the worst-case steady bound on |y[n]|?",
        options: ["6.0", "3.0", "1.5"],
        correctIndex: 0,
        explanation: "Max DC gain = 1 / (1 − 0.5) = 2, giving 2 × 3.0 = 6.0.",
        wrongReason: "Evaluate geometric series sum M_x / (1 − |α|).",
        chapterRef: "ch-02-continuous-and-discrete-time-sys",
      },
      {
        id: "sig-ch2-q3",
        type: "mcq",
        prompt: "Why is an ideal continuous-time integrator y(t) = ∫_{-∞}^t x(τ) dτ NOT BIBO stable?",
        options: [
          "A bounded step input x(t) = 1·u(t) produces linearly unbounded output y(t) = t → ∞",
          "Integrators are nonlinear",
          "Integrators require future inputs",
        ],
        correctIndex: 0,
        explanation: "Since constant +1 is bounded by M_x = 1 yet ∫₀^t 1 dτ = t grows without bound, BIBO fails.",
        wrongReason: "Integrators are linear and causal, yet marginally unstable for BIBO inputs.",
        chapterRef: "ch-02-continuous-and-discrete-time-sys",
      },
      {
        id: "sig-ch2-q4",
        type: "conceptual",
        prompt: "Is the rectification block y(t) = |x(t)| invertible?",
        options: [
          "No, because +5 V and −5 V produce the identical output +5 V",
          "Yes, via square-root inversion",
          "Yes, because it is memoryless",
        ],
        correctIndex: 0,
        explanation: "Once sign information is erased, distinct inputs map onto identical outputs, breaking 1-to-1 invertibility.",
        wrongReason: "Memoryless does not imply invertible.",
        chapterRef: "ch-02-continuous-and-discrete-time-sys",
      },
      {
        id: "sig-ch2-q5",
        type: "application",
        prompt: "Which modification converts a non-causal 3-tap symmetric smoother y[n] = (x[n−1] + x[n] + x[n+1])/3 into a causal real-time streaming DSP filter?",
        options: [
          "Delay output by 1 sample: y_causal[n] = (x[n−2] + x[n−1] + x[n])/3",
          "Square every input sample",
          "Drop x[n+1] without changing coefficients",
        ],
        correctIndex: 0,
        explanation: "Shifting indices back by 1 sample makes output depend strictly on n, n−1, and n−2 while keeping identical smoothed shape (1 sample latency).",
        wrongReason: "Adding pure latency aligns offline non-causal windows into causal hardware buffers.",
        chapterRef: "ch-02-continuous-and-discrete-time-sys",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lathi, B. P. Linear Systems and Signals.",
    ],
    furtherExploration: "Proceed to Chapter 3 to manipulate elementary building-block signals: impulses, steps, ramps, and affine time transforms.",
  },
  {
    id: "ch-03-elementary-signals-and-signal-op",
    number: 3,
    title: "Elementary Signals and Signal Operations",
    readingMinutes: 15,
    badgeTitle: "IMPULSE & SHIFT OPERATOR",
    introduction: {
      overview:
        "Arbitrary waveforms are built and dissected using three fundamental singularity/elementary primitives—the unit impulse δ, unit step u, and complex exponential—paired with affine time shifting, reversal, and scaling.",
      whyItMatters:
        "Ordering time shifting vs. time scaling wrongly flips signals to completely wrong timestamps, while misapplying Dirac sifting invalidates impulse-response derivations.",
      realWorldConnection:
        "Radar range-gate delays, ultrasound beamforming, and digital time-stretching codecs execute chained x(at − b) affine time operations every microsecond.",
      prerequisites: "Chapter 1 continuous/discrete definitions.",
    },
    prerequisiteBridge:
      "Introduces continuous Dirac δ(t) and discrete Kronecker δ[n] primitives plus affine time-axis transforms used directly in Chapter 5 convolution.",
    equationIds: ["SIG-ELEM-001"],
    labPredictionPrompt:
      "Find the exact active time interval [t_start, t_end] of y(t) = x(2t − 4) if parent pulse x(t) exists strictly on [0, 6] s.",
    learningObjectives: [
      "Contrast continuous Dirac delta δ(t) (unit area distribution) against discrete unit sample δ[n] (unit height 1 at n = 0).",
      "Apply the Dirac sifting property ∫ f(t) δ(t − t_0) dt = f(t_0) and impulse scaling δ(a t) = (1/|a|) δ(t).",
      "Relate continuous step u(t) = ∫ δ(τ) dτ and discrete difference δ[n] = u[n] − u[n − 1].",
      "Execute combined time shift + time scale y(t) = x(a t − b) cleanly without ordering errors.",
    ],
    foundationalConcepts: [
      "Shift-First Rule for y(t) = x(a t − b): always shift time first to form x(t − b) (delay by +b), THEN compress/scale t by factor a—equivalently solving 0 ≤ a t − b ≤ T_end directly!",
      "Dirac Sifting Integral: multiplying any continuous function f(t) by δ(t − t_0) and integrating across t_0 extracts exact point value f(t_0).",
      "Discrete vs. Continuous Unit Impulse: δ[n] equals 1 cleanly at n = 0 (dimensionless); δ(t) has infinite spike height with unit area (units s⁻¹).",
    ],
    detailedTheory: [
      {
        heading: "Unit Impulse, Step, and Generalized Sifting",
        body: "Continuous Dirac δ(t) is defined as a generalized distribution zero everywhere for t ≠ 0 while integrating to ∫_{-∞}^∞ δ(t) dt = 1. Under integration against any function continuous at t_0, ∫ f(t) δ(t − t_0) dt = f(t_0) ('sifting'). Scaling the argument changes width by 1/|a|, forcing ∫ δ(a t) dt = 1/|a| → δ(a t) = δ(t)/|a|. In discrete time, δ[n] = u[n] − u[n−1] requires no generalized limit.",
        assumptions: "Test function f(t) is continuous across the impulse location t = t_0.",
      },
      {
        heading: "Exact Precedence for Combined Time Operations",
        body: "Given parent waveform x(t) and target y(t) = x(a t − b) with a > 1: first shift x(t) right by b to get v(t) = x(t − b), THEN compress v(t) by factor a to obtain v(a t) = x(a t − b). Notice net corner movement is b/a, NOT b! A foolproof shortcut sets original argument u = a t − b and solves directly for t = (u + b)/a at each landmark coordinate u.",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 3.1 — Affine time transformation mapping x(t) on [0, 6] s onto compressed delayed y(t) = x(2t − 4) on [2, 5] s.",
    },
    equations: [
      {
        label: "Dirac Sifting & Affine Time-Mapping Identity",
        latex: "\\int_{-\\infty}^{\\infty} f(t)\\,\\delta(t - t_0)\\,dt = f(t_0), \\qquad u = a t - b \\implies t = \\frac{u + b}{a}",
        variables: [
          { symbol: "\\delta(t-t_0)", meaning: "Shifted Dirac impulse at t_0", unit: "s⁻¹" },
          { symbol: "a", meaning: "Time compression (|a|>1) / expansion / reversal (<0) factor", unit: "dimensionless" },
          { symbol: "b", meaning: "Pre-scaling shift parameter", unit: "s" },
        ],
      },
    ],
    derivationSteps: [
      "For sifting, evaluate integrand factor f(t) right at impulse zero t − 2 = 0 → t = 2.",
      "For affine mapping y(t) = x(2t − 4) on parent domain u ∈ [0, 6], enforce 0 ≤ 2t − 4 ≤ 6.",
      "Add 4 across inequality (4 ≤ 2t ≤ 10) and divide by 2 to extract transformed domain t ∈ [2, 5] s.",
    ],
    workedExample: {
      title: "Dirac Sifting Evaluation & Combined Shift-Scale Interval",
      given: "(A) Integral I = ∫_{-∞}^∞ (t² + 3 cos(π t)) δ(t − 2) dt;  (B) Pulse x(t) nonzero on [0, 6] s transformed into y(t) = x(2t − 4).",
      required: "Exact integral value I and nonzero support interval [t_min, t_max] of y(t).",
      formulaLatex: "I = f(2), \\qquad 0 \\le 2t - 4 \\le 6",
      substitution: "I = (2)² + 3 cos(2π);  4 ≤ 2t ≤ 10",
      calculation: "I = 4 + 3(1) = 7.0;  t_min = 4/2 = 2.0 s,  t_max = 10/2 = 5.0 s (width 3.0 s)",
      finalAnswer: "I = 7.0,  Active interval of y(t) = [2.0 s, 5.0 s]",
      interpretation:
        "Even though −4 looks like a 4-second delay, scaling t by 2 cuts the net rightward shift to 4/2 = 2 s while halving pulse duration from 6 s down to 3 s.",
    },
    applications: [
      "Rectangular gate windows Π((t − t_c)/W) = u(t − t_c + W/2) − u(t − t_c − W/2) carve clean pulses out of continuous carriers.",
      "Piecewise ramp decomposition expresses trapezoidal waveforms cleanly as sums of shifted u(t) and r(t) terms for Laplace/Fourier transforms.",
    ],
    commonMistakes: [
      "Scaling time by 2 FIRST and then shifting by 4 (producing x(2(t − 4)) = x(2t − 8), wrong interval [4, 7]!).",
      "Leaving δ(t − t_0) inside the final answer of a definite sifting integral instead of collapsing to the scalar f(t_0).",
    ],
    summary: [
      "The sifting integral turns continuous multiplication by δ(t − t_0) into exact point sampling f(t_0).",
      "In y(t) = x(a t − b), solve argument boundaries directly via t = (u + b)/a to avoid shift-scale ordering errors.",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch3-q1",
        type: "numerical",
        prompt: "Evaluate ∫_{-∞}^∞ e^(−t) cos(π t) δ(t − 1) dt.",
        options: ["−e⁻¹ (≈ −0.368)", "+e⁻¹", "0"],
        correctIndex: 0,
        explanation: "Sifting evaluates f(1) = e⁻¹ cos(π) = −e⁻¹.",
        wrongReason: "Evaluate cos(π · 1) = −1 cleanly at t = 1.",
        chapterRef: "ch-03-elementary-signals-and-signal-op",
      },
      {
        id: "sig-ch3-q2",
        type: "numerical",
        prompt: "If pulse x(t) is nonzero on [−2, +4], over what interval is time-reversed shifted pulse y(t) = x(−t + 3) nonzero?",
        options: ["[−1, +5]", "[−7, −1]", "[+1, +7]"],
        correctIndex: 0,
        explanation: "Enforce −2 ≤ −t + 3 ≤ 4 → −5 ≤ −t ≤ 1 → −1 ≤ t ≤ 5.",
        wrongReason: "Always solve the double inequality u_min ≤ (−t + 3) ≤ u_max carefully.",
        chapterRef: "ch-03-elementary-signals-and-signal-op",
      },
      {
        id: "sig-ch3-q3",
        type: "mcq",
        prompt: "Which expression correctly represents a rectangular pulse of height 1 spanning strictly t ∈ [2, 5]?",
        options: ["u(t − 2) − u(t − 5)", "u(t + 2) − u(t + 5)", "δ(t − 2) − δ(t − 5)"],
        correctIndex: 0,
        explanation: "u(t − 2) turns on to +1 at t = 2, and −u(t − 5) subtracts 1 back down to 0 at t = 5.",
        wrongReason: "Delaying turn-on to +2 requires negative shift u(t − 2).",
        chapterRef: "ch-03-elementary-signals-and-signal-op",
      },
      {
        id: "sig-ch3-q4",
        type: "conceptual",
        prompt: "What happens to the area of δ(3 t) compared to standard δ(t)?",
        options: [
          "Area scales down to 1/3 because δ(3 t) = (1/3) δ(t)",
          "Area triples to 3",
          "Area stays identically 1",
        ],
        correctIndex: 0,
        explanation: "Substituting u = 3 t inside ∫ δ(3 t) dt gives ∫ δ(u) du / 3 = 1/3.",
        wrongReason: "Time compression squeezes unit-area impulses unless scaled back up.",
        chapterRef: "ch-03-elementary-signals-and-signal-op",
      },
      {
        id: "sig-ch3-q5",
        type: "application",
        prompt: "In discrete time, what is the sum ∑_{k=−∞}^n δ[k] for integer n ≥ 0?",
        options: ["u[n] = 1", "0", "n + 1"],
        correctIndex: 0,
        explanation: "Running sum of unit sample δ[k] hits 1 at k = 0 and stays 1 for all n ≥ 0 (unit step u[n]).",
        wrongReason: "Only one term (k = 0) in the sum is nonzero!",
        chapterRef: "ch-03-elementary-signals-and-signal-op",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lathi, B. P. Linear Systems and Signals.",
    ],
    furtherExploration: "Proceed to Chapter 4 to examine Linear Time-Invariant (LTI) systems and their complex-exponential eigenfunctions.",
  },
  {
    id: "ch-04-linear-time-invariant-systems",
    number: 4,
    title: "Linear Time-Invariant Systems",
    readingMinutes: 16,
    badgeTitle: "LTI EIGENFUNCTION ANALYST",
    introduction: {
      overview:
        "Linear Time-Invariant (LTI) systems occupy the mathematical sweet spot of signal engineering: they obey both input superposition and time-shift invariance, guaranteeing that complex sinusoids e^(jωt) emerge at the exact same frequency scaled strictly by transfer response H(jω).",
      whyItMatters:
        "If a system violates linearity or time-invariance, harmonics distort and frequency analysis breaks down; when LTI holds, sinusoidal steady-state analysis becomes trivial algebra.",
      realWorldConnection:
        "Linear passive RLC networks, FIR audio equalizers, and acoustic room acoustics all act as LTI channels whose eigenfunction H(jω) predicts exact tone amplitude and phase shifts.",
      prerequisites: "Chapter 2 system properties and complex phasors A ∠ θ.",
    },
    prerequisiteBridge:
      "Elevates Chapter 2 linearity and time-invariance into LTI eigenfunction theory—proving why sinusoidal tones keep their frequency intact through linear filters.",
    equationIds: ["SIG-LTI-001"],
    labPredictionPrompt:
      "Predict the steady-state output of LTI filter H(jω) = 10 / (1 + j ω/100) when driven simultaneously by a DC offset +6 and cosine 4 cos(100 t + 30°).",
    learningObjectives: [
      "Verify both Additivity + Homogeneity (Linearity) and Time-Shift Invariance rigorously on differential/difference equations.",
      "Prove that zero-input bias (affine offset y = 2x + 3) breaks homogeneity and additivity unless treated as small-signal incremental variation.",
      "Show that complex exponentials e^(jωt) and z^n are exact eigenfunctions of every continuous and discrete LTI system.",
      "Calculate multi-tone steady-state outputs directly by evaluating H(jω_k) at each driving frequency.",
    ],
    foundationalConcepts: [
      "Linearity (Superposition): T{a x_1 + b x_2} = a T{x_1} + b T{x_2}—zero input MUST yield zero output!",
      "Time Invariance: shifting input x(t − t_0) shifts output identically to y(t − t_0) without altering system shape.",
      "Sinusoidal Eigenfunction Theorem: an LTI system NEVER creates brand-new harmonic frequencies; it solely scales each incoming frequency ω by |H(jω)| and shifts phase by ∠H(jω).",
    ],
    detailedTheory: [
      {
        heading: "Testing Linearity and Time-Invariance Rigorously",
        body: "Always test Homogeneity (scaling input by k scales output by k) AND Additivity (input x_1 + x_2 yields y_1 + y_2). Notice simple affine offset y(t) = 3 x(t) + 5 FAILS linearity because doubling x(t) gives 6 x(t) + 5 ≠ 2(3 x(t) + 5)! Time-invariance requires T{x(t − t_0)} = y(t − t_0); explicit time multipliers like y(t) = t · x(t) or time-scaling y(t) = x(2t) violate time-invariance because the operator acts differently depending on clock origin t.",
        assumptions: "Zero initial stored energy prior to t → −∞ when evaluating forced steady-state sinusoidal response.",
      },
      {
        heading: "Complex Exponential Eigenfunctions and Frequency Response",
        body: "Feeding complex exponential x(t) = e^(jωt) into an LTI system characterized by impulse response h(t) gives y(t) = ∫ h(τ) e^(jω(t − τ)) dτ = e^(jωt) ∫ h(τ) e^(−jωτ) dτ = H(jω) e^(jωt). Because H(jω) is a pure frequency-dependent complex scalar, input A cos(ωt + φ) simply produces A|H(jω)| cos(ωt + φ + ∠H(jω)). By superposition, any sum of cosines evaluates independently frequency by frequency!",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 4.1 — LTI eigenfunction block scaling input A cos(ωt + φ) to A|H(jω)| cos(ωt + φ + ∠H(jω)) with zero harmonic distortion.",
    },
    equations: [
      {
        label: "LTI Sinusoidal Eigenfunction Superposition Theorem",
        latex: "x(t) = \\sum_k A_k \\cos(\\omega_k t + \\phi_k) \\xrightarrow{\\text{LTI } H(j\\omega)} y(t) = \\sum_k A_k |H(j\\omega_k)| \\cos(\\omega_k t + \\phi_k + \\angle H(j\\omega_k))",
        variables: [
          { symbol: "H(j\\omega_k)", meaning: "System complex frequency response evaluated at ω_k", unit: "dimensionless" },
          { symbol: "|H(j\\omega_k)|", meaning: "Magnitude gain at ω_k", unit: "V/V" },
          { symbol: "\\angle H(j\\omega_k)", meaning: "Phase shift added at ω_k", unit: "deg or rad" },
        ],
      },
    ],
    derivationSteps: [
      "Split input x(t) = 6 cos(0·t) + 4 cos(100 t + 30°) into separate frequency terms ω_0 = 0 and ω_1 = 100 rad/s.",
      "Evaluate H(j0) = 10 / (1 + j0) = 10 ∠ 0° and H(j100) = 10 / (1 + j1) = (10/√2) ∠ −45°.",
      "Multiply amplitudes and add phases independently via linearity.",
    ],
    workedExample: {
      title: "Multi-Frequency Steady-State Output of an LTI Low-Pass Filter",
      given: "An LTI system with frequency response H(jω) = 10 / (1 + j ω / 100) is driven by two-term input x(t) = 6.0 + 4.0 cos(100 t + 30°).",
      required: "Steady-state output waveform y(t).",
      formulaLatex: "y(t) = 6.0|H(j0)| + 4.0|H(j100)|\\cos(100 t + 30^\\circ + \\angle H(j100))",
      substitution: "H(j0) = 10.0 ∠ 0°;  |H(j100)| = 10 / √(1² + 1²) = 10 / 1.4142 = 7.071;  ∠H(j100) = −arctan(1) = −45°",
      calculation: "DC output = 6.0 × 10.0 = 60.0;  AC amplitude = 4.0 × 7.071 = 28.28;  AC phase = +30° − 45° = −15°",
      finalAnswer: "y(t) = 60.0 + 28.28 cos(100 t − 15°)",
      interpretation:
        "Both frequencies preserve their exact frequency (0 rad/s and 100 rad/s) while the −3 dB corner at ω = 100 rad/s attenuates the AC component by 1/√2 and lags its phase by 45°.",
    },
    applications: [
      "Total Harmonic Distortion (THD) analyzers measure non-LTI nonlinearity precisely by injecting a pure sine and detecting newly created harmonic peaks 2f, 3f.",
      "Linear small-signal transistor models linearize nonlinear exponentials around a DC bias point specifically to unlock LTI frequency response tools.",
    ],
    commonMistakes: [
      "Declaring y[n] = 2 x[n] + 1 linear because it graphs as a straight line (it fails zero-in zero-out homogeneity!).",
      "Forgetting to evaluate H(jω) separately for EVERY frequency term in a multi-tone input.",
    ],
    summary: [
      "LTI systems preserve input superposition and time-shift symmetry.",
      "Complex exponentials are eigenfunctions of LTI systems—simplifying differential steady-state analysis into complex evaluation of H(jω_k).",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch4-q1",
        type: "conceptual",
        prompt: "Which of the following discrete equations defines a truly Linear AND Time-Invariant (LTI) system?",
        options: [
          "y[n] = 0.5 x[n] − 0.25 x[n − 2]",
          "y[n] = 3 x[n] + 2",
          "y[n] = n · x[n]",
        ],
        correctIndex: 0,
        explanation: "Constant-coefficient shifted difference sums satisfy both linearity and time invariance; +2 breaks linearity and multiplying by index n breaks time invariance.",
        wrongReason: "Check zero-in/zero-out for linearity and explicit time factors for shift invariance.",
        chapterRef: "ch-04-linear-time-invariant-systems",
      },
      {
        id: "sig-ch4-q2",
        type: "numerical",
        prompt: "An LTI filter has H(jω) = 4 / (1 + j ω/10). What is the steady-state output amplitude for x(t) = 5 cos(10 t)?",
        options: ["14.14 (10√2)", "20.0", "10.0"],
        correctIndex: 0,
        explanation: "|H(j10)| = 4 / √(1 + 1) = 4/√2 = 2.828; output amplitude = 5 × 2.828 = 14.14.",
        wrongReason: "Remember |1 + j| = √2, not 2.",
        chapterRef: "ch-04-linear-time-invariant-systems",
      },
      {
        id: "sig-ch4-q3",
        type: "mcq",
        prompt: "If you inject a pure 1.0 kHz sine wave into a physical audio system and detect 2.0 kHz and 3.0 kHz tones at the output, what MUST be true?",
        options: [
          "The system is nonlinear (violates LTI superposition)",
          "The system is non-causal",
          "Sampling caused aliasing without nonlinearity",
        ],
        correctIndex: 0,
        explanation: "An LTI continuous system can ONLY output frequencies already present in its input.",
        wrongReason: "Harmonic generation (2f, 3f) is the hallmark signature of nonlinear distortion.",
        chapterRef: "ch-04-linear-time-invariant-systems",
      },
      {
        id: "sig-ch4-q4",
        type: "conceptual",
        prompt: "Why is e^(s t) called an 'eigenfunction' of any continuous LTI system?",
        options: [
          "Passing e^(s t) through the system returns the identical waveform e^(s t) multiplied purely by a scalar H(s)",
          "It always decays to zero",
          "It represents unit impulse δ(t)",
        ],
        correctIndex: 0,
        explanation: "By analogy with matrix eigenvectors A·v = λ·v, T{e^(st)} = H(s) e^(st).",
        wrongReason: "Complex exponentials pass through LTI operators unchanged in frequency/shape.",
        chapterRef: "ch-04-linear-time-invariant-systems",
      },
      {
        id: "sig-ch4-q5",
        type: "application",
        prompt: "Why does y(t) = x(2 t) fail Time-Invariance?",
        options: [
          "Delaying input by t_0 produces x(2 t − t_0), whereas delaying the system output by t_0 gives x(2(t − t_0)) = x(2 t − 2 t_0) ≠ x(2 t − t_0)",
          "Time compression breaks linearity",
          "It amplifies amplitude by 2",
        ],
        correctIndex: 0,
        explanation: "Time compression halves any input delay too, mismatching pure output delay by t_0.",
        wrongReason: "Test T{x(t − t_0)} explicitly vs. y(t − t_0).",
        chapterRef: "ch-04-linear-time-invariant-systems",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lathi, B. P. Linear Systems and Signals.",
    ],
    furtherExploration: "Proceed to Chapter 5 to express arbitrary LTI input-output calculations universally in the time domain via Convolution.",
  },
  {
    id: "ch-05-convolution-and-impulse-response",
    number: 5,
    title: "Convolution and Impulse Response",
    readingMinutes: 17,
    badgeTitle: "CONVOLUTION ENGINE SPECIALIST",
    introduction: {
      overview:
        "Because any signal decomposes into a continuous/discrete superposition of shifted unit impulses, knowing a single function—an LTI system's Impulse Response h—uniquely determines its exact output y = x * h for EVERY possible input waveform.",
      whyItMatters:
        "Convolution powers digital FIR filtering, acoustic reverb modeling, radar matched filtering, and convolutional neural network feature maps.",
      realWorldConnection:
        "Every concert hall reverb plugin records a balloon-pop room impulse response h[n] once and convolves dry studio audio through it in real time.",
      prerequisites: "Chapter 3 shifted unit impulses and Chapter 4 LTI superposition.",
    },
    prerequisiteBridge:
      "Combines Chapter 3 impulse sifting with Chapter 4 LTI superposition to derive continuous convolution integrals and finite discrete convolution sums (bridging to LAB-18 DSP).",
    equationIds: ["SIG-CONV-001"],
    labPredictionPrompt:
      "Compute the 5-sample convolution output of x[n] = {2, −1, 3} passed through FIR filter h[n] = {1, 2, −1} and check the sum-of-values invariant.",
    learningObjectives: [
      "Derive discrete convolution y[n] = ∑ x[k] h[n − k] directly from impulse sifting x[n] = ∑ x[k] δ[n − k] and LTI properties.",
      "Compute continuous and discrete convolutions using flip-and-slide overlap limits and tabular multiplication.",
      "Determine output sequence duration L_y = L_x + L_h − 1 and verify results with the convolution sum-check ∑y = (∑x)(∑h).",
      "Express Causality (h(t) = 0 for t < 0) and BIBO Stability (∫|h(t)|dt < ∞) strictly in terms of impulse response h.",
    ],
    foundationalConcepts: [
      "Impulse Response h(t) = T{δ(t)}: complete fingerprint of an LTI system.",
      "Algebraic Properties: convolution commutes (x * h = h * x), associates (x * (h_1 * h_2) = (x * h_1) * h_2), and distributes over addition.",
      "Output Support Span & Checksum: convolving finite sequences of lengths M and N produces length M + N − 1 whose total sum satisfies ∑y[n] = (∑x[k])·(∑h[m]).",
    ],
    detailedTheory: [
      {
        heading: "Impulse Decomposition and the Convolution Sum/Integral",
        body: "Writing arbitrary discrete input as x[n] = ∑_{k=−∞}^∞ x[k] δ[n − k] and applying linearity + time-invariance sends each shifted impulse δ[n − k] cleanly to h[n − k], producing y[n] = ∑_{k=−∞}^∞ x[k] h[n − k] = (x * h)[n]. In continuous time, integrals replace sums: y(t) = ∫_{-∞}^∞ x(τ) h(t − τ) dτ. Flipping h(−τ), sliding by +t to h(t − τ), multiplying overlap, and integrating gives y(t) geometrically.",
        assumptions: "Linear Time-Invariant system initially at rest.",
      },
      {
        heading: "Cascaded Blocks, Causality, and Stability via h",
        body: "Cascading two LTI stages h_1 and h_2 in series collapses into one equivalent impulse response h_eq = h_1 * h_2 (independent of stage ordering!). Meanwhile, an LTI system is Causal iff h(t) = 0 for all t < 0 (cannot react before impulse fires at t = 0) and BIBO Stable iff its impulse response is absolutely integrable/summable: ∫|h(t)|dt < ∞ or ∑|h[n]| < ∞.",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 5.1 — Graphical flip-and-slide convolution overlap alongside cascaded LTI block equivalence h_eq = h_1 * h_2.",
    },
    equations: [
      {
        label: "Continuous & Discrete LTI Convolution",
        latex: "y(t) = \\int_{-\\infty}^{\\infty} x(\\tau) h(t - \\tau)\\,d\\tau, \\qquad y[n] = \\sum_{k=-\\infty}^{\\infty} x[k] h[n - k], \\qquad L_y = L_x + L_h - 1",
        variables: [
          { symbol: "h(t), h[n]", meaning: "LTI system unit impulse response", unit: "s⁻¹ or dimensionless" },
          { symbol: "L_x, L_h, L_y", meaning: "Discrete finite sequence sample lengths", unit: "samples" },
        ],
      },
    ],
    derivationSteps: [
      "Represent finite sequences x[0..2] = {2, −1, 3} and h[0..2] = {1, 2, −1}; verify output length L_y = 3 + 3 − 1 = 5 (indices n = 0..4).",
      "Compute each diagonal product sum y[n] = ∑ x[k] h[n − k] across valid indices.",
      "Verify arithmetic immediately via checksum ∑y = (∑x)(∑h).",
    ],
    workedExample: {
      title: "Discrete Finite Convolution & Checksum Verification",
      given: "Causal input x[n] = {2, −1, 3} (for n = 0, 1, 2) passes through LTI FIR filter h[n] = {1, 2, −1} (for n = 0, 1, 2).",
      required: "Exact output sequence y[n] for n = 0..4 and checksum confirmation.",
      formulaLatex: "y[n] = \\sum_{k=0}^{2} x[k]\\,h[n - k]",
      substitution: "y[0] = 2(1);  y[1] = 2(2) + (−1)(1);  y[2] = 2(−1) + (−1)(2) + 3(1);  y[3] = (−1)(−1) + 3(2);  y[4] = 3(−1)",
      calculation: "y[0] = 2;  y[1] = 3;  y[2] = −1;  y[3] = 7;  y[4] = −3. Checksum: ∑x = 4, ∑h = 2 → (4)(2) = 8; ∑y = 2+3−1+7−3 = 8 ✓",
      finalAnswer: "y[n] = {2, 3, −1, 7, −3} for n = 0, 1, 2, 3, 4",
      interpretation:
        "Every sample matches the sliding inner product, and the 8 = 4 × 2 sum invariant catches sign mistakes instantaneously.",
    },
    applications: [
      "Edge-detection Sobel filters in computer vision execute 2D spatial convolution kernels across image pixel arrays.",
      "Step response s(t) of any LTI system equals the running integral (or cumulative sum) of its impulse response h.",
    ],
    commonMistakes: [
      "Multiplying x[k] · h[k] element-by-element without flipping h (which computes zero-lag correlation instead of convolution!).",
      "Forgetting that non-overlapping bounds start at n_min = n_x,min + n_h,min and end at n_max = n_x,max + n_h,max.",
    ],
    summary: [
      "Impulse response h uniquely characterizes any LTI system via time-domain convolution y = x * h.",
      "Causality requires h(t) = 0 for t < 0; BIBO stability requires finite absolute integral/sum of h.",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch5-q1",
        type: "numerical",
        prompt: "Convolving a 6-sample signal x[n] with a 4-sample impulse response h[n] produces a valid output sequence of how many samples?",
        options: ["9 samples", "10 samples", "24 samples"],
        correctIndex: 0,
        explanation: "L_y = L_x + L_h − 1 = 6 + 4 − 1 = 9 samples.",
        wrongReason: "Subtract 1 so overlapping index 0 isn't double-counted.",
        chapterRef: "ch-05-convolution-and-impulse-response",
      },
      {
        id: "sig-ch5-q2",
        type: "conceptual",
        prompt: "What does an LTI system impulse response h[n] look like if the system is STRICTLY Causal?",
        options: [
          "h[n] = 0 for every negative index n < 0",
          "h[n] = 0 for every positive index n > 0",
          "∑ |h[n]| = ∞",
        ],
        correctIndex: 0,
        explanation: "Response to an impulse occurring at n = 0 cannot appear before n = 0.",
        wrongReason: "Negative-index terms in h[n] respond before the trigger at n = 0.",
        chapterRef: "ch-05-convolution-and-impulse-response",
      },
      {
        id: "sig-ch5-q3",
        type: "numerical",
        prompt: "If x[n] = {1, 2, 1} and h[n] = {3, 1} (starting at n = 0), what must the sum of ALL samples of y[n] = (x * h)[n] equal?",
        options: ["16", "8", "12"],
        correctIndex: 0,
        explanation: "∑y = (∑x)(∑h) = (1 + 2 + 1)(3 + 1) = 4 × 4 = 16.",
        wrongReason: "Evaluate the discrete DC gain convolution checksum (∑x)(∑h).",
        chapterRef: "ch-05-convolution-and-impulse-response",
      },
      {
        id: "sig-ch5-q4",
        type: "mcq",
        prompt: "What is the exact result of convolving ANY continuous signal x(t) with a shifted impulse δ(t − 5)?",
        options: ["x(t − 5)", "x(5)", "5 x(t)"],
        correctIndex: 0,
        explanation: "δ(t − t_0) acts as the shift identity under convolution: x(t) * δ(t − t_0) = x(t − t_0).",
        wrongReason: "Convolution returns a function of t, not a scalar number x(5).",
        chapterRef: "ch-05-convolution-and-impulse-response",
      },
      {
        id: "sig-ch5-q5",
        type: "application",
        prompt: "If two identical LTI RC filters each having impulse response h(t) = e^(−t) u(t) are buffered in series, what condition guarantees the overall cascade is BIBO stable?",
        options: [
          "Individual impulse responses are absolutely integrable (∫|h_1|dt < ∞ and ∫|h_2|dt < ∞)",
          "Both filters must be even functions",
          "Input amplitude must stay below 1 V",
        ],
        correctIndex: 0,
        explanation: "Since ∫|h_1 * h_2|dt ≤ (∫|h_1|dt)(∫|h_2|dt), cascading two BIBO-stable LTI blocks is always BIBO stable.",
        wrongReason: "Check absolute integrability of impulse responses.",
        chapterRef: "ch-05-convolution-and-impulse-response",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lathi, B. P. Linear Systems and Signals.",
    ],
    furtherExploration: "Proceed to Chapter 6 to decompose periodic waves into discrete harmonic line spectra via Fourier Series.",
  },
];
