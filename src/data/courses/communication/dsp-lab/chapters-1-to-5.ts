import { ChapterContent } from "@/types/learning";

export const DSP_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-introduction-to-dsp",
    number: 1,
    title: "Introduction to DSP",
    readingMinutes: 15,
    badgeTitle: "DSP PIPELINE ARCHITECT",
    introduction: {
      overview:
        "Digital Signal Processing (DSP) replaces temperature-drifting analog inductors and op-amps with deterministic sample-by-sample arithmetic inside microcontrollers, DSPs, and FPGAs.",
      whyItMatters:
        "Every DSP chain begins with anti-aliasing analog filtering, uniform sampling at f_s > 2 f_max, N-bit quantization, and real-time multiply-accumulate (MAC) budgets.",
      realWorldConnection:
        "5G baseband modems, active noise-canceling headphones, and medical ECG/ultrasound scanners all execute real-time DSP pipelines.",
      prerequisites: "Course 06 Chapter 8 sampling and aliasing.",
    },
    prerequisiteBridge:
      "Transitions from Course 06 continuous-time signals into the complete ADC → DSP MAC Engine → DAC signal-processing pipeline.",
    equationIds: ["DSP-PIPE-001"],
    labPredictionPrompt:
      "Compute the minimum MAC rate (MMACS) required to run a 64-tap FIR filter across 4 audio channels sampled at f_s = 48 kHz.",
    references: ["Oppenheim, A. V., & Schafer, R. W., Discrete-Time Signal Processing, Pearson."],
    learningObjectives: [
      "Trace the DSP chain: Anti-Aliasing Filter → Sample & Hold → ADC Quantizer → MAC Processor → DAC → Reconstruction Filter.",
      "Calculate real-time Multiply-Accumulate (MAC) compute throughput from sample rate f_s and filter order.",
      "Contrast fixed-point (Q15/Q31) vs. floating-point DSP arithmetic.",
      "Explain why digital filters achieve exact linear phase and zero component drift.",
    ],
    foundationalConcepts: [
      "Real-time constraint: all per-sample arithmetic must finish within T_s = 1/f_s.",
      "MAC throughput = (taps per sample) × f_s × (number of channels).",
      "Digital filters never suffer ±5% capacitor tolerance or thermal aging.",
    ],
    detailedTheory: [
      {
        heading: "The Real-Time ADC-DSP-DAC Signal Chain",
        body: "An analog anti-aliasing low-pass filter strips frequencies above f_s/2 before the ADC samples and quantizes x(t) into x[n]. The DSP executes difference equations every T_s = 1/f_s seconds, and a DAC + reconstruction filter restores smooth analog output.",
        assumptions: "Uniform periodic sampling at f_s > 2 f_max.",
      },
      {
        heading: "MAC Compute Budgets and Fixed- vs. Floating-Point",
        body: "Filtering N_ch channels with an M-tap FIR filter requires M·N_ch·f_s MAC operations per second. Fixed-point Q-format integer ALUs dominate ultra-low-power wearables, whereas IEEE-754 floating-point eases dynamic-range scaling.",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 1.1 — End-to-end DSP acquisition, MAC filtering, and DAC reconstruction pipeline.",
    },
    equations: [
      {
        label: "Real-Time DSP MAC Throughput",
        latex: "\\text{MAC/s} = N_{\\text{taps}} \\cdot N_{\\text{ch}} \\cdot f_s, \\qquad T_s = \\frac{1}{f_s}",
        variables: [
          { symbol: "N_taps", meaning: "Filter taps per output sample", unit: "taps" },
          { symbol: "N_ch", meaning: "Simultaneous channels", unit: "channels" },
          { symbol: "f_s", meaning: "Sampling rate", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Multiply 64 taps × 4 channels = 256 MACs per sample period.",
      "Multiply by f_s = 48,000 Hz.",
    ],
    workedExample: {
      title: "Real-Time MAC Budget for Multi-Channel Audio FIR Filtering",
      given: "N_taps = 64 taps, N_ch = 4 channels, f_s = 48 kHz.",
      required: "Sample period T_s (μs) and required MAC rate (MMACS).",
      formulaLatex: "\\text{MAC/s} = 64 \\times 4 \\times 48,000",
      substitution: "T_s = 1 / 48,000 = 20.83 μs; MACs/sample = 256",
      calculation: "256 × 48,000 = 12,288,000 MAC/s = 12.29 MMACS",
      finalAnswer: "T_s = 20.83 μs; 12.29 MMACS",
      interpretation: "Even a modest Cortex-M4F at 100 MHz easily clears 12.3 MMACS with headroom for I/O.",
    },
    applications: [
      "Active Noise Cancellation (ANC) headphones running sub-millisecond adaptive filters.",
      "Software-defined radio (SDR) digital downconversion.",
    ],
    commonMistakes: [
      "Omitting an analog anti-aliasing filter before the ADC (digital filters cannot undo aliasing once folded).",
      "Forgetting per-sample interrupt overhead when sizing real-time CPU budgets.",
    ],
    summary: [
      "DSP pairs analog anti-aliasing with deterministic sample-by-sample MAC execution.",
      "Real-time feasibility requires total MACs/sample × f_s to stay well below processor clock capacity.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-01-1",
        type: "numerical",
        prompt: "A 100-tap FIR filter processes 2 channels at f_s = 50 kHz. What is the required MAC throughput?",
        options: ["10.0 MMACS", "5.0 MMACS", "20.0 MMACS", "2.5 MMACS"],
        correctIndex: 0,
        explanation: "100 × 2 × 50,000 = 10,000,000 MAC/s = 10.0 MMACS.",
        wrongReason: "Forgetting the 2 channels gives 5.0 MMACS.",
        chapterRef: "Ch.1 Sec.1.2",
      },
      {
        id: "q-18-01-2",
        type: "conceptual",
        prompt: "Why must an analog anti-aliasing low-pass filter precede the ADC rather than filtering digitally afterward?",
        options: [
          "Once frequencies above f_s/2 fold into the baseband during sampling, they are indistinguishable from true baseband signals",
          "Digital filters cannot implement low-pass responses",
          "ADCs only accept DC voltages",
          "Analog filters have zero phase distortion",
        ],
        correctIndex: 0,
        explanation: "Aliasing is irreversible after sampling.",
        wrongReason: "Digital filters easily implement sharp low-pass responses, just not on already-aliased spectra.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-18-01-3",
        type: "conceptual",
        prompt: "What is a major advantage of digital FIR filters over analog LC/op-amp filters?",
        options: [
          "Exact linear phase, zero component tolerance drift, and reconfigurable coefficients in software",
          "Zero power consumption",
          "No need for a clock or ADC",
          "Infinite analog bandwidth",
        ],
        correctIndex: 0,
        explanation: "Symmetric FIR coefficients guarantee exact linear phase without resistor/capacitor drift.",
        wrongReason: "Digital filters require clocks, ADCs, and power.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-18-01-4",
        type: "numerical",
        prompt: "At a sampling rate f_s = 200 kHz, how much real-time wall-clock budget T_s is available per sample?",
        options: ["5.0 μs", "50 μs", "0.5 μs", "20 μs"],
        correctIndex: 0,
        explanation: "T_s = 1 / 200,000 = 5.0 × 10⁻⁶ s = 5.0 μs.",
        wrongReason: "Decimal shift gives 50 μs.",
        chapterRef: "Ch.1 Sec.1.1",
      },
      {
        id: "q-18-01-5",
        type: "application",
        prompt: "Why do battery-powered hearing aids often implement filters in Q15 fixed-point rather than 64-bit IEEE floating-point?",
        options: [
          "Fixed-point integer MAC hardware uses far less silicon area and microwatt power",
          "Floating-point cannot represent negative numbers",
          "Q15 has infinite dynamic range",
          "Fixed-point eliminates quantization noise completely",
        ],
        correctIndex: 0,
        explanation: "Integer ALUs consume a fraction of the energy per MAC compared to double-precision FPUs.",
        wrongReason: "Floating-point has wider dynamic range, not fixed-point.",
        chapterRef: "Ch.1 Sec.1.2",
      },
    ],
    furtherExploration: "Continue to Chapter 2 for discrete-time signal representation, normalized frequency ω, and periodicity.",
  },
  {
    id: "ch-02-discrete-time-signal-representat",
    number: 2,
    title: "Discrete-Time Signal Representation",
    readingMinutes: 15,
    badgeTitle: "DISCRETE SEQUENCE ANALYST",
    introduction: {
      overview:
        "Discrete-time sequences x[n] are indexed strictly by integers n ∈ ℤ, making their normalized angular frequency ω = 2πf/f_s periodic every 2π radians—with profound differences from continuous-time sinusoids.",
      whyItMatters:
        "Not every discrete sinusoid cos(ω_0 n) is periodic in n, and the highest possible discrete oscillation rate occurs at ω = π (alternating +1, −1, +1, −1).",
      realWorldConnection:
        "Digital NCOs (Numerically Controlled Oscillators) and DDS waveform synthesizers generate exact discrete-time sinusoids using normalized phase increments ω.",
      prerequisites: "Course 06 Chapter 3 elementary signals.",
    },
    prerequisiteBridge:
      "Formalizes discrete unit impulse δ[n], unit step u[n], normalized frequency ω = 2πf/f_s, and discrete periodicity ω/(2π) ∈ ℚ.",
    equationIds: ["DSP-SIG-001"],
    labPredictionPrompt:
      "Determine whether x[n] = cos(0.6π n) is periodic (find fundamental period N_0) and compare against y[n] = cos(0.6 n).",
    references: ["Proakis, J. G., & Manolakis, D. G., Digital Signal Processing, Pearson."],
    learningObjectives: [
      "Convert physical frequency f (Hz) to normalized discrete frequency ω = 2πf/f_s (rad/sample).",
      "Test discrete-time periodicity: cos(ω_0 n) is periodic iff ω_0/(2π) = k/N is rational.",
      "Explain why discrete-time frequency spans only [−π, π] with ω = π as maximum oscillation rate.",
      "Compute discrete signal energy E = Σ|x[n]|² and average power P.",
    ],
    foundationalConcepts: [
      "Unit impulse δ[n] = 1 at n = 0 (dimensionless, unlike continuous Dirac δ(t)); u[n] = Σ_{k=−∞}^n δ[k].",
      "Normalized frequency ω = π corresponds to Nyquist f = f_s/2; ω = 2π is identical to DC (ω = 0)!",
      "cos(ω_0 n) is periodic in integer n ONLY if ω_0 / (2π) is a rational fraction k/N.",
    ],
    detailedTheory: [
      {
        heading: "Normalized Discrete Frequency and Aliasing Equivalence",
        body: "Sampling x(t) = cos(2πft) at t = n/f_s gives x[n] = cos(ωn) where ω = 2πf/f_s. Adding 2π to ω leaves cos((ω + 2π)n) = cos(ωn) unchanged—proving all distinct discrete frequencies live in [−π, π], peaking in oscillation speed at ω = π ((−1)^n).",
        assumptions: "Integer index n ∈ ℤ.",
      },
      {
        heading: "Discrete Periodicity Condition",
        body: "For x[n + N] = x[n] with integer N ≥ 1, we need ω_0 N = 2πk, or ω_0/(2π) = k/N ∈ ℚ. Thus cos(0.6π n) is periodic with k/N = 3/10 ⇒ N_0 = 10 samples, whereas cos(0.6 n) is aperiodic because 0.6/(2π) is irrational!",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 2.1 — Discrete-time impulse δ[n], step u[n], and Nyquist ω = π alternating sequence (−1)^n.",
    },
    equations: [
      {
        label: "Normalized Frequency & Periodicity Condition",
        latex: "\\omega = \\frac{2\\pi f}{f_s}\\;\\left(\\frac{\\text{rad}}{\\text{sample}}\\right), \\qquad \\frac{\\omega_0}{2\\pi} = \\frac{k}{N} \\in \\mathbb{Q}",
        variables: [
          { symbol: "ω", meaning: "Normalized angular frequency", unit: "rad/sample" },
          { symbol: "N", meaning: "Fundamental integer period", unit: "samples" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ω_0/(2π) = 0.6π / (2π) = 0.3 = 3/10.",
      "Identify smallest positive integer denominator N_0 = 10.",
      "Check 0.6 / (2π) for y[n] (irrational ⇒ non-periodic).",
    ],
    workedExample: {
      title: "Testing Discrete-Time Periodicity of Sinusoids",
      given: "x[n] = cos(0.6π n) and y[n] = cos(0.6 n).",
      required: "Periodicity and fundamental period N_0 (if periodic).",
      formulaLatex: "\\frac{\\omega_0}{2\\pi} = \\frac{k}{N}",
      substitution: "For x[n]: 0.6π/(2π) = 3/10; for y[n]: 0.6/(2π) = 3/(10π)",
      calculation: "x[n] repeats every N_0 = 10 samples (3 cycles); y[n] never repeats exactly at integer n",
      finalAnswer: "x[n]: periodic with N_0 = 10; y[n]: aperiodic",
      interpretation: "Always check for the factor of π in ω_0 before assuming a discrete cosine is periodic!",
    },
    applications: [
      "Direct Digital Synthesis (DDS) phase-accumulator lookup tables.",
      "Discrete tone generation in DTMF and audio synthesizers.",
    ],
    commonMistakes: [
      "Assuming cos(n) or cos(0.6 n) is periodic in n (missing π makes ω_0/(2π) irrational).",
      "Thinking ω = 1.5π oscillates faster than ω = π (actually 1.5π aliases to −0.5π, slower than π!).",
    ],
    summary: [
      "All distinct discrete frequencies reside in [−π, π], with fastest oscillation at ω = π.",
      "Discrete sinusoids are periodic in n if and only if ω_0/(2π) is rational.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-02-1",
        type: "numerical",
        prompt: "What is the fundamental period N_0 of the discrete sequence x[n] = cos(0.4π n)?",
        options: ["5 samples", "2.5 samples", "10 samples", "Aperiodic"],
        correctIndex: 0,
        explanation: "ω_0/(2π) = 0.4π/(2π) = 1/5 ⇒ N_0 = 5 samples.",
        wrongReason: "Periods of discrete sequences must be integers.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-18-02-2",
        type: "conceptual",
        prompt: "At which normalized frequency ω does a discrete-time real cosine cos(ωn) oscillate most rapidly from sample to sample?",
        options: ["ω = π", "ω = 2π", "ω = π/2", "ω = 10π"],
        correctIndex: 0,
        explanation: "At ω = π, cos(πn) = (−1)^n alternates sign on every single sample; 2π is constant DC.",
        wrongReason: "ω = 2π and 10π both evaluate to cos(0) = 1.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-18-02-3",
        type: "numerical",
        prompt: "A 12 kHz tone is sampled at f_s = 48 kHz. What is its normalized frequency ω?",
        options: ["π/2 rad/sample", "π rad/sample", "π/4 rad/sample", "2π rad/sample"],
        correctIndex: 0,
        explanation: "ω = 2π(12/48) = π/2 rad/sample.",
        wrongReason: "12/48 = 1/4, multiplied by 2π gives π/2.",
        chapterRef: "Ch.2 Sec.2.1",
      },
      {
        id: "q-18-02-4",
        type: "conceptual",
        prompt: "Why is x[n] = sin(2n) NOT periodic in discrete time?",
        options: [
          "ω_0/(2π) = 1/π is irrational, so no integer N satisfies 2N = 2πk",
          "Sine waves are never periodic",
          "Amplitude is negative",
          "Discrete time has no negative indices",
        ],
        correctIndex: 0,
        explanation: "Without a factor of π in ω_0, ω_0/(2π) is irrational.",
        wrongReason: "sin(2π n / 5) is periodic because ω_0/(2π) = 1/5 is rational.",
        chapterRef: "Ch.2 Sec.2.2",
      },
      {
        id: "q-18-02-5",
        type: "application",
        prompt: "In a DDS lookup table, what happens if you step the phase accumulator by Δφ = 1.6π per clock?",
        options: [
          "It aliases to an equivalent −0.4π (0.4π) tone at 0.2·f_s",
          "It outputs 0.8·f_s cleanly",
          "The DAC saturates to +V_dd",
          "Frequency becomes infinite",
        ],
        correctIndex: 0,
        explanation: "1.6π − 2π = −0.4π, producing a cosine at |−0.4π|/(2π) = 0.2·f_s.",
        wrongReason: "Discrete frequencies above π fold back into [−π, π].",
        chapterRef: "Ch.2 Sec.2.1",
      },
    ],
    furtherExploration: "Continue to Chapter 3 for discrete-time LTI difference equations, causality, and BIBO stability.",
  },
  {
    id: "ch-03-discrete-time-lti-systems",
    number: 3,
    title: "Discrete-Time LTI Systems",
    readingMinutes: 16,
    badgeTitle: "DIFFERENCE EQUATION ANALYST",
    introduction: {
      overview:
        "Discrete-time LTI systems are implemented in code as Linear Constant-Coefficient Difference Equations (LCCDEs), relating current output y[n] to current/past inputs and past outputs.",
      whyItMatters:
        "Distinguishing non-recursive FIR systems from recursive IIR feedback systems—and verifying BIBO stability Σ|h[n]| < ∞—prevents arithmetic overflow in real-time filters.",
      realWorldConnection:
        "Exponential moving-average smoothers y[n] = α x[n] + (1 − α)y[n−1] run in almost every embedded sensor firmware.",
      prerequisites: "Course 18 Chapter 2 discrete sequences.",
    },
    prerequisiteBridge:
      "Formalizes discrete LCCDEs, impulse response h[n], FIR vs. IIR recursion, causality, and absolute summability Σ|h[n]| < ∞.",
    equationIds: ["DSP-LTI-001"],
    labPredictionPrompt:
      "Find the impulse response h[n] and verify BIBO stability for the recursive smoother y[n] = 0.25 x[n] + 0.75 y[n−1] (initially at rest).",
    references: ["Oppenheim, A. V., & Schafer, R. W., Discrete-Time Signal Processing, Pearson."],
    learningObjectives: [
      "Test discrete systems for Linearity, Time-Invariance, Causality, and BIBO Stability.",
      "Distinguish non-recursive FIR difference equations from recursive IIR difference equations.",
      "Compute impulse response h[n] recursively from an LCCDE.",
      "Prove BIBO stability via absolute summability Σ_{n=−∞}^∞ |h[n]| < ∞.",
    ],
    foundationalConcepts: [
      "Causality: y[n] depends only on x[k] for k ≤ n (equivalently h[n] = 0 for n < 0).",
      "BIBO stability: Σ|h[n]| < ∞ (for y[n] = a y[n−1] + x[n], requires |a| < 1).",
      "FIR systems have finite-length h[n] and are unconditionally BIBO stable.",
    ],
    detailedTheory: [
      {
        heading: "LCCDEs: Non-Recursive FIR vs. Recursive IIR",
        body: "A general causal LCCDE computes y[n] = Σ_{k=0}^M b_k x[n−k] − Σ_{k=1}^N a_k y[n−k]. When all feedback coefficients a_k = 0, the system is Finite Impulse Response (FIR)—always stable. Nonzero a_k creates Infinite Impulse Response (IIR) feedback that can become unstable if poles leave the unit circle.",
        assumptions: "Zero initial rest (y[n] = 0 for n < 0) for LTI linearity.",
      },
      {
        heading: "BIBO Stability via Absolute Summability",
        body: "For bounded input |x[n]| ≤ B_x, |y[n]| ≤ B_x Σ|h[k]|. Thus the system is BIBO stable if and only if Σ_{n=−∞}^∞ |h[n]| < ∞. For h[n] = b_0 a^n u[n], this geometric series converges if and only if |a| < 1.",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 3.1 — Direct-form block diagram of a first-order recursive IIR exponential smoother.",
    },
    equations: [
      {
        label: "Discrete LCCDE & BIBO Stability Criterion",
        latex: "y[n] = \\sum_{k=0}^M b_k x[n-k] - \\sum_{k=1}^N a_k y[n-k], \\qquad \\sum_{n=-\\infty}^{\\infty} |h[n]| < \\infty",
        variables: [
          { symbol: "b_k, a_k", meaning: "Feedforward and feedback coefficients", unit: "dimensionless" },
          { symbol: "h[n]", meaning: "Unit-impulse response", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Drive y[n] = 0.25 δ[n] + 0.75 y[n−1] starting from y[−1] = 0.",
      "Recognize geometric sequence h[n] = 0.25 (0.75)^n u[n].",
      "Sum Σ|h[n]| = 0.25 / (1 − 0.75) = 1.0 < ∞.",
    ],
    workedExample: {
      title: "Impulse Response & BIBO Stability of an Exponential Smoother",
      given: "Causal LCCDE y[n] = 0.25 x[n] + 0.75 y[n−1] (y[−1] = 0).",
      required: "Impulse response h[n], DC gain Σh[n], and BIBO stability check.",
      formulaLatex: "h[n] = 0.25\\,(0.75)^n\\,u[n], \\qquad \\sum_{n=0}^{\\infty} |h[n]| = \\frac{0.25}{1 - 0.75}",
      substitution: "h[0] = 0.25, h[1] = 0.25(0.75) = 0.1875, h[2] = 0.1406",
      calculation: "Σ|h[n]| = 0.25 / 0.25 = 1.00 < ∞ (stable, unity DC gain!)",
      finalAnswer: "h[n] = 0.25(0.75)^n u[n]; Σ|h[n]| = 1.0 < ∞ (BIBO stable)",
      interpretation: "Setting b_0 = 1 − a_1 guarantees unity DC gain so smoothed sensor readings track true DC without scaling error.",
    },
    applications: [
      "Embedded microcontroller exponential moving-average (EMA) ADC filters.",
      "DC-blocking high-pass IIR filters in audio codecs.",
    ],
    commonMistakes: [
      "Assuming y[n] = x[n] + y[n−1] (an accumulator with a = 1) is BIBO stable (step input diverges to ∞!).",
      "Using non-zero initial state y[−1] ≠ 0 and expecting linearity.",
    ],
    summary: [
      "Causal LCCDEs implement FIR (feedback-free) and IIR (recursive) discrete filters.",
      "BIBO stability holds if and only if impulse response h[n] is absolutely summable (Σ|h[n]| < ∞).",
    ],
    knowledgeCheck: [
      {
        id: "q-18-03-1",
        type: "conceptual",
        prompt: "Which difference equation describes an unconditionally BIBO-stable FIR filter?",
        options: [
          "y[n] = 0.5 x[n] + 0.5 x[n−1]",
          "y[n] = x[n] + y[n−1]",
          "y[n] = x[n] − 1.2 y[n−1]",
          "y[n] = x[n+1] + y[n−1]",
        ],
        correctIndex: 0,
        explanation: "It has no feedback y[n−k] terms and finite impulse response h = [0.5, 0.5].",
        wrongReason: "y[n−1] feedback with |a| ≥ 1 is unstable.",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-18-03-2",
        type: "numerical",
        prompt: "For h[n] = (0.5)^n u[n], what is the sum Σ_{n=0}^∞ |h[n]|?",
        options: ["2.0", "1.0", "0.5", "Infinite"],
        correctIndex: 0,
        explanation: "Geometric series 1 / (1 − 0.5) = 2.0 < ∞.",
        wrongReason: "1 / (1 − r) with r = 0.5 equals 2, not 1.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-18-03-3",
        type: "conceptual",
        prompt: "Why is the ideal 3-point centered smoother y[n] = (x[n−1] + x[n] + x[n+1])/3 non-causal?",
        options: [
          "It depends on the future input sample x[n+1]",
          "It divides by 3",
          "It has no feedback",
          "Its sum of coefficients equals 1",
        ],
        correctIndex: 0,
        explanation: "Real-time causal systems cannot access x[n+1] before sample n+1 arrives.",
        wrongReason: "Non-causality is strictly dependence on future samples (k > n).",
        chapterRef: "Ch.3 Sec.3.1",
      },
      {
        id: "q-18-03-4",
        type: "conceptual",
        prompt: "Is the digital accumulator y[n] = x[n] + y[n−1] BIBO stable?",
        options: [
          "No, because a bounded constant input x[n] = u[n] produces an unbounded ramp y[n] = (n+1)u[n]",
          "Yes, because it only adds",
          "Yes, because h[n] = u[n] is bounded",
          "Only if x[n] is negative",
        ],
        correctIndex: 0,
        explanation: "Σ|u[n]| = ∞, so the accumulator fails BIBO stability.",
        wrongReason: "A bounded impulse response does not guarantee BIBO stability; absolute summability is required.",
        chapterRef: "Ch.3 Sec.3.2",
      },
      {
        id: "q-18-03-5",
        type: "application",
        prompt: "In y[n] = α x[n] + (1 − α) y[n−1] (0 < α < 1), what happens when α is made smaller (e.g., 0.05 vs 0.5)?",
        options: [
          "Smoothing increases (lower cutoff frequency) and step response settles more slowly",
          "Cutoff frequency rises",
          "DC gain drops to 0.05",
          "The filter becomes unstable",
        ],
        correctIndex: 0,
        explanation: "Smaller α weights past output y[n−1] more heavily, lengthening the decay tail while keeping DC gain = 1.",
        wrongReason: "DC gain stays α / (1 − (1 − α)) = 1.",
        chapterRef: "Ch.3 Sec.3.1",
      },
    ],
    furtherExploration: "Continue to Chapter 4 for discrete linear convolution, sequence length N+M−1, and circular vs. linear convolution.",
  },
  {
    id: "ch-04-discrete-convolution",
    number: 4,
    title: "Discrete Convolution",
    readingMinutes: 16,
    badgeTitle: "CONVOLUTION ENGINE",
    introduction: {
      overview:
        "Every discrete LTI system computes its output by convolving the input sequence x[n] with its impulse response h[n]: y[n] = Σ x[k]h[n − k].",
      whyItMatters:
        "Knowing the exact output length L_y = L_x + L_h − 1 and distinguishing linear convolution from periodic N-point circular convolution prevents wrap-around time-aliasing in FFT-based fast filtering.",
      realWorldConnection:
        "Audio reverb convolution engines and OFDM wireless cyclic-prefix receivers rely on overlap-add linear-via-circular convolution.",
      prerequisites: "Course 18 Chapter 3 impulse response.",
    },
    prerequisiteBridge:
      "Derives the discrete convolution sum from sifting x[n] = Σ x[k]δ[n−k] and contrasts linear vs. N-point circular convolution.",
    equationIds: ["DSP-CONV-001"],
    labPredictionPrompt:
      "Compute the exact linear convolution y[n] = x[n] * h[n] for x[n] = {1, 2, 3} and h[n] = {1, −1, 2} (starting at n = 0).",
    references: ["Proakis, J. G., & Manolakis, D. G., Digital Signal Processing, Pearson."],
    learningObjectives: [
      "Evaluate discrete linear convolution y[n] = Σ x[k]h[n − k] by flip-and-shift or Toeplitz tabular multiplication.",
      "Predict output sequence support length L_y = L_x + L_h − 1.",
      "Distinguish linear convolution from N-point circular convolution (modulo-N wrap-around).",
      "Choose zero-padded FFT size N ≥ L_x + L_h − 1 to perform linear convolution via DFT.",
    ],
    foundationalConcepts: [
      "Linear convolution length: L_y = L_x + L_h − 1.",
      "Sum property: Σ y[n] = (Σ x[n]) · (Σ h[n]) serves as a fast arithmetic checksum!",
      "Circular convolution wraps tails modulo N unless N ≥ L_x + L_h − 1.",
    ],
    detailedTheory: [
      {
        heading: "Linear Convolution Sum and Tabular Evaluation",
        body: "Decomposing x[n] = Σ x[k]δ[n−k] and applying LTI superposition yields y[n] = Σ x[k]h[n−k]. If x has length L_x and h has length L_h, y[n] spans L_x + L_h − 1 samples and satisfies the checksum Σy[n] = (Σx[n])(Σh[n]).",
        assumptions: "Finite-duration causal sequences starting at n = 0.",
      },
      {
        heading: "Linear vs. Circular Convolution",
        body: "Multiplying two N-point DFTs computes N-point circular convolution, aliasing samples beyond n = N − 1 back onto n = 0, 1, …. Zero-padding both sequences to N ≥ L_x + L_h − 1 eliminates wrap-around so circular convolution equals linear convolution.",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 4.1 — Flip-and-shift discrete convolution sum vs. modulo-N circular wrap-around.",
    },
    equations: [
      {
        label: "Discrete Linear Convolution & Output Length",
        latex: "y[n] = (x * h)[n] = \\sum_{k=-\\infty}^{\\infty} x[k]\\,h[n-k], \\qquad L_y = L_x + L_h - 1",
        variables: [
          { symbol: "L_x, L_h", meaning: "Lengths of input and impulse response", unit: "samples" },
          { symbol: "L_y", meaning: "Linear convolution output length", unit: "samples" },
        ],
      },
    ],
    derivationSteps: [
      "Verify length L_y = 3 + 3 − 1 = 5 samples (n = 0..4).",
      "Compute y[0..4] by polynomial/tabular multiplication (1 + 2z⁻¹ + 3z⁻²)(1 − z⁻¹ + 2z⁻²).",
      "Verify checksum: (1+2+3)(1−1+2) = 6 × 2 = 12.",
    ],
    workedExample: {
      title: "Tabular Linear Convolution and Zero-Pad FFT Length",
      given: "x[n] = {1, 2, 3} (L_x = 3), h[n] = {1, −1, 2} (L_h = 3).",
      required: "Linear convolution y[n], checksum verification, and minimum FFT size N.",
      formulaLatex: "y[n] = \\sum_{k=0}^{2} x[k]\\,h[n-k]",
      substitution: "y[0]=1(1)=1; y[1]=1(−1)+2(1)=1; y[2]=1(2)+2(−1)+3(1)=3; y[3]=2(2)+3(−1)=1; y[4]=3(2)=6",
      calculation: "y[n] = {1, 1, 3, 1, 6}; checksum: 1+1+3+1+6 = 12 = (6)(2); N_min = 3+3−1 = 5 (pad to 8 for radix-2 FFT)",
      finalAnswer: "y[n] = {1, 1, 3, 1, 6}; minimum linear-via-circular N = 5",
      interpretation: "If evaluated as a 3-point circular convolution without zero-padding, y[3]=1 wraps onto y[0] and y[4]=6 wraps onto y[1], corrupting the result to {2, 7, 3}.",
    },
    applications: [
      "Overlap-add / overlap-save fast FFT convolution for long audio reverbs.",
      "Cyclic prefix insertion in 5G/Wi-Fi OFDM to convert linear channel multipath into circular convolution.",
    ],
    commonMistakes: [
      "Running an N-point FFT convolution without zero-padding to ≥ L_x + L_h − 1.",
      "Forgetting the fast checksum Σy = (Σx)(Σh) to catch arithmetic slips.",
    ],
    summary: [
      "Linear convolution of lengths L_x and L_h produces L_x + L_h − 1 samples.",
      "Zero-padding to N ≥ L_x + L_h − 1 makes DFT multiplication match linear convolution.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-04-1",
        type: "numerical",
        prompt: "An 8-sample input x[n] is convolved with a 5-tap FIR filter h[n]. How many nonzero samples can the linear convolution output y[n] have?",
        options: ["12 samples", "13 samples", "8 samples", "40 samples"],
        correctIndex: 0,
        explanation: "L_y = L_x + L_h − 1 = 8 + 5 − 1 = 12 samples.",
        wrongReason: "Forgetting −1 gives 13 samples.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-18-04-2",
        type: "numerical",
        prompt: "What is the linear convolution of x[n] = {2, 1} with h[n] = {1, 3}?",
        options: ["{2, 7, 3}", "{2, 3, 3}", "{3, 7, 2}", "{2, 6, 3}"],
        correctIndex: 0,
        explanation: "y[0]=2, y[1]=2(3)+1(1)=7, y[2]=1(3)=3 (checksum: 3×4 = 12 = 2+7+3).",
        wrongReason: "Checksums for the other options do not equal 12.",
        chapterRef: "Ch.4 Sec.4.1",
      },
      {
        id: "q-18-04-3",
        type: "conceptual",
        prompt: "What minimum radix-2 FFT length N is required to compute the exact linear convolution of a 100-sample block with a 29-tap FIR filter without time-domain aliasing?",
        options: ["128", "100", "256", "64"],
        correctIndex: 0,
        explanation: "L_y = 100 + 29 − 1 = 128, which fits a 128-point radix-2 FFT.",
        wrongReason: "100 is not a power of 2 and would alias the 28 tail samples.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-18-04-4",
        type: "conceptual",
        prompt: "What happens if you multiply two 16-point DFTs of two 16-sample sequences and take the 16-point IDFT without zero-padding?",
        options: [
          "The 15 tail samples of linear convolution wrap around and add onto the first 15 samples (time-domain aliasing)",
          "You get the exact 31-sample linear convolution",
          "All samples become zero",
          "Frequency resolution doubles",
        ],
        correctIndex: 0,
        explanation: "DFT multiplication performs N-point circular convolution modulo 16.",
        wrongReason: "A 16-point IDFT cannot hold 31 samples without wrap-around.",
        chapterRef: "Ch.4 Sec.4.2",
      },
      {
        id: "q-18-04-5",
        type: "application",
        prompt: "Why do Wi-Fi and 5G OFDM symbols prepend a Cyclic Prefix (CP) longer than the wireless channel delay spread?",
        options: [
          "To turn linear multipath channel convolution into circular convolution so 1-tap FFT equalization works cleanly",
          "To double the transmit power",
          "To eliminate the need for an ADC",
          "To compress audio",
        ],
        correctIndex: 0,
        explanation: "CP makes the channel appear circular over the FFT window, avoiding inter-carrier interference.",
        wrongReason: "CP costs slight overhead rather than boosting power.",
        chapterRef: "Ch.4 Sec.4.2",
      },
    ],
    furtherExploration: "Continue to Chapter 5 for the Z-transform, unit-circle poles/zeros, and Region of Convergence (ROC).",
  },
  {
    id: "ch-05-z-transform-fundamentals",
    number: 5,
    title: "Z-Transform Fundamentals",
    readingMinutes: 17,
    badgeTitle: "Z-PLANE STABILITY ANALYST",
    introduction: {
      overview:
        "The Z-transform is the discrete-time counterpart of the Laplace transform, mapping shift-by-one-sample (x[n−1]) to multiplication by z⁻¹ and turning LCCDEs into rational transfer functions H(z).",
      whyItMatters:
        "Evaluating H(z) on the unit circle z = e^(jω) gives the exact frequency response, while checking whether all poles lie strictly inside |z| < 1 guarantees causal stability.",
      realWorldConnection:
        "Audio parametric equalizers, biquad IIR sections, and digital PLL loop filters are all designed by placing poles and zeros in the z-plane.",
      prerequisites: "Course 18 Chapter 3 LCCDEs and Course 14 Chapter 3 Laplace.",
    },
    prerequisiteBridge:
      "Connects s-plane left-half stability (Re(s) < 0) via z = e^(sT_s) to the z-plane unit circle |z| = 1 and Region of Convergence.",
    equationIds: ["DSP-ZT-001"],
    labPredictionPrompt:
      "Find H(z), pole/zero locations, ROC, and DC gain H(e^(j0)) for y[n] = x[n] − x[n−1] + 0.8 y[n−1].",
    references: ["Oppenheim, A. V., & Schafer, R. W., Discrete-Time Signal Processing, Pearson."],
    learningObjectives: [
      "Compute bilateral/unilateral Z-transforms X(z) = Σ x[n]z⁻ⁿ and apply the time-shift property z⁻ᵏ X(z).",
      "Relate causal stability to all poles of H(z) lying strictly inside the unit circle (|p_i| < 1).",
      "Evaluate frequency response H(e^(jω)) geometrically from pole and zero vectors on the unit circle.",
      "Explain why placing a zero on the unit circle at z = e^(±jω_0) creates a complete frequency notch.",
    ],
    foundationalConcepts: [
      "Unit delay z⁻¹: x[n − k] ↔ z⁻ᵏ X(z).",
      "Causal stability: ROC |z| > |p_max| includes the unit circle |z| = 1 iff every pole satisfies |p_i| < 1.",
      "Geometric magnitude: |H(e^(jω))| = |K| · Π|e^(jω) − z_j| / Π|e^(jω) − p_i|.",
    ],
    detailedTheory: [
      {
        heading: "Z-Transform Definition and Unit-Circle Stability",
        body: "X(z) = Σ_{n=−∞}^∞ x[n]z⁻ⁿ converges in an annular Region of Convergence (ROC). For causal LTI systems, the ROC extends outward from the outermost pole (|z| > |p_max|). The system is BIBO stable if and only if the ROC includes the unit circle |z| = 1—meaning every pole must satisfy |p_i| < 1.",
        assumptions: "Causal rational transfer function H(z) = B(z)/A(z).",
      },
      {
        heading: "Geometric Pole-Zero Frequency Response",
        body: "Setting z = e^(jω) evaluates the DTFT H(e^(jω)). Placing a zero directly on the unit circle at e^(±jω_0) forces |H(e^(jω_0))| = 0 (infinite notch), while placing a pole just inside at r·e^(±jω_0) (r ≈ 0.95) narrows the notch bandwidth.",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 5.1 — Complex z-plane unit circle |z| = 1 with stable pole inside (|p| < 1) and zero at z = 1.",
    },
    equations: [
      {
        label: "Z-Transform Pair & Causal Unit-Circle Stability",
        latex: "X(z) = \\sum_{n=-\\infty}^{\\infty} x[n] z^{-n}, \\qquad \\text{Causal BIBO Stable} \\iff |p_i| < 1\\;\\forall i",
        variables: [
          { symbol: "z", meaning: "Complex variable r·e^(jω)", unit: "dimensionless" },
          { symbol: "p_i", meaning: "Poles of H(z)", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Take Z-transform of y[n] − 0.8 y[n−1] = x[n] − x[n−1].",
      "Factor H(z) = (1 − z⁻¹)/(1 − 0.8 z⁻¹) = (z − 1)/(z − 0.8).",
      "Read zero at z = 1, pole at z = 0.8 (|0.8| < 1 ⇒ stable), and evaluate H(1) = 0.",
    ],
    workedExample: {
      title: "Pole-Zero Analysis of a DC-Blocking High-Pass Filter",
      given: "Causal LCCDE y[n] = x[n] − x[n−1] + 0.8 y[n−1].",
      required: "Transfer function H(z), pole/zero locations, ROC, DC gain, and Nyquist gain (ω = π).",
      formulaLatex: "H(z) = \\frac{1 - z^{-1}}{1 - 0.8 z^{-1}} = \\frac{z - 1}{z - 0.8}",
      substitution: "Zero z_1 = 1; Pole p_1 = 0.8; ROC: |z| > 0.8",
      calculation: "DC (z = 1): H(1) = (1−1)/(1−0.8) = 0; Nyquist (z = −1): H(−1) = (−1−1)/(−1−0.8) = 2/1.8 = 1.111",
      finalAnswer: "H(z) = (z−1)/(z−0.8), pole at 0.8 (stable), zero at 1, H(DC) = 0, |H(π)| = 1.11",
      interpretation: "A zero at z = 1 blocks DC completely while a pole at 0.8 keeps the high-pass transition sharp.",
    },
    applications: [
      "DC-blocking high-pass filters in microphone preamps.",
      "60 Hz powerline notch filters placing zeros at e^(±j 2π·60/f_s).",
    ],
    commonMistakes: [
      "Confusing s-plane stability (Re(s) < 0) with z-plane stability (|z| < 1): a pole at z = −0.5 is completely stable!",
      "Forgetting to multiply numerator/denominator by z^k before reading poles/zeros.",
    ],
    summary: [
      "The Z-transform converts difference equations into rational H(z) with delay operator z⁻¹.",
      "Causal LTI systems are BIBO stable iff all poles lie strictly inside the unit circle |z| < 1.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-05-1",
        type: "conceptual",
        prompt: "For a causal discrete-time LTI system to be BIBO stable, where must all poles of H(z) be located?",
        options: [
          "Strictly inside the unit circle (|z| < 1)",
          "In the left half-plane (Re(z) < 0)",
          "Directly on the unit circle (|z| = 1)",
          "Outside the unit circle (|z| > 1)",
        ],
        correctIndex: 0,
        explanation: "The causal ROC |z| > |p_max| includes the unit circle |z| = 1 iff |p_max| < 1.",
        wrongReason: "Left-half-plane stability applies to the continuous Laplace s-plane, not the z-plane.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-18-05-2",
        type: "numerical",
        prompt: "What is the Z-transform of x[n] = (0.6)^n u[n] and its Region of Convergence?",
        options: [
          "1 / (1 − 0.6 z⁻¹), |z| > 0.6",
          "1 / (1 + 0.6 z⁻¹), |z| > 0.6",
          "1 / (1 − 0.6 z⁻¹), |z| < 0.6",
          "0.6 / (1 − z⁻¹), |z| > 1",
        ],
        correctIndex: 0,
        explanation: "Σ_{n=0}^∞ (0.6 z⁻¹)^n = 1/(1 − 0.6 z⁻¹) for |0.6 z⁻¹| < 1 ⇒ |z| > 0.6.",
        wrongReason: "|z| < 0.6 corresponds to an anti-causal left-sided sequence.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-18-05-3",
        type: "conceptual",
        prompt: "Where in the z-plane should a pair of complex-conjugate zeros be placed to completely null out a 1 kHz interference tone at f_s = 8 kHz?",
        options: [
          "On the unit circle at z = e^(±jπ/4)",
          "At the origin z = 0",
          "At z = ±0.5",
          "At z = −1",
        ],
        correctIndex: 0,
        explanation: "ω_0 = 2π(1/8) = π/4; zeros on |z| = 1 at e^(±jπ/4) force |H(e^(jπ/4))| = 0.",
        wrongReason: "z = −1 nulls Nyquist (4 kHz), not 1 kHz.",
        chapterRef: "Ch.5 Sec.5.2",
      },
      {
        id: "q-18-05-4",
        type: "numerical",
        prompt: "A causal system has poles at z = −0.90 and z = +0.50. Is it BIBO stable?",
        options: [
          "Yes, because both poles have magnitude < 1",
          "No, because +0.50 is in the right half-plane",
          "No, because −0.90 is negative",
          "Only if it has no zeros",
        ],
        correctIndex: 0,
        explanation: "|−0.90| = 0.90 < 1 and |+0.50| = 0.50 < 1, so both lie inside the unit circle.",
        wrongReason: "Real-part sign does not determine stability in the z-plane.",
        chapterRef: "Ch.5 Sec.5.1",
      },
      {
        id: "q-18-05-5",
        type: "application",
        prompt: "What happens when a discrete filter pole is moved closer to the unit circle (e.g., from r = 0.7 to r = 0.98) at angle θ?",
        options: [
          "Resonant peak becomes sharper (narrower bandwidth) and impulse response rings longer",
          "DC gain drops to zero",
          "The filter becomes FIR",
          "Settling time becomes shorter",
        ],
        correctIndex: 0,
        explanation: "As r → 1, distance |e^(jθ) − r e^(jθ)| = 1 − r shrinks, creating a sharp narrow peak and slow r^n decay.",
        wrongReason: "Closer to the unit circle lengthens rather than shortens ringing.",
        chapterRef: "Ch.5 Sec.5.2",
      },
    ],
    furtherExploration: "Continue to Chapter 6 for the Discrete Fourier Transform (DFT), spectral leakage, and Cooley-Tukey FFT.",
  },
];
