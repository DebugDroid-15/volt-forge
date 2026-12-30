import { ChapterContent } from "@/types/learning";

export const ANALOG_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-frequency-response-and-bode-plots",
    number: 6,
    title: "Frequency Response and Bode Plots",
    readingMinutes: 16,
    badgeTitle: "BODE SPECTRUM ARCHITECT",
    introduction: {
      overview:
        "Analyzing cascaded analog filters across six decades of frequency becomes effortless when transfer functions H(s) = N(s)/D(s) are expressed in logarithmic decibels (20 log10 |H|) vs. logarithmic frequency, turning multiplication into simple graphical slope addition.",
      whyItMatters:
        "Bode magnitude and phase margins immediately reveal whether an amplifier or active feedback network amplifies cleanly or breaks into violent oscillation.",
      realWorldConnection:
        "Audio equalizers, MEMS sensor conditioning chains, and op-amp feedback compensation rely daily on reading pole/zero corner breaks directly off Bode plots.",
      prerequisites: "Chapter 3 RC frequency dividers and Chapter 5 RLC quadratic factors.",
    },
    prerequisiteBridge:
      "Transforms Chapters 3 and 5 differential circuits into s-domain transfer functions H(jω) and decibel/phase Bode construction rules.",
    equationIds: ["ANA-BODE-001"],
    labPredictionPrompt:
      "Sketch how H(s) = 10 / (1 + s / 10⁴) transitions in dB magnitude and degrees phase across ω = 10³, 10⁴, and 10⁵ rad/s.",
    learningObjectives: [
      "Convert transfer functions cleanly into Bode Standard Form isolating DC gain K, s^±N origin factors, simple poles/zeros (1 + jω/ω_p), and quadratic RLC pairs.",
      "Sketch straight-line asymptotic magnitude plots (±20 dB/decade per simple zero/pole, ±40 dB/dec per quadratic pair).",
      "Compute exact vs. asymptotic phase transitions (±45°/decade spanning 0.1 ω_p to 10 ω_p).",
      "Read −3 dB corner corrections and phase lag directly at pole/zero corners.",
    ],
    foundationalConcepts: [
      "Decibel Magnitude Conversion: |H|_dB = 20 log10 |H(jω)| converts cascaded gain multiplication into vertical addition.",
      "Simple Pole Break (1 / (1 + jω/ω_p)): contributes 0 dB/dec slope below ω_p, −20 dB/dec above ω_p (with −3.01 dB exact dip at ω_p), and −90° total phase lag centered at −45° at ω_p.",
      "Phase Slope Envelope: each simple pole bends phase smoothly over two decades [0.1 ω_p, 10 ω_p] at −45°/decade.",
    ],
    detailedTheory: [
      {
        heading: "Standard Bode Factorization and Magnitude Slopes",
        body: "Always rewrite rational H(jω) so constant terms inside every (1 + jω/ω_k) bracket equal 1: H(jω) = K (jω)^m ∏(1 + jω/ω_z) / ∏(1 + jω/ω_p). Constant gain K shifts the entire plot vertically by 20 log10|K| dB. An origin pole (1/jω) starts descending at −20 dB/dec passing 0 dB at ω = K. Every real zero adds +20 dB/dec upward slope starting at ω_z; every real pole bends slope downward by −20 dB/dec at ω_p.",
        assumptions: "Minimum-phase linear time-invariant systems (all poles/zeros in left-half s-plane).",
      },
      {
        heading: "Asymptotic Phase Approximation and Exact Error Bounds",
        body: "Phase angles add algebraically: ∠H = Σ∠(zeros) − Σ∠(poles). For an isolated simple pole (1 + jω/ω_p)⁻¹, exact phase is −arctan(ω/ω_p): −5.7° at 0.1ω_p, −45° at ω_p, and −84.3° at 10ω_p. Straight-line Bode phase draws 0° below 0.1ω_p, a constant −45°/decade ramp hitting −45° at ω_p, and −90° above 10ω_p—matching exact phase within ~5.7°.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 6.1 — Straight-line asymptotic Bode magnitude (−20 dB/dec) and phase (−45°/dec over two decades) showing exact −3 dB corner offset.",
    },
    equations: [
      {
        label: "Decibel Gain & Simple Pole Magnitude/Phase",
        latex: "|H|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|, \\qquad H(j\\omega) = \\frac{K}{1 + j\\omega/\\omega_p} \\implies \\angle H = -\\arctan\\!\\left(\\frac{\\omega}{\\omega_p}\\right)",
        variables: [
          { symbol: "K", meaning: "Low-frequency DC gain", unit: "V/V" },
          { symbol: "\\omega_p", meaning: "Pole corner angular frequency", unit: "rad/s" },
          { symbol: "\\angle H", meaning: "Transfer phase shift", unit: "deg or rad" },
        ],
      },
    ],
    derivationSteps: [
      "Factor H(s) into standard time-constant form isolating DC gain K = 10 and corner ω_p = 10⁴ rad/s.",
      "Evaluate flat low-frequency asymptote 20 log10(10) = +20 dB up to ω_p, then descend at −20 dB/decade above ω_p.",
      "Compute exact magnitude 20 log10(10 / √(1 + (ω/ω_p)²)) and phase −arctan(ω/ω_p) at ω_p and 10 ω_p.",
    ],
    workedExample: {
      title: "Asymptotic vs. Exact Bode Evaluation of Single-Pole Amplifier",
      given: "Amplifier transfer function H(s) = 10 / (1 + s / 10⁴), evaluated at corner ω_1 = 10⁴ rad/s and one decade higher ω_2 = 10⁵ rad/s.",
      required: "DC gain in dB, exact magnitude & phase at ω_1, and exact vs. asymptotic magnitude at ω_2.",
      formulaLatex: "|H(j\\omega)|_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{10}{\\sqrt{1+(\\omega/10^4)^2}}\\right), \\qquad \\angle H = -\\arctan\\!\\left(\\frac{\\omega}{10^4}\\right)",
      substitution: "DC: 20 log10(10) = +20.0 dB;  At ω_1 = 10⁴: denom = √2;  At ω_2 = 10⁵: denom = √101",
      calculation: "At ω_1: 20 − 3.01 = +16.99 dB, ∠ = −45.0°;  At ω_2: exact = 20 log10(10/10.05) = −0.043 dB (asymptote = 0.0 dB), ∠ = −arctan(10) = −84.29°",
      finalAnswer: "DC: +20.0 dB;  ω_1: +17.0 dB ∠ −45°;  ω_2: −0.04 dB (0 dB asymp.) ∠ −84.3°",
      interpretation:
        "Straight-line asymptotes sit only 3 dB above the exact curve right at the corner frequency and converge within 0.04 dB just one decade away.",
    },
    applications: [
      "Dominant-pole frequency compensation shapes internal op-amp Bode magnitude smoothly at −20 dB/dec down past 0 dB unity gain so feedback loops stay stable.",
      "Cascade audio crossovers pair high-pass and low-pass Bode slopes summing cleanly across speaker drivers.",
    ],
    commonMistakes: [
      "Using 10 log10 instead of 20 log10 for voltage/current transfer magnitude ratios.",
      "Forgetting to divide out constants first when writing standard Bode factors (e.g., rewriting (s + 500) as 500(1 + s/500) before reading DC gain!).",
    ],
    summary: [
      "Bode plots convert multiplicative pole/zero factors into additive dB magnitude slopes (±20 dB/dec) and phase ramps (±45°/dec).",
      "Simple real poles bend slope downward by −20 dB/dec with −3 dB exact corner correction and −45° midpoint phase lag.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch6-q1",
        type: "numerical",
        prompt: "What is the Bode decibel representation of a voltage transfer gain |H| = 100?",
        options: ["+40 dB", "+20 dB", "+100 dB"],
        correctIndex: 0,
        explanation: "20 log10(100) = 20 × 2 = +40 dB.",
        wrongReason: "Use 20 log10(|H|) for voltage ratios (10 log10 is for power ratios).",
        chapterRef: "ch-06-frequency-response-and-bode-plots",
      },
      {
        id: "ana-ch6-q2",
        type: "conceptual",
        prompt: "If a 2-stage low-pass filter has two coincident real poles at f_p = 1 kHz, what is its high-frequency magnitude roll-off slope well above 1 kHz?",
        options: ["−40 dB/decade", "−20 dB/decade", "−6 dB/decade"],
        correctIndex: 0,
        explanation: "Each real pole contributes −20 dB/decade, so two poles add to −40 dB/decade (−12 dB/octave).",
        wrongReason: "Slopes add algebraically per pole order.",
        chapterRef: "ch-06-frequency-response-and-bode-plots",
      },
      {
        id: "ana-ch6-q3",
        type: "mcq",
        prompt: "At a real left-half-plane ZERO ω = ω_z in H(s) = 1 + s/ω_z, what is the asymptotic magnitude and phase contribution?",
        options: [
          "Magnitude bends UP by +20 dB/dec with phase advancing +45° at ω_z toward +90°",
          "Magnitude drops −20 dB/dec with −45° lag",
          "Zero change in slope",
        ],
        correctIndex: 0,
        explanation: "Zeros lie in the numerator, raising gain above ω_z and adding phase lead.",
        wrongReason: "Remember numerator zeros add positive slope/phase, denominator poles subtract them.",
        chapterRef: "ch-06-frequency-response-and-bode-plots",
      },
      {
        id: "ana-ch6-q4",
        type: "numerical",
        prompt: "Across how many frequency decades does a single real pole's straight-line phase ramp transition from 0° to −90°?",
        options: ["2 decades (from 0.1 ω_p to 10 ω_p)", "1 decade", "4 decades"],
        correctIndex: 0,
        explanation: "Descending at −45°/decade spans 90° / 45° = 2 decades centered around ω_p.",
        wrongReason: "Wait one decade below ω_p (0.1 ω_p) to start, and one decade above ω_p (10 ω_p) to finish.",
        chapterRef: "ch-06-frequency-response-and-bode-plots",
      },
      {
        id: "ana-ch6-q5",
        type: "application",
        prompt: "What must be checked first before reading DC gain from H(s) = 2000 / (s + 400)?",
        options: [
          "Factor 400 out of the denominator to put it in standard form 5 / (1 + s/400), showing DC gain = 5 (+14 dB), NOT 2000",
          "Multiply 2000 × 400",
          "Drop the s term completely",
        ],
        correctIndex: 0,
        explanation: "Setting s = 0 directly shows H(0) = 2000/400 = 5, matching standard Bode factor K = 5.",
        wrongReason: "Unfactored pole terms (s + a) hide part of the true DC gain inside constant a.",
        chapterRef: "ch-06-frequency-response-and-bode-plots",
      },
    ],
    references: [
      "Alexander, C. K., & Sadiku, M. N. O. Fundamentals of Electric Circuits.",
      "Sedra, A. S., & Smith, K. C. Microelectronic Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 7 to introduce Operational Amplifiers, negative feedback stability, Gain-Bandwidth Product, and Slew Rate.",
  },
  {
    id: "ch-07-operational-amplifier-fundamenta",
    number: 7,
    title: "Operational Amplifier Fundamentals",
    readingMinutes: 16,
    badgeTitle: "OP-AMP FEEDBACK ENGINEER",
    introduction: {
      overview:
        "An Operational Amplifier is a high-gain differential-input voltage amplifier engineered specifically to wrap inside negative feedback networks—trading huge raw open-loop gain (10⁵+) for ultra-precise closed-loop gain fixed solely by passive resistors.",
      whyItMatters:
        "Ideal op-amp rules fail rapidly as frequency rises or signal swings speed up; Gain-Bandwidth Product (GBW) and Slew Rate (SR) dictate whether real amplifiers distort fast pulses.",
      realWorldConnection:
        "Every ADC driver, photodiode transimpedance front end, and thermocouple amplifier is bounded simultaneously by small-signal GBW, large-signal Slew Rate, and Common-Mode Rejection Ratio (CMRR).",
      prerequisites: "Chapter 6 single-pole Bode roll-off and Chapter 1 circuit nodal analysis.",
    },
    prerequisiteBridge:
      "Applies Chapter 6 single-pole dominant-pole Bode roll-off directly to op-amp Gain-Bandwidth trade-offs, differential virtual-short constraints, and large-signal slew limits.",
    equationIds: ["ANA-OPAMP-001"],
    labPredictionPrompt:
      "Check which speed bottleneck hits first when driving a 5.0 V-peak sine wave at Gain = +20 through an op-amp with GBW = 12 MHz and Slew Rate = 15 V/µs.",
    learningObjectives: [
      "Explain the two Golden Rules of ideal negative-feedback op-amps (zero input bias current and virtual short V₊ ≈ V₋).",
      "Compute closed-loop gain desensitization A_cl = A_OL / (1 + β A_OL) ≈ 1/β.",
      "Calculate closed-loop −3 dB small-signal bandwidth f_−3dB = GBW / (1 + R_f / R_1) from dominant-pole Gain-Bandwidth Product.",
      "Calculate full-power large-signal Slew Rate frequency limit f_FPBW = SR / (2π V_pk).",
    ],
    foundationalConcepts: [
      "Negative Feedback & Virtual Short: huge differential open-loop gain A_OL drives V₊ − V₋ = V_out/A_OL → 0 as long as negative feedback keeps the op-amp unsaturated.",
      "Gain-Bandwidth Product Conservation: an internally compensated op-amp rolls off at −20 dB/dec, locking Closed-Loop Noise Gain × Bandwidth = GBW = constant.",
      "Slew Rate Distortion: limited internal tail current charging the compensation capacitor caps max output slope |dV_out/dt| ≤ SR, turning fast high-amplitude sine waves into triangle waves.",
    ],
    detailedTheory: [
      {
        heading: "Closed-Loop Negative Feedback and Virtual Short",
        body: "An ideal op-amp exhibits infinite open-loop gain A_OL, infinite input impedance, zero output impedance, and infinite CMRR. Wrapping feedback fraction β = V_f/V_out back to the inverting pin creates closed-loop gain A_cl = A_OL / (1 + β A_OL). Whenever loop gain T = β A_OL ≫ 1, closed-loop gain simplifies to 1/β—completely independent of transistor process variation or temperature!",
        assumptions: "Internally unity-gain-compensated dominant-pole op-amp operating within linear supply output rails.",
      },
      {
        heading: "GBW Small-Signal Limit vs. Slew Rate Large-Signal Limit",
        body: "Real compensated op-amps have a low dominant open-loop pole (e.g. ~10 Hz) falling at −20 dB/dec until crossing 0 dB at f_t = GBW. Closing the loop with feedback sets closed-loop −3 dB corner at f_−3dB = β · GBW = GBW / NoiseGain (where NoiseGain = 1 + R_f/R_in for both inverting and non-inverting stages!). Independently, large-amplitude sinusoids V_pk sin(2πft) demand peak slope 2π f V_pk; exceeding SR causes severe nonlinear triangle-wave distortion above f_FPBW = SR / (2π V_pk).",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 7.1 — Open-loop vs. closed-loop op-amp Bode curves demonstrating constant Gain-Bandwidth Product trade-off.",
    },
    equations: [
      {
        label: "Op-Amp Gain-Bandwidth & Full-Power Slew Limit",
        latex: "f_{-3\\text{dB}} = \\frac{\\text{GBW}}{1 + R_f/R_1}, \\qquad f_{\\text{FPBW}} = \\frac{\\text{SR}}{2\\pi V_{\\text{pk}}}",
        variables: [
          { symbol: "\\text{GBW}", meaning: "Unity-gain Gain-Bandwidth Product", unit: "Hz" },
          { symbol: "1 + R_f/R_1", meaning: "Closed-loop Noise Gain", unit: "V/V" },
          { symbol: "\\text{SR}", meaning: "Op-amp maximum output slew rate", unit: "V/µs or V/s" },
          { symbol: "V_{\\text{pk}}", meaning: "Peak output sine amplitude", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Identify Noise Gain G_N = 1/β = 1 + R_f/R_1 (always ≥ 1 even in inverting topologies).",
      "Divide unity-gain frequency GBW by G_N to obtain small-signal −3 dB bandwidth f_−3dB.",
      "Differentiate V_out(t) = V_pk sin(2π f t) at peak slope 2π f V_pk ≤ SR and solve for f_FPBW.",
    ],
    workedExample: {
      title: "Small-Signal Bandwidth vs. Slew-Rate Distortion Ceiling",
      given: "An op-amp rated at GBW = 12.0 MHz and Slew Rate SR = 15.0 V/µs (1.5 × 10⁷ V/s) is configured for non-inverting gain +20 (1 + R_f/R_1 = 20) outputting peak amplitude V_pk = 5.0 V.",
      required: "Small-signal −3 dB bandwidth f_−3dB and full-power undistorted slew bandwidth f_FPBW.",
      formulaLatex: "f_{-3\\text{dB}} = \\frac{12.0\\text{ MHz}}{20}, \\qquad f_{\\text{FPBW}} = \\frac{15.0\\times 10^6\\text{ V/s}}{2\\pi \\times 5.0\\text{ V}}",
      substitution: "f_−3dB = 12.0 MHz / 20;  f_FPBW = 15,000,000 / 31.4159",
      calculation: "f_−3dB = 600 kHz;  f_FPBW = 477.5 kHz",
      finalAnswer: "Small-signal BW = 600 kHz,  Full-Power Slew BW = 477.5 kHz",
      interpretation:
        "Although small 50 mV signals pass cleanly up to 600 kHz, full 5 V-peak outputs start distorting into triangular slew clipping right above 477.5 kHz.",
    },
    applications: [
      "Common-Mode Rejection Ratio CMRR = 20 log10(A_d / A_cm) quantifies how cleanly differential stages reject 50/60 Hz mains hum common to both sensor leads.",
      "Decompensated op-amps disable unity-gain safety to double GBW when designers guarantee closed-loop gain ≥ 5 or 10.",
    ],
    commonMistakes: [
      "Computing inverting stage bandwidth as GBW / |A_inv| instead of GBW / NoiseGain = GBW / (1 + |A_inv|); for an inverting unity gain (−1), Noise Gain is 2, halving bandwidth to GBW/2!",
      "Assuming an op-amp wired with POSITIVE feedback still obeys the virtual short rule (positive feedback snaps directly into saturated rails!).",
    ],
    summary: [
      "Negative feedback locks V₊ ≈ V₋, trading massive open-loop gain for precision passive resistor ratios.",
      "Real op-amp speed is doubly constrained by small-signal GBW/NoiseGain and large-signal Slew Rate SR/(2π V_pk).",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch7-q1",
        type: "numerical",
        prompt: "A unity-gain-compensated op-amp has GBW = 10 MHz and is wired as an INVERTING amplifier with gain −1 (R_f = R_in = 10 kΩ). What is its small-signal −3 dB bandwidth?",
        options: ["5.0 MHz", "10.0 MHz", "2.5 MHz"],
        correctIndex: 0,
        explanation: "Noise gain is 1 + R_f/R_in = 1 + 1 = 2, so f_−3dB = 10 MHz / 2 = 5.0 MHz!",
        wrongReason: "Bandwidth depends on Noise Gain (1 + R_f/R_in = 2), NOT |A_inv| = 1.",
        chapterRef: "ch-07-operational-amplifier-fundamenta",
      },
      {
        id: "ana-ch7-q2",
        type: "conceptual",
        prompt: "When does the ideal op-amp 'virtual short' assumption (V₊ ≈ V₋) BREAK DOWN completely?",
        options: [
          "When feedback is positive or zero (open-loop comparator), or when output saturates at supply rails",
          "Whenever R_f > R_1",
          "Only in inverting configurations",
        ],
        correctIndex: 0,
        explanation: "Virtual short exists strictly because negative feedback drives differential error V₊ − V₋ toward zero inside the linear region.",
        wrongReason: "Without unsaturated negative feedback, the output slams into +VCC or −VEE.",
        chapterRef: "ch-07-operational-amplifier-fundamenta",
      },
      {
        id: "ana-ch7-q3",
        type: "numerical",
        prompt: "To pass a 10 V_pk sine wave cleanly at 100 kHz without slew-rate triangle distortion, what minimum op-amp Slew Rate is required?",
        options: ["6.28 V/µs", "1.0 V/µs", "0.63 V/µs"],
        correctIndex: 0,
        explanation: "SR_min = 2π f V_pk = 2π × 10⁵ × 10 = 6.283 × 10⁶ V/s = 6.28 V/µs.",
        wrongReason: "Check units carefully: 2π × 10⁵ Hz × 10 V = 6.28 V/µs.",
        chapterRef: "ch-07-operational-amplifier-fundamenta",
      },
      {
        id: "ana-ch7-q4",
        type: "mcq",
        prompt: "What happens visually on an oscilloscope when an amplifier hits its Slew Rate limit on a high-frequency sine input?",
        options: [
          "The rounded sine wave morphs into a straight-sided triangular wave of shrinking amplitude",
          "DC offset drops to 0 V",
          "Output gain doubles above GBW",
        ],
        correctIndex: 0,
        explanation: "Constant maximum dv/dt slope ±SR produces straight linear ramp segments (triangular waveform).",
        wrongReason: "Slew rate caps slope dv/dt rather than clipping amplitude flat at supply rails.",
        chapterRef: "ch-07-operational-amplifier-fundamenta",
      },
      {
        id: "ana-ch7-q5",
        type: "application",
        prompt: "Why does an op-amp need high CMRR when amplifying a 1 mV strain-gauge signal sitting on top of 1.5 V common-mode 60 Hz hum?",
        options: [
          "High CMRR suppresses the shared 1.5 V interference identically present on both inputs while amplifying the 1 mV difference",
          "High CMRR raises output voltage rails",
          "CMRR converts AC into DC automatically",
        ],
        correctIndex: 0,
        explanation: "Common-Mode Rejection Ratio measures suppression of V_cm = (V₊ + V₋)/2 relative to differential signal gain A_d.",
        wrongReason: "CMRR isolates tiny differential sensor voltages from huge common-mode pickup.",
        chapterRef: "ch-07-operational-amplifier-fundamenta",
      },
    ],
    references: [
      "Franco, S. Design with Operational Amplifiers and Analog Integrated Circuits.",
      "Sedra, A. S., & Smith, K. C. Microelectronic Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 8 to synthesize and compare inverting, non-inverting, summing, and differential op-amp building blocks.",
  },
  {
    id: "ch-08-inverting-and-non-inverting-ampl",
    number: 8,
    title: "Inverting and Non-Inverting Amplifiers",
    readingMinutes: 15,
    badgeTitle: "SIGNAL CONDITIONING ARCHITECT",
    introduction: {
      overview:
        "Different op-amp feedback topologies exhibit radically different input impedances, polarity, and DC offset sensitivity. Mastering inverting, non-inverting, summing, and difference stages enables clean analog signal conditioning across arbitrary sensor impedances.",
      whyItMatters:
        "Feeding a high-impedance sensor into a low-impedance inverting stage loads away your signal, while omitting bias-current balancing resistors drifts DC precision outputs off scale.",
      realWorldConnection:
        "Industrial instrumentation amplifiers pair dual high-Z_in non-inverting input buffers with a precision difference stage to achieve >100 MΩ input impedance and adjustable differential gain.",
      prerequisites: "Chapter 7 ideal op-amp virtual short and Chapter 1 Nodal KCL.",
    },
    prerequisiteBridge:
      "Applies Chapter 7's virtual-short rules into concrete closed-loop op-amp topologies, calculating input impedance Z_in, resistor ratios, and input bias-current offset cancellation.",
    equationIds: ["ANA-AMP-001"],
    labPredictionPrompt:
      "Compare input impedance Z_in seen by a sensor feeding an Inverting amplifier (R_in = 4.7 kΩ) vs. a Non-Inverting amplifier configured for identical |Gain| = 10.",
    learningObjectives: [
      "Derive gain and input impedance for Inverting (−R_f/R_in, Z_in = R_in) and Non-Inverting (1 + R_f/R_1, Z_in → ∞) amplifiers.",
      "Design Inverting Weighted Summing amplifiers and Transimpedance Amplifiers (TIA, V_out = −I_pd · R_f).",
      "Balance input bias current offset errors cleanly using matched non-inverting compensation resistor R_comp = R_1 || R_f.",
      "Analyze the 4-resistor Differential Amplifier and identify why resistor mismatch degrades CMRR.",
    ],
    foundationalConcepts: [
      "Virtual Ground (Inverting Stage): pinning V₊ = 0 holds V₋ ≈ 0, forcing Z_in = R_in and letting multiple currents sum cleanly into one zero-volt summing node without cross-talk.",
      "High-Z_in Voltage Follower & Non-Inverting Stage: input feeds V₊ directly (zero input current), isolating high-impedance sources completely.",
      "Bias Current Cancellation: making total DC resistance seen by V₊ equal R_1 || R_f matches I_B+ · R_comp = I_B− · (R_1 || R_f) so equal input bias currents cancel cleanly.",
    ],
    detailedTheory: [
      {
        heading: "Inverting vs. Non-Inverting Gain and Impedance Trade-Offs",
        body: "In an inverting stage with V₊ = 0, KCL at virtual-ground node V₋ gives (V_in − 0)/R_in + (V_out − 0)/R_f = 0 → V_out/V_in = −R_f/R_in. Its great advantage is gain flexibility (< 1 attenuation possible!) and easy multi-input summing; its limitation is finite input impedance R_in. Conversely, driving V₊ directly yields voltage divider V₋ = V_out · R_1 / (R_1 + R_f) = V_in → V_out/V_in = 1 + R_f/R_1 with ultra-high input impedance (GΩs) at minimum gain ≥ +1.",
        assumptions: "Ideal high-A_OL op-amp with matched small input bias currents I_B+ ≈ I_B−.",
      },
      {
        heading: "Bias-Current Balancing and Precision Difference Stages",
        body: "Real bipolar/JFET op-amp inputs draw small DC bias current I_B. Inside an inverting/non-inverting loop, I_B− flows through R_1 || R_f creating an unwanted DC output offset if V₊ sees 0 Ω. Adding R_comp = R_1 || R_f in series with V₊ develops identical voltage drop I_B+ R_comp, leaving only tiny input offset current error (I_B+ − I_B−) R_f. Similarly, a 4-resistor difference amplifier achieves V_out = (R_2/R_1)(V_2 − V_1) only when R_4/R_3 = R_2/R_1 tightly.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 8.1 — Inverting virtual-ground topology vs. high-Z_in non-inverting topology with bias compensation R_comp.",
    },
    equations: [
      {
        label: "Inverting, Non-Inverting & Bias-Compensation Design Equations",
        latex: "A_{v,\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}} \\;(Z_{\\text{in}}=R_{\\text{in}}), \\qquad A_{v,\\text{noninv}} = 1 + \\frac{R_f}{R_1}, \\qquad R_{\\text{comp}} = R_1 \\parallel R_f",
        variables: [
          { symbol: "R_f", meaning: "Feedback resistor between output and V₋", unit: "Ω" },
          { symbol: "R_{\\text{in}}, R_1", meaning: "Input / shunt resistor tied to V₋", unit: "Ω" },
          { symbol: "R_{\\text{comp}}", meaning: "Bias-current balancing resistor at V₊", unit: "Ω" },
        ],
      },
    ],
    derivationSteps: [
      "Solve non-inverting feedback resistor R_f = (A_v − 1) · R_1 from target gain A_v = +10 and R_1.",
      "Apply Thevenin DC resistance seen looking out of V₋ (with input/output grounded): R_eq− = R_1 || R_f.",
      "Set R_comp = R_1 || R_f at V₊ to zero out balanced input-bias-current DC error.",
    ],
    workedExample: {
      title: "Comparison of Gain-of-10 Inverting vs. Non-Inverting Stages",
      given: "Design two stages with |A_v| = 10: (A) Inverting with R_in = 4.70 kΩ; (B) Non-Inverting with R_1 = 2.00 kΩ.",
      required: "Feedback resistors R_f for both, input impedances Z_in, and DC bias-compensation resistor R_comp for Stage B.",
      formulaLatex: "R_{f,\\text{inv}} = 10 R_{\\text{in}}, \\qquad R_{f,\\text{noninv}} = (10 - 1) R_1, \\qquad R_{\\text{comp}} = R_1 \\parallel R_f",
      substitution: "Stage A: R_f = 10 × 4.70 kΩ;  Stage B: R_f = 9 × 2.00 kΩ;  R_comp = (2.00 × 18.0)/(2.00 + 18.0)",
      calculation: "Stage A: R_f = 47.0 kΩ, Z_in = 4.70 kΩ;  Stage B: R_f = 18.0 kΩ, Z_in ≈ ∞, R_comp = 36/20 = 1.80 kΩ",
      finalAnswer: "Inv: R_f = 47 kΩ, Z_in = 4.7 kΩ;  Non-Inv: R_f = 18 kΩ, Z_in ≈ ∞, R_comp = 1.80 kΩ",
      interpretation:
        "Both stages deliver 10× magnitude gain, but only Stage B presents near-infinite impedance to delicate sensors while R_comp = 1.80 kΩ cancels symmetric bias drift.",
    },
    applications: [
      "Photodiode Transimpedance Amplifiers (TIAs) rely on the virtual ground of an inverting loop to hold zero bias across the photodiode while converting nanoamps cleanly into volts (V_out = −I_pd R_f).",
      "DAC audio summing mixers add multiple channels linearly into one virtual-ground node with zero inter-channel crosstalk.",
    ],
    commonMistakes: [
      "Forgetting the '1 +' in non-inverting gain (writing R_f/R_1 instead of 1 + R_f/R_1).",
      "Designing a 10× inverting amplifier directly for a 10 kΩ sensor without realizing Z_in = R_in loads the sensor voltage heavily.",
    ],
    summary: [
      "Inverting stages offer arbitrary gain/attenuation and summing nodes at Z_in = R_in; non-inverting stages offer near-infinite Z_in at gain ≥ +1.",
      "Setting non-inverting V₊ resistance equal to R_1 || R_f eliminates balanced input bias current DC error.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch8-q1",
        type: "numerical",
        prompt: "A non-inverting op-amp has R_1 = 10 kΩ and R_f = 30 kΩ. What is its closed-loop DC voltage gain?",
        options: ["+4.0", "+3.0", "−3.0"],
        correctIndex: 0,
        explanation: "A_v = 1 + R_f / R_1 = 1 + 30/10 = +4.0.",
        wrongReason: "Always add 1 to R_f / R_1 for non-inverting amplifiers.",
        chapterRef: "ch-08-inverting-and-non-inverting-ampl",
      },
      {
        id: "ana-ch8-q2",
        type: "conceptual",
        prompt: "In an inverting summing amplifier combining 3 channels through 10 kΩ input resistors onto pin V₋ (with V₊ = 0), why doesn't channel 1 voltage leak back into channel 2?",
        options: [
          "Negative feedback holds node V₋ pinned cleanly at 0 V virtual ground, isolating all input branches from each other",
          "Diodes block reverse current inside every resistor",
          "Op-amps disconnect channels sequentially",
        ],
        correctIndex: 0,
        explanation: "Because V₋ stays immovable at 0 V, current from channel 1 cannot push voltage onto channel 2's resistor.",
        wrongReason: "Virtual ground isolation is why summing mixers use inverting rather than non-inverting configurations.",
        chapterRef: "ch-08-inverting-and-non-inverting-ampl",
      },
      {
        id: "ana-ch8-q3",
        type: "numerical",
        prompt: "To cancel input bias current offset in an inverting amplifier with R_in = 10 kΩ and R_f = 90 kΩ, what resistor value R_comp should tie V₊ to ground?",
        options: ["9.0 kΩ", "100 kΩ", "10.0 kΩ"],
        correctIndex: 0,
        explanation: "R_comp = R_in || R_f = (10 × 90)/(10 + 90) = 900/100 = 9.0 kΩ.",
        wrongReason: "Use parallel combination R_in || R_f, not series sum.",
        chapterRef: "ch-08-inverting-and-non-inverting-ampl",
      },
      {
        id: "ana-ch8-q4",
        type: "mcq",
        prompt: "What is the primary advantage of a 3-op-amp Instrumentation Amplifier over a bare 1-op-amp 4-resistor difference amplifier?",
        options: [
          "Dual non-inverting front buffers provide balanced ultra-high input impedance while a single gain resistor sets differential gain without breaking CMRR",
          "It requires zero power supply",
          "It acts as an inductor",
        ],
        correctIndex: 0,
        explanation: "Bare 4-resistor differential amps have low asymmetric input impedances and require adjusting two matched pairs to change gain.",
        wrongReason: "Buffered differential inputs preserve high CMRR across high-impedance transducers.",
        chapterRef: "ch-08-inverting-and-non-inverting-ampl",
      },
      {
        id: "ana-ch8-q5",
        type: "application",
        prompt: "Which topology directly buffers a high-impedance voltage source (Z_out = 500 kΩ) at exact unity gain (+1.000) to drive a heavy 100 Ω cable?",
        options: [
          "Non-inverting Voltage Follower (V_out wired directly to V₋, R_f = 0, R_1 = ∞)",
          "Inverting attenuator",
          "Open-loop comparator",
        ],
        correctIndex: 0,
        explanation: "Unity-gain buffer presents GΩ input impedance and mΩ closed-loop output impedance.",
        wrongReason: "Setting R_f = 0 and removing R_1 yields A_v = 1 + 0 = +1 cleanly.",
        chapterRef: "ch-08-inverting-and-non-inverting-ampl",
      },
    ],
    references: [
      "Sedra, A. S., & Smith, K. C. Microelectronic Circuits.",
      "Franco, S. Design with Operational Amplifiers and Analog Integrated Circuits.",
    ],
    furtherExploration: "Proceed to Chapter 9 to combine op-amps with RC networks into active second-order Sallen-Key filters and Barkhausen sinusoidal oscillators.",
  },
  {
    id: "ch-09-active-filters-and-oscillators",
    number: 9,
    title: "Active Filters and Oscillators",
    readingMinutes: 17,
    badgeTitle: "FILTER & OSCILLATOR DESIGNER",
    introduction: {
      overview:
        "Inserting op-amps into RC networks eliminates bulky audio/low-frequency inductors while unlocking tunable second-order Butterworth/Chebyshev filter poles—and flipping phase feedback cleanly at one frequency creates sustained Barkhausen sinusoidal oscillators.",
      whyItMatters:
        "Realizing a 50 Hz high-Q passive notch or low-pass filter with inductors would require kilogram iron cores; Sallen-Key active filters accomplish the same steep −40 dB/dec roll-off on a tiny IC with pennies of MLCC capacitors.",
      realWorldConnection:
        "Medical ECG notch filters, audio crossovers, and reference signal generators rely on Sallen-Key biquads and Wien-bridge or crystal oscillators governed by Barkhausen oscillation.",
      prerequisites: "Chapter 5 second-order damping/Q and Chapter 8 non-inverting op-amp stages.",
    },
    prerequisiteBridge:
      "Recreates Chapter 5 second-order complex-pole Q tuning WITHOUT inductors via Chapter 8 active feedback, then derives Barkhausen closed-loop oscillation for Wien-bridge generators.",
    equationIds: ["ANA-FILT-001"],
    labPredictionPrompt:
      "Predict the non-inverting gain required to start clean sinusoidal oscillation at 1.0 kHz in a symmetric Wien-bridge RC feedback loop.",
    learningObjectives: [
      "Explain how Sallen-Key positive bootstrap feedback creates complex conjugate poles using ONLY resistors, capacitors, and one op-amp.",
      "Design equal-component Sallen-Key second-order low-pass filters and tune Q via non-inverting gain K = 3 − 1/Q.",
      "State the two Barkhausen Criterion conditions (|A·β| = 1 and ∠Aβ = 0° mod 360°) for sustained sinusoidal oscillation.",
      "Calculate oscillation frequency f_0 = 1/(2πRC) and critical startup gain for Wien-Bridge and RC Phase-Shift oscillators.",
    ],
    foundationalConcepts: [
      "Inductorless Complex Poles: passive RC networks alone only produce negative real poles (Q ≤ 0.5); Sallen-Key bootstraps one capacitor back to the op-amp output to push poles off the real axis toward Butterworth Q = 0.707.",
      "Barkhausen Criterion: steady oscillation at ω_0 requires unity loop gain |L(jω_0)| = 1 with zero net phase shift (0° or 360°) around the closed loop.",
      "Automatic Gain Control (AGC): practical oscillators start with slight excess loop gain (> 1) to grow from thermal noise, then compress smoothly back to exactly 1.0 via diodes or JFETs to prevent flat-top clipping.",
    ],
    detailedTheory: [
      {
        heading: "Sallen-Key Second-Order Active Filter Design",
        body: "Cascading two identical RC sections passively places poles at Q ≤ 0.5 (sluggish droop starting well before corner f_0). In an equal-component Sallen-Key low-pass topology (R_1 = R_2 = R, C_1 = C_2 = C), the grounded shunt cap of the first RC lifts instead onto a non-inverting gain-K output buffer (K = 1 + R_f/R_a). Nodal KCL yields transfer denominator s² + (3 − K)(ω_0)s + ω_0² with ω_0 = 1/(RC) and Q = 1 / (3 − K). Setting K = 1.586 cleanly yields maximally-flat Butterworth Q = 0.7071!",
        assumptions: "Op-amp GBW greatly exceeds filter corner frequency f_0.",
      },
      {
        heading: "Wien-Bridge and Phase-Shift Oscillators",
        body: "Setting K = 3 in a Sallen-Key-like Wien bridge zeroes out the damping term (3 − K = 0), placing poles straight on the jω axis! Equivalently, a series RC cascaded into a parallel RC produces bandpass feedback β(jω) = 1 / [3 + j(ωRC − 1/(ωRC))]. Exactly at ω_0 = 1/(RC), imaginary phase vanishes (∠β = 0°) and feedback attenuation equals β(jω_0) = 1/3. Satisfying Barkhausen |K · β| = 1 demands non-inverting op-amp gain K = 1 + R_f/R_1 = 3.0.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 9.1 — Wien-Bridge Barkhausen oscillator loop showing zero-phase 1/3 feedback peak at f_0 = 1/(2πRC) alongside K = 3 non-inverting stage.",
    },
    equations: [
      {
        label: "Equal-Component Sallen-Key Q & Wien-Bridge Oscillation",
        latex: "f_0 = \\frac{1}{2\\pi R C}, \\qquad Q_{\\text{SK}} = \\frac{1}{3 - K}, \\qquad K_{\\text{osc}} = 1 + \\frac{R_f}{R_1} \\ge 3",
        variables: [
          { symbol: "f_0", meaning: "Filter corner / oscillator frequency", unit: "Hz" },
          { symbol: "K", meaning: "Non-inverting buffer voltage gain (1 + R_f/R_1)", unit: "V/V" },
          { symbol: "Q_{\\text{SK}}", meaning: "Sallen-Key pole quality factor", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate Wien feedback divider Z_parallel / (Z_series + Z_parallel) with Z_s = R + 1/(jωC) and Z_p = R || (1/(jωC)).",
      "Simplify denominator to 3 + j(ωRC − 1/(ωRC)); set imaginary part to 0 for zero phase shift → ω_0 = 1/(RC) and β(jω_0) = 1/3.",
      "Apply Barkhausen condition K · β = 1 → K = 3 = 1 + R_f/R_1 → R_f = 2 R_1.",
    ],
    workedExample: {
      title: "1.00 kHz Wien-Bridge Sine Oscillator Design",
      given: "Symmetric Wien-bridge RC loop uses R = 10.0 kΩ and C = 15.915 nF, paired with a non-inverting op-amp stage whose shunt resistor is R_1 = 10.0 kΩ.",
      required: "Exact oscillation frequency f_0 and threshold feedback resistor R_f meeting Barkhausen unity loop gain.",
      formulaLatex: "f_0 = \\frac{1}{2\\pi R C}, \\qquad 1 + \\frac{R_f}{R_1} = 3.0",
      substitution: "RC = 10⁴ × 15.915×10⁻⁹ = 1.5915×10⁻⁴ s;  R_f / 10.0 kΩ = 3.0 − 1.0 = 2.0",
      calculation: "f_0 = 1 / (2π × 1.5915×10⁻⁴) = 1000.0 Hz (1.00 kHz);  R_f = 2.0 × 10.0 kΩ = 20.0 kΩ",
      finalAnswer: "f_0 = 1.00 kHz,  R_f = 20.0 kΩ (slightly > 20 kΩ with diode AGC to start reliably)",
      interpretation:
        "Picking R_f slightly above 20.0 kΩ (e.g., 22 kΩ shunted by opposing soft-limiting diodes) ensures reliable noise startup without harsh square-wave clipping.",
    },
    applications: [
      "Butterworth Sallen-Key cascades (Q = 0.707 per stage, −40 dB/dec per biquad) build crisp ADC anti-aliasing bricks cleanly on single PCBs.",
      "3-stage RC Phase-Shift inverting oscillators supply 180° RC shift + 180° op-amp inversion, oscillating at f_0 = 1/(2π√6 RC) with inverting gain −29.",
    ],
    commonMistakes: [
      "Building an equal-component Sallen-Key filter with gain K ≥ 3—which pushes poles into the right-half s-plane and turns your filter into an oscillator!",
      "Setting oscillator gain strictly < 3.0 (never starts up) or hugely > 3.0 without amplitude stabilization (clips into distorted square waves).",
    ],
    summary: [
      "Sallen-Key positive feedback synthesizes high-Q second-order filters purely with R, C, and one op-amp (K < 3).",
      "Barkhausen unity magnitude and 0° modulo 360° phase shift govern stable sinusoidal oscillation at f_0 = 1/(2πRC) when K = 3 in a Wien bridge.",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch9-q1",
        type: "numerical",
        prompt: "In an equal-component Sallen-Key low-pass filter, what non-inverting gain K achieves maximally flat Butterworth response (Q = 0.7071 = 1/√2)?",
        options: ["1.586", "3.000", "1.000"],
        correctIndex: 0,
        explanation: "Q = 1/(3 − K) = 1/√2 → 3 − K = √2 = 1.4142 → K = 3 − 1.4142 = 1.586.",
        wrongReason: "Remember K = 3 − 1/Q for equal-R equal-C Sallen-Key stages.",
        chapterRef: "ch-09-active-filters-and-oscillators",
      },
      {
        id: "ana-ch9-q2",
        type: "conceptual",
        prompt: "Why does a purely passive RC cascade (without op-amps or inductors) NEVER exhibit peaking Q > 0.5?",
        options: [
          "Passive RC poles are restricted mathematically to the negative real axis",
          "Passive resistors generate positive feedback",
          "Capacitors lose energy exponentially",
        ],
        correctIndex: 0,
        explanation: "Real RC poles always yield overdamped response Q ≤ 0.5; active bootstrap or inductors are mandatory for complex conjugate poles.",
        wrongReason: "You need two opposite energy types (L+C) OR active energy injection (op-amp) to create underdamped complex poles.",
        chapterRef: "ch-09-active-filters-and-oscillators",
      },
      {
        id: "ana-ch9-q3",
        type: "mcq",
        prompt: "What are the two mandatory Barkhausen conditions for sustained oscillation at frequency ω_0?",
        options: [
          "Loop gain |A(jω_0)β(jω_0)| = 1 and total phase shift ∠Aβ = 0° (or 360°)",
          "Loop gain = 0 and phase shift = 90°",
          "Open-loop gain infinite and β = 0",
        ],
        correctIndex: 0,
        explanation: "Signals traveling once around the closed loop must return in phase and at exact unity amplitude.",
        wrongReason: "180° phase shift produces negative feedback damping rather than positive reinforcement.",
        chapterRef: "ch-09-active-filters-and-oscillators",
      },
      {
        id: "ana-ch9-q4",
        type: "numerical",
        prompt: "If a 3-section equal-RC Phase-Shift oscillator uses an inverting amplifier, what minimum inverting gain magnitude |R_f/R_1| starts oscillation?",
        options: ["29", "3", "1"],
        correctIndex: 0,
        explanation: "Three cascaded RC sections achieve 180° shift at ω = 1/(√6 RC) with exact attenuation 1/29, demanding |A_inv| ≥ 29.",
        wrongReason: "Gain 3 belongs to the Wien-Bridge topology, whereas 3-section RC phase-shift attenuates 29×.",
        chapterRef: "ch-09-active-filters-and-oscillators",
      },
      {
        id: "ana-ch9-q5",
        type: "application",
        prompt: "Why do precision Wien-bridge audio generators include back-to-back diodes or a temperature-sensitive lamp in the op-amp feedback loop?",
        options: [
          "To start safely above gain 3.0 and smoothly compress loop gain back down to 1.00 as amplitude grows, minimizing harmonic distortion",
          "To convert sine waves into square waves deliberately",
          "To double the oscillation frequency",
        ],
        correctIndex: 0,
        explanation: "Soft AGC stabilization prevents output rail clipping while ensuring reliable oscillation startup across component tolerances.",
        wrongReason: "Hard op-amp supply clipping destroys sine purity with odd harmonics.",
        chapterRef: "ch-09-active-filters-and-oscillators",
      },
    ],
    references: [
      "Franco, S. Design with Operational Amplifiers and Analog Integrated Circuits.",
      "Horowitz, P., & Hill, W. The Art of Electronics.",
    ],
    furtherExploration: "Proceed to Chapter 10 to quantify fundamental physical noise floors, Signal-to-Noise Ratio, and real-world analog circuit limitations.",
  },
  {
    id: "ch-10-analog-circuit-performance-and-a",
    number: 10,
    title: "Analog Circuit Performance and Applications",
    readingMinutes: 16,
    badgeTitle: "ANALOG NOISE & SYSTEM ARCHITECT",
    introduction: {
      overview:
        "Even with ideal topology and clean Bode margins, analog precision hits irreducible physical floors: Johnson-Nyquist thermal agitation noise inside resistors, flicker (1/f) noise, harmonic distortion (THD), and input-referred noise over measurement bandwidth.",
      whyItMatters:
        "Amplifying a microvolt biomedical ECG or strain gauge through giant 10 MΩ feedback resistors introduces tens of microvolts of irreducible kBT thermal noise, swamping the signal unless resistor values and noise bandwidth are engineered tightly.",
      realWorldConnection:
        "Low-noise audio preamps, MRI receiver coils, and precision sensor front-ends size source/feedback resistances downward and restrict filter bandwidth specifically to maximize Signal-to-Noise Ratio (SNR) and Effective Number of Bits (ENOB).",
      prerequisites: "Chapter 6 filter bandwidth and Chapter 8 op-amp signal conditioning.",
    },
    prerequisiteBridge:
      "Concludes Course 05 by bounding Chapters 1–9 analog stages with physical Johnson-Nyquist thermal noise, SNR/THD dynamic range, and Effective Bandwidth.",
    equationIds: ["ANA-NOISE-001"],
    labPredictionPrompt:
      "Calculate the minimum unavoidable RMS thermal noise voltage generated across a 100 kΩ source resistor at 300 K within a 20 kHz audio bandwidth.",
    learningObjectives: [
      "Compute Johnson-Nyquist white thermal noise voltage v_n,rms = √(4 k_B T R Δf) across resistances and noise bandwidths.",
      "Distinguish broadband thermal noise, low-frequency 1/f flicker noise, and discrete harmonic distortion spurs (THD).",
      "Calculate Signal-to-Noise Ratio (SNR_dB) and Noise Factor / Noise Figure in cascaded stages (Friis noise weighting).",
      "Explain practical circuit strategies—low-R scaling, narrow filtering, and chopper stabilization—to extend dynamic range.",
    ],
    foundationalConcepts: [
      "Johnson-Nyquist Thermal Noise: random Brownian thermal agitation of electrons inside any conductor generates flat white noise spectral density S_v = 4 k_B T R (V²/Hz), independent of current flow.",
      "Input-Referred Noise & First-Stage Dominance: front-stage noise gets amplified by every downstream gain stage, making Stage-1 noise dominate system SNR.",
      "Signal-to-Noise Ratio (SNR = 20 log10(V_signal,rms / V_noise,rms)): bounds resolvable precision regardless of digital ADC bit count.",
    ],
    detailedTheory: [
      {
        heading: "Thermal Noise Physics and Bandwidth Integration",
        body: "At temperature T, equipartition thermal energy k_B T drives fluctuations across resistor R producing RMS open-circuit noise voltage v_n,rms = √(4 k_B T R Δf_n) across noise bandwidth Δf_n (for a single-pole RC low-pass filter, equivalent brick-wall noise bandwidth equals (π/2) f_c ≈ 1.57 f_c). At 300 K, 4 k_B T ≈ 1.657 × 10⁻²⁰ J, meaning a 1 kΩ resistor outputs 4.07 nV/√Hz—rising proportionally to √R.",
        assumptions: "Thermal equilibrium white Gaussian resistor noise across brick-wall effective bandwidth Δf.",
      },
      {
        heading: "Flicker Noise, THD, and Low-Noise Design Rules",
        body: "Below a corner frequency (~10 Hz to ~10 kHz in MOSFETs), surface oxide trapping adds pink 1/f flicker noise whose power grows as frequency drops—mitigated in DC instrumentation via chopper-stabilized modulation. Nonlinear saturation adds harmonic multiples (2f, 3f...) quantified by Total Harmonic Distortion THD = √(V_2² + V_3² + ...)/V_1. Together, noise floor and clipping ceiling define SFDR/SINAD dynamic range.",
      },
    ],
    diagram: {
      kind: "analog-rc",
      caption: "Figure 10.1 — Noise spectral density showing low-frequency 1/f flicker rise transitioning into flat 4kTR thermal noise floor.",
    },
    equations: [
      {
        label: "Johnson-Nyquist Thermal Noise & Signal-to-Noise Ratio",
        latex: "v_{n,\\text{rms}} = \\sqrt{4 k_B T R \\Delta f}, \\qquad \\text{SNR}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{V_{s,\\text{rms}}}{v_{n,\\text{rms}}}\\right)",
        variables: [
          { symbol: "4 k_B T", meaning: "Thermal noise energy constant (1.657 × 10⁻²⁰ at 300 K)", unit: "J" },
          { symbol: "R", meaning: "Effective series/parallel resistance", unit: "Ω" },
          { symbol: "\\Delta f", meaning: "Equivalent noise measurement bandwidth", unit: "Hz" },
          { symbol: "V_{s,\\text{rms}}", meaning: "RMS amplitude of desired signal", unit: "V" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate thermal voltage power spectral density S_v = 4 k_B T R using T = 300 K (4 k_B T = 1.6568 × 10⁻²⁰ J).",
      "Multiply S_v by brick-wall noise bandwidth Δf and take the square root for v_n,rms.",
      "Take 20 log10(V_sig / v_n,rms) to find theoretical dynamic range SNR limit in dB.",
    ],
    workedExample: {
      title: "Resistor Thermal Noise Floor & Audio SNR Ceiling",
      given: "An analog sensor feeds through R = 100 kΩ (10⁵ Ω) at T = 300 K (4 k_B T = 1.657 × 10⁻²⁰ J) into a brick-wall Δf = 20.0 kHz filter. Desired signal is V_sig = 1.00 V_rms.",
      required: "Unavoidable RMS thermal noise voltage v_n,rms and maximum possible Signal-to-Noise Ratio SNR_dB.",
      formulaLatex: "v_{n,\\text{rms}} = \\sqrt{1.657\\times 10^{-20} \\cdot 10^5 \\cdot 2.0\\times 10^4}, \\qquad \\text{SNR} = 20\\log_{10}\\!\\left(\\frac{1.00}{v_{n,\\text{rms}}}\\right)",
      substitution: "Mean-square noise = 1.657×10⁻²⁰ × 2.0×10⁹ = 3.314 × 10⁻¹¹ V²",
      calculation: "v_n,rms = √(3.314×10⁻¹¹) = 5.757 × 10⁻⁶ V = 5.76 µV_rms;  SNR = 20 log10(1.00 / 5.757×10⁻⁶) = 20 × 5.2398 = 104.8 dB",
      finalAnswer: "v_n,rms = 5.76 µV_rms,  Max SNR = 104.8 dB",
      interpretation:
        "Even with a noiseless ideal op-amp, a 100 kΩ source caps 20 kHz SNR strictly at 104.8 dB (~17 effective bits); lowering R by 10× gains +10 dB.",
    },
    applications: [
      "Chopper-stabilized zero-drift op-amps modulate slow thermocouple DC signals up past the 1/f flicker corner, amplify cleanly, and demodulate back down.",
      "Single-pole anti-aliasing RC filters carry equivalent noise bandwidth Δf_n = (π/2) f_c rather than f_c alone.",
    ],
    commonMistakes: [
      "Summing uncorrelated noise voltages linearly (v_1 + v_2) instead of in root-sum-of-squares quadrature √(v_1² + v_2²).",
      "Ignoring resistor Johnson noise inside 'low-noise' op-amp schematics where oversized 1 MΩ feedback resistors swamp the op-amp's own 2 nV/√Hz noise.",
    ],
    summary: [
      "Thermal resistance noise scales as √(4 k_B T R Δf), making Stage-1 resistor values and filter bandwidth prime levers for SNR.",
      "Uncorrelated noise powers add linearly (RMS voltages add in quadrature √∑v_i²).",
    ],
    knowledgeCheck: [
      {
        id: "ana-ch10-q1",
        type: "numerical",
        prompt: "If two uncorrelated white noise sources have RMS voltages of 3.0 µV and 4.0 µV in series, what is total RMS noise voltage?",
        options: ["5.0 µV", "7.0 µV", "3.5 µV"],
        correctIndex: 0,
        explanation: "Uncorrelated noise adds in power (quadrature): √(3² + 4²) = √25 = 5.0 µV.",
        wrongReason: "Never add uncorrelated RMS noise amplitudes linearly.",
        chapterRef: "ch-10-analog-circuit-performance-and-a",
      },
      {
        id: "ana-ch10-q2",
        type: "conceptual",
        prompt: "If you quadruple a resistor's value (4× R) at fixed temperature and bandwidth, how much does its RMS thermal noise voltage increase?",
        options: ["Doubles (2×, +6 dB)", "Quadruples (4×, +12 dB)", "Stays constant"],
        correctIndex: 0,
        explanation: "Because v_n,rms ∝ √R, quadrupling R raises RMS noise voltage by √4 = 2×.",
        wrongReason: "Mean-square noise POWER scales as R, so RMS VOLTAGE scales as √R.",
        chapterRef: "ch-10-analog-circuit-performance-and-a",
      },
      {
        id: "ana-ch10-q3",
        type: "mcq",
        prompt: "For a cascaded 2-stage low-noise receiver chain (Stage 1 gain = 20, Stage 2 gain = 10), which stage's noise dominates overall system SNR?",
        options: [
          "Stage 1, because its noise is amplified by 20×10 while Stage 2 noise referred back to the input divides down by Stage-1 gain 20",
          "Stage 2 exclusively",
          "Noise drops out completely in cascaded amplifiers",
        ],
        correctIndex: 0,
        explanation: "Per Friis's formula, downstream noise divides by preceding power gain, making first-stage low noise critical.",
        wrongReason: "Always put the lowest-noise preamp directly at the sensor/antenna input.",
        chapterRef: "ch-10-analog-circuit-performance-and-a",
      },
      {
        id: "ana-ch10-q4",
        type: "conceptual",
        prompt: "Why does cooling infrared or radio-astronomy preamplifiers with liquid nitrogen (77 K) drastically lower their noise floor?",
        options: [
          "Thermal noise spectral density 4 k_B T R scales linearly downward with absolute temperature T (Kelvin)",
          "Resistors turn into inductors at 77 K",
          "Cooling narrows signal frequency to zero",
        ],
        correctIndex: 0,
        explanation: "Cutting T from 300 K down to 77 K trims thermal agitation noise power by nearly 4× (−6 dB).",
        wrongReason: "Temperature in Johnson-Nyquist noise must be in Kelvin.",
        chapterRef: "ch-10-analog-circuit-performance-and-a",
      },
      {
        id: "ana-ch10-q5",
        type: "application",
        prompt: "Why must a low-noise 2 nV/√Hz op-amp be paired with small feedback resistors (e.g., ≤ 500 Ω) when amplifying tiny signals?",
        options: [
          "Because a 100 kΩ resistor alone emits ~40 nV/√Hz thermal noise, totally swamping the 2 nV/√Hz amplifier!",
          "Because op-amps refuse resistors above 1 kΩ",
          "Low resistors eliminate Slew Rate limits",
        ],
        correctIndex: 0,
        explanation: "At 300 K, even a 1 kΩ resistor produces 4.07 nV/√Hz—already exceeding ultra-low-noise op-amp specs.",
        wrongReason: "Always check resistor Johnson noise alongside op-amp datasheet voltage/current noise.",
        chapterRef: "ch-10-analog-circuit-performance-and-a",
      },
    ],
    references: [
      "Horowitz, P., & Hill, W. The Art of Electronics.",
      "Franco, S. Design with Operational Amplifiers and Analog Integrated Circuits.",
    ],
    furtherExploration:
      "Continue to LAB-05 Analog Circuit Lab to adjust R, L, C, and op-amp gain interactively in 2D/3D and inspect live Bode/transient waveforms.",
  },
];
