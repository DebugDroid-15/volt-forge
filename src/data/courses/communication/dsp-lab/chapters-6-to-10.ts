import { ChapterContent } from "@/types/learning";

export const DSP_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-dft-and-fft",
    number: 6,
    title: "DFT and FFT",
    readingMinutes: 17,
    badgeTitle: "FFT SPECTRUM ARCHITECT",
    introduction: {
      overview:
        "The N-point Discrete Fourier Transform (DFT) samples the continuous spectrum at N uniform frequency bins Δf = f_s/N, while the Cooley-Tukey Fast Fourier Transform (FFT) slashes complexity from O(N²) to O(N log₂ N).",
      whyItMatters:
        "For N = 1024 points, the FFT runs >100× faster than direct DFT matrix multiplication—making real-time spectrum analyzers, OFDM, and audio compression possible.",
      realWorldConnection:
        "Spectrum analyzers, 5G OFDM demodulators, and radar Doppler processors all run radix-2 FFT pipelines.",
      prerequisites: "Course 06 Chapter 7 Fourier transform and Course 18 Chapter 5.",
    },
    prerequisiteBridge:
      "Formalizes N-point DFT bin spacing Δf = f_s/N, spectral leakage vs. coherent bin alignment, and radix-2 FFT complexity reduction.",
    equationIds: ["DSP-FFT-001"],
    labPredictionPrompt:
      "Compute frequency bin resolution Δf, bin index k for a 1.5 kHz tone, and FFT vs. DFT speedup factor for N = 1024 at f_s = 16.384 kHz.",
    references: ["Cooley, J. W., & Tukey, J. W., 'An algorithm for the machine calculation of complex Fourier series,' Math. Comp."],
    learningObjectives: [
      "Compute DFT frequency bin spacing Δf = f_s / N and bin center frequencies f_k = k·f_s/N.",
      "Compare direct DFT O(N²) complex multiplies against radix-2 FFT (N/2)·log₂(N).",
      "Distinguish coherent sampling (exact integer cycles in N) from non-coherent spectral leakage.",
      "Explain why zero-padding interpolates the DTFT spectrum without improving true two-tone resolution.",
    ],
    foundationalConcepts: [
      "Bin resolution Δf = f_s / N depends ONLY on total capture time T_win = N/f_s (Δf = 1/T_win)!",
      "Radix-2 FFT cuts complex multiplications from N² to (N/2)log₂(N).",
      "Zero-padding interpolates intermediate bins smoothly (less picket-fence loss) but cannot resolve closer tones than ~1/T_win.",
    ],
    detailedTheory: [
      {
        heading: "DFT Bins, Resolution, and Spectral Leakage",
        body: "X[k] = Σ_{n=0}^{N−1} x[n] e^(−j2πkn/N) evaluates the spectrum at f_k = k·f_s/N. Frequency resolution Δf = f_s/N = 1/T_win depends strictly on observation duration T_win. If an input tone falls between bins (non-integer cycles in N), energy smears across all bins ('spectral leakage').",
        assumptions: "Real or complex N-point finite record; N = 2^m for radix-2 FFT.",
      },
      {
        heading: "Cooley-Tukey Radix-2 FFT",
        body: "Splitting X[k] into even-indexed and odd-indexed half-length DFTs recursively exploits twiddle-factor symmetry W_N^(k+N/2) = −W_N^k, reducing N² complex multiplies to (N/2)log₂(N).",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 6.1 — Radix-2 FFT butterfly decomposition and DFT frequency bin spacing Δf = f_s/N.",
    },
    equations: [
      {
        label: "DFT Bin Resolution & Radix-2 FFT Complexity",
        latex: "\\Delta f = \\frac{f_s}{N} = \\frac{1}{T_{\\text{win}}}, \\qquad C_{\\text{DFT}} = N^2, \\quad C_{\\text{FFT}} = \\frac{N}{2}\\log_2 N",
        variables: [
          { symbol: "Δf", meaning: "Frequency bin spacing", unit: "Hz" },
          { symbol: "T_win", meaning: "Capture window duration N/f_s", unit: "s" },
          { symbol: "N", meaning: "FFT transform size (2^m)", unit: "samples" },
        ],
      },
    ],
    derivationSteps: [
      "Compute Δf = 16,384 / 1024 = 16.0 Hz.",
      "Find bin index k = 1500 / 16.0 = 93.75 (non-integer ⇒ leaks!).",
      "Compute speedup N² / [(N/2)log₂ N] = 1,048,576 / 5,120 = 204.8×.",
    ],
    workedExample: {
      title: "FFT Bin Resolution, Leakage Check, and Speedup",
      given: "f_s = 16.384 kHz, N = 1024 points, input tone f_in = 1.500 kHz.",
      required: "Bin spacing Δf, bin index k, leakage assessment, and FFT vs. DFT multiply speedup.",
      formulaLatex: "\\Delta f = \\frac{f_s}{N}, \\qquad k = \\frac{f_{\\text{in}}}{\\Delta f}",
      substitution: "Δf = 16,384 / 1024 = 16.0 Hz; k = 1500 / 16.0 = 93.75",
      calculation: "DFT: 1024² = 1,048,576; FFT: 512 × 10 = 5,120 ⇒ Speedup = 204.8×",
      finalAnswer: "Δf = 16.0 Hz, k = 93.75 (spectral leakage occurs), FFT is 204.8× faster",
      interpretation: "Because k = 93.75 is fractional, a Hann or Blackman window is needed to suppress leakage.",
    },
    applications: [
      "Real-time audio/RF FFT spectrum analyzers.",
      "5G/Wi-Fi OFDM baseband modulation and demodulation.",
    ],
    commonMistakes: [
      "Thinking zero-padding a 10 ms capture to 8192 points improves physical frequency resolution (it only interpolates; resolution remains ~1/10 ms = 100 Hz!).",
      "Forgetting that for real inputs x[n], bins k > N/2 are conjugate mirrors of negative frequencies.",
    ],
    summary: [
      "DFT bin spacing Δf = 1/T_win depends on total capture time, while FFT cuts compute from N² to (N/2)log₂ N.",
      "Non-integer cycles inside the DFT window cause spectral leakage across neighboring bins.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-06-1",
        type: "numerical",
        prompt: "An ADC samples at f_s = 40.96 kHz and captures N = 1024 samples for an FFT. What is the frequency bin spacing Δf?",
        options: ["40.0 Hz", "20.0 Hz", "80.0 Hz", "40.96 Hz"],
        correctIndex: 0,
        explanation: "Δf = f_s / N = 40,960 / 1024 = 40.0 Hz.",
        wrongReason: "Dividing by 2048 gives 20.0 Hz.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-18-06-2",
        type: "conceptual",
        prompt: "Does zero-padding a 128-sample signal out to 1024 samples before an FFT improve the ability to separate two closely spaced sinusoids?",
        options: [
          "No; it interpolates the spectrum more densely but true two-tone resolution is fixed by the original 128-sample capture duration",
          "Yes; it improves resolution by 8×",
          "Yes; it eliminates Nyquist aliasing",
          "No; zero-padding destroys all frequency information",
        ],
        correctIndex: 0,
        explanation: "Zero-padding interpolates the DTFT cleanly without adding new observation time T_win.",
        wrongReason: "Only collecting more actual signal samples (longer T_win) sharpens true resolution.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-18-06-3",
        type: "numerical",
        prompt: "Approximately how many complex multiplications does a radix-2 256-point FFT require: (N/2)log₂ N?",
        options: ["1,024", "65,536", "2,048", "256"],
        correctIndex: 0,
        explanation: "(256/2) × log₂(256) = 128 × 8 = 1,024 (64× fewer than 256² = 65,536).",
        wrongReason: "65,536 is the direct DFT N² cost.",
        chapterRef: "Ch.6 Sec.6.2",
      },
      {
        id: "q-18-06-4",
        type: "conceptual",
        prompt: "When does an N-point DFT of a pure sinusoid exhibit ZERO spectral leakage (all energy in a single bin)?",
        options: [
          "When the capture window contains an exact integer number of signal cycles (f_in = k·f_s/N)",
          "Whenever N is a power of 2",
          "When the signal amplitude equals 1",
          "Never; leakage always occurs",
        ],
        correctIndex: 0,
        explanation: "Exact integer cycles align periodic extension seamlessly without discontinuities.",
        wrongReason: "Power-of-2 N speeds up FFT compute, not leakage.",
        chapterRef: "Ch.6 Sec.6.1",
      },
      {
        id: "q-18-06-5",
        type: "application",
        prompt: "To achieve 1.0 Hz true frequency resolution on an FFT analyzer, what minimum signal acquisition time T_win is required?",
        options: ["1.0 s", "0.1 s", "10 ms", "Depends only on f_s"],
        correctIndex: 0,
        explanation: "Δf = f_s/N = 1/T_win ⇒ T_win = 1 / 1.0 Hz = 1.0 s.",
        wrongReason: "Increasing f_s without increasing T_win only raises Nyquist bandwidth, not resolution.",
        chapterRef: "Ch.6 Sec.6.1",
      },
    ],
    furtherExploration: "Continue to Chapter 7 for linear-phase FIR filter design and symmetric tap structures.",
  },
  {
    id: "ch-07-fir-filter-design",
    number: 7,
    title: "FIR Filter Design",
    readingMinutes: 16,
    badgeTitle: "LINEAR-PHASE FIR DESIGNER",
    introduction: {
      overview:
        "Finite Impulse Response (FIR) filters compute a weighted moving average of the last M inputs—offering unconditional stability and exact linear phase when coefficients are symmetric.",
      whyItMatters:
        "Exact linear phase means constant group delay τ_g = (N − 1)/2 samples across all frequencies, preserving digital pulse shapes and ECG/radar waveforms without phase distortion.",
      realWorldConnection:
        "Digital audio crossovers, Nyquist pulse-shaping filters, and ECG baseline filters rely on Type-I/II linear-phase FIR designs.",
      prerequisites: "Course 18 Chapters 4 and 5.",
    },
    prerequisiteBridge:
      "Connects symmetric impulse response h[n] = h[N−1−n] to constant group delay (N−1)/2 and transition-width tap sizing.",
    equationIds: ["DSP-FIR-001"],
    labPredictionPrompt:
      "Compute group delay (samples and ms) and Kaiser-estimated tap count N for a Hamming-windowed FIR low-pass filter (f_s = 10 kHz, Δf_trans = 200 Hz).",
    references: ["Oppenheim, A. V., & Schafer, R. W., Discrete-Time Signal Processing, Pearson."],
    learningObjectives: [
      "Prove that symmetric coefficients h[n] = ±h[N − 1 − n] guarantee exact linear phase and constant group delay (N − 1)/2.",
      "Classify Type I–IV linear-phase FIR filters and identify which types have forced zeros at ω = 0 or ω = π.",
      "Estimate required FIR length N ≈ 3.3 / (Δf_trans / f_s) for Hamming-windowed or Kaiser designs.",
      "Explain how Parks-McClellan (equiripple) optimization reduces tap count vs. windowing.",
    ],
    foundationalConcepts: [
      "Group delay τ_g = (N − 1)/2 samples: all frequencies suffer identical delay, preventing phase dispersion.",
      "Type II (even length N, symmetric) ALWAYS has H(e^(jπ)) = 0 — never use it for high-pass filters!",
      "FIR tap count scales inversely with normalized transition width Δf_trans / f_s.",
    ],
    detailedTheory: [
      {
        heading: "Linear Phase Symmetry and Group Delay",
        body: "For an N-tap causal FIR filter satisfying h[n] = h[N−1−n], factoring out e^(−jω(N−1)/2) leaves a purely real amplitude response A(ω). Every frequency passes with exact group delay τ_g = (N − 1)/2 samples (or (N − 1)/(2f_s) seconds).",
        assumptions: "Symmetric real FIR coefficients.",
      },
      {
        heading: "FIR Types I–IV and Tap-Count Scaling",
        body: "Type I (odd N, symmetric) supports all filter types. Type II (even N, symmetric) forces a zero at ω = π (unsuitable for high-pass). Windowed FIR length scales roughly as N ≈ C_win · f_s / Δf_trans (C_win ≈ 3.3 for Hamming, ~53 dB stopband).",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 7.1 — Tapped-delay-line FIR structure with symmetric coefficients h[0] = h[N−1].",
    },
    equations: [
      {
        label: "FIR Linear-Phase Group Delay & Hamming Length Estimate",
        latex: "\\tau_g = \\frac{N - 1}{2}\\;\\text{samples}, \\qquad N_{\\text{Hamming}} \\approx \\frac{3.3\\,f_s}{\\Delta f_{\\text{trans}}}",
        variables: [
          { symbol: "N", meaning: "Number of FIR taps (order + 1)", unit: "taps" },
          { symbol: "τ_g", meaning: "Constant group delay", unit: "samples" },
          { symbol: "Δf_trans", meaning: "Transition bandwidth f_stop − f_pass", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Estimate Hamming tap count N ≈ 3.3 × 10,000 / 200 = 165 taps.",
      "Compute group delay τ_g = (165 − 1)/2 = 82 samples = 8.2 ms.",
    ],
    workedExample: {
      title: "Hamming FIR Tap Count and Group Delay",
      given: "f_s = 10 kHz, transition width Δf_trans = 200 Hz.",
      required: "Estimated FIR tap count N and resulting group delay τ_g (samples and ms).",
      formulaLatex: "N \\approx \\frac{3.3\\,f_s}{\\Delta f_{\\text{trans}}}, \\qquad \\tau_g = \\frac{N - 1}{2 f_s}",
      substitution: "N ≈ 3.3 × 10,000 / 200 = 165 taps (odd ⇒ Type I)",
      calculation: "τ_g = (165 − 1) / 2 = 82 samples; in ms: 82 / 10,000 = 8.20 ms",
      finalAnswer: "N ≈ 165 taps, τ_g = 82 samples (8.20 ms)",
      interpretation: "Sharp transitions at high f_s require large N; decimation or IIR filters cut compute dramatically.",
    },
    applications: [
      "Linear-phase ECG and radar pulse-compression filters.",
      "Multirate decimation/interpolation anti-imaging FIR stages.",
    ],
    commonMistakes: [
      "Designing an even-length (Type II) symmetric FIR high-pass filter (it forces 0 gain at Nyquist!).",
      "Exploiting symmetry without folding additions (symmetric N-tap FIR needs only ~N/2 multipliers).",
    ],
    summary: [
      "Symmetric FIR filters deliver unconditional stability and distortion-free constant group delay (N−1)/2.",
      "Tap count N scales inversely with transition width Δf_trans / f_s.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-07-1",
        type: "numerical",
        prompt: "A symmetric 41-tap linear-phase FIR filter runs at f_s = 20 kHz. What is its constant group delay in samples and milliseconds?",
        options: ["20 samples (1.0 ms)", "41 samples (2.05 ms)", "20.5 samples (1.025 ms)", "10 samples (0.5 ms)"],
        correctIndex: 0,
        explanation: "τ_g = (41 − 1)/2 = 20 samples; 20 / 20,000 = 1.0 ms.",
        wrongReason: "Using N/2 instead of (N−1)/2 gives 20.5 samples.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-18-07-2",
        type: "conceptual",
        prompt: "Why is a Type-II symmetric FIR filter (even number of taps N) unsuitable for a high-pass filter?",
        options: [
          "Its symmetry forces an exact frequency zero at Nyquist (ω = π)",
          "It is always unstable",
          "It has nonlinear phase",
          "It cannot pass DC",
        ],
        correctIndex: 0,
        explanation: "Summing symmetric even-length pairs multiplied by (−1)^n cancels out identically at ω = π.",
        wrongReason: "Type II has linear phase and passes DC, but kills Nyquist.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-18-07-3",
        type: "numerical",
        prompt: "If you tighten a Hamming FIR filter's transition width Δf_trans by half (e.g., 400 Hz → 200 Hz) at fixed f_s, how does required tap count N change?",
        options: ["Doubles (2×)", "Halves (0.5×)", "Quadruples (4×)", "Unchanged"],
        correctIndex: 0,
        explanation: "N ∝ 1 / Δf_trans, so halving transition width doubles N.",
        wrongReason: "Sharper roll-off requires more impulse-response taps.",
        chapterRef: "Ch.7 Sec.7.2",
      },
      {
        id: "q-18-07-4",
        type: "conceptual",
        prompt: "What happens to a square digital pulse passed through a nonlinear-phase filter vs. a linear-phase FIR filter?",
        options: [
          "Linear-phase delays all harmonics equally (preserving pulse shape), whereas nonlinear phase smears edges",
          "Linear-phase amplifies high frequencies",
          "Nonlinear phase eliminates group delay",
          "Both distort the pulse identically",
        ],
        correctIndex: 0,
        explanation: "Constant group delay keeps Fourier harmonics aligned in time.",
        wrongReason: "Phase dispersion distorts time-domain pulse edges even if magnitude is flat.",
        chapterRef: "Ch.7 Sec.7.1",
      },
      {
        id: "q-18-07-5",
        type: "application",
        prompt: "How can hardware multipliers be cut in half when implementing a 101-tap symmetric FIR filter on an FPGA?",
        options: [
          "Pre-add symmetric sample pairs (x[n−k] + x[n−(N−1−k)]) before multiplying by h[k]",
          "Drop every second tap",
          "Use an IIR pole",
          "Run at half sample rate",
        ],
        correctIndex: 0,
        explanation: "Because h[k] = h[N−1−k], factoring h[k] halves multiplier count.",
        wrongReason: "Dropping taps ruins the frequency response.",
        chapterRef: "Ch.7 Sec.7.1",
      },
    ],
    furtherExploration: "Continue to Chapter 8 for recursive IIR filters, Butterworth/Chebyshev prototypes, and Bilinear Transform frequency warping.",
  },
  {
    id: "ch-08-iir-filter-design",
    number: 8,
    title: "IIR Filter Design",
    readingMinutes: 17,
    badgeTitle: "BILINEAR IIR ENGINEER",
    introduction: {
      overview:
        "Infinite Impulse Response (IIR) filters use output feedback to achieve steep brick-wall roll-offs with 5–10× fewer multiplications than FIR filters, typically synthesized by mapping classic analog prototypes via the Bilinear Transform.",
      whyItMatters:
        "The Bilinear Transform s = (2/T_s)(1 − z⁻¹)/(1 + z⁻¹) maps the entire jΩ analog axis onto the unit circle without aliasing—at the cost of nonlinear frequency warping that must be pre-warped.",
      realWorldConnection:
        "Cascaded second-order biquad (SOS) IIR sections power audio parametric EQs, active-crossover DSPs, and real-time control compensators.",
      prerequisites: "Course 18 Chapter 5 Z-transform and Course 05 Chapter 9 analog filters.",
    },
    prerequisiteBridge:
      "Maps continuous-time Butterworth/Chebyshev s-domain filters into stable z-domain biquads via Bilinear pre-warping Ω_a = (2/T_s)tan(ω_d/2).",
    equationIds: ["DSP-IIR-001"],
    labPredictionPrompt:
      "Pre-warp a digital cutoff f_c = 2.0 kHz at f_s = 10 kHz into its analog prototype frequency Ω_a (rad/s) for Bilinear Transform design.",
    references: ["Proakis, J. G., & Manolakis, D. G., Digital Signal Processing, Pearson."],
    learningObjectives: [
      "Contrast IIR efficiency (sharp cutoffs at low order, nonlinear phase) against FIR (linear phase, high order).",
      "Apply the Bilinear Transform s = (2/T_s)(1 − z⁻¹)/(1 + z⁻¹) and explain why it guarantees unit-circle stability without aliasing.",
      "Pre-warp target digital frequencies Ω_a = (2/T_s)·tan(ω_d / 2) before analog prototype synthesis.",
      "Explain why high-order IIR filters are factored into Second-Order Sections (biquads) to avoid coefficient-quantization instability.",
    ],
    foundationalConcepts: [
      "Bilinear mapping: Re(s) < 0 maps strictly inside |z| < 1; jΩ ∈ (−∞, +∞) maps onto ω ∈ (−π, π).",
      "Pre-warping: Ω_a = (2/T_s)·tan(π f_c / f_s) ensures exact digital cutoff placement.",
      "Direct-Form high-order (>4th) IIR polynomials are hypersensitive to rounding; always cascade 2nd-order biquads (SOS).",
    ],
    detailedTheory: [
      {
        heading: "Bilinear Transform and Frequency Pre-Warping",
        body: "Impulse-invariant design suffers high-frequency aliasing. The Bilinear Transform substitutes s = (2/T_s)(1 − z⁻¹)/(1 + z⁻¹), compressing the infinite jΩ axis cleanly onto [−π, π] via ω_d = 2 arctan(Ω_a T_s / 2). To hit exact cutoff ω_d, pre-warp the analog design frequency to Ω_a = (2/T_s)tan(ω_d/2).",
        assumptions: "Target magnitude specifications at discrete corner frequencies.",
      },
      {
        heading: "Second-Order Sections (Biquads) and Coefficient Sensitivity",
        body: "Root sensitivity grows exponentially with polynomial degree: quantizing an 8th-order Direct-Form IIR denominator can push poles outside |z| = 1! Factoring H(z) into cascaded 2nd-order biquads keeps poles robustly inside the unit circle.",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 8.1 — Bilinear s-plane to z-plane mapping and frequency pre-warping curve.",
    },
    equations: [
      {
        label: "Bilinear Transform & Pre-Warping Formula",
        latex: "s = \\frac{2}{T_s}\\frac{1 - z^{-1}}{1 + z^{-1}}, \\qquad \\Omega_a = \\frac{2}{T_s}\\tan\\!\\left(\\frac{\\omega_d}{2}\\right) = 2 f_s \\tan\\!\\left(\\frac{\\pi f_c}{f_s}\\right)",
        variables: [
          { symbol: "T_s, f_s", meaning: "Sampling period and rate", unit: "s, Hz" },
          { symbol: "ω_d", meaning: "Target digital angular frequency (2π f_c / f_s)", unit: "rad/sample" },
          { symbol: "Ω_a", meaning: "Pre-warped analog prototype frequency", unit: "rad/s" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ω_d / 2 = π × 2000 / 10,000 = 0.2π rad (36°).",
      "Evaluate Ω_a = 2 × 10,000 × tan(0.2π).",
    ],
    workedExample: {
      title: "Bilinear Pre-Warping for a 2 kHz Digital Low-Pass Filter",
      given: "Target digital cutoff f_c = 2.0 kHz at sampling rate f_s = 10.0 kHz.",
      required: "Pre-warped analog prototype frequency Ω_a (rad/s) and unwarped error comparison.",
      formulaLatex: "\\Omega_a = 2 f_s \\tan\\!\\left(\\frac{\\pi f_c}{f_s}\\right)",
      substitution: "π f_c / f_s = π(2/10) = 0.6283 rad (36°); tan(36°) = 0.7265",
      calculation: "Ω_a = 20,000 × 0.7265 = 14,531 rad/s (vs. unwarped 2π×2000 = 12,566 rad/s)",
      finalAnswer: "Pre-warped Ω_a = 14,531 rad/s (2,313 Hz analog)",
      interpretation: "Without pre-warping, bilinear compression would shift the digital cutoff noticeably below 2.0 kHz.",
    },
    applications: [
      "Cascaded biquad audio parametric equalizers.",
      "Compact recursive IIR notch/bandpass filters on microcontrollers.",
    ],
    commonMistakes: [
      "Forgetting to pre-warp Ω_a when f_c is a significant fraction (>10%) of f_s.",
      "Implementing an 8th-order IIR filter in Direct Form instead of Second-Order Sections (SOS).",
    ],
    summary: [
      "The Bilinear Transform maps stable analog filters to stable digital IIR filters without aliasing.",
      "Pre-warping corrects nonlinear tangent compression, and biquad factorization prevents quantization instability.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-08-1",
        type: "numerical",
        prompt: "A digital filter at f_s = 8.0 kHz needs a cutoff at f_c = 2.0 kHz (ω_d = π/2). What is the pre-warped analog frequency Ω_a?",
        options: ["16,000 rad/s", "12,566 rad/s", "8,000 rad/s", "4,000 rad/s"],
        correctIndex: 0,
        explanation: "Ω_a = 2 f_s tan(π/4) = 2 × 8000 × 1.0 = 16,000 rad/s.",
        wrongReason: "12,566 rad/s is 2π(2000) without bilinear pre-warping.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-18-08-2",
        type: "conceptual",
        prompt: "Why does the Bilinear Transform never suffer frequency-domain aliasing unlike Impulse Invariance?",
        options: [
          "It maps the entire infinite jΩ analog axis one-to-one onto the finite unit circle [−π, π]",
          "It uses only FIR taps",
          "It forces all poles to zero",
          "It runs at infinite sample rate",
        ],
        correctIndex: 0,
        explanation: "Tangent compression squeezes Ω = ±∞ neatly onto ω = ±π without folding.",
        wrongReason: "Bilinear IIR filters still have recursive poles and finite f_s.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-18-08-3",
        type: "conceptual",
        prompt: "Why are 6th-order or 8th-order IIR filters implemented as cascaded Second-Order Sections (biquads) rather than a single Direct-Form equation?",
        options: [
          "High-order polynomial roots are hypersensitive to fixed-point coefficient rounding, which can push poles outside |z| = 1",
          "Biquads have exact linear phase",
          "Direct-Form requires floating point",
          "Biquads eliminate all multiplications",
        ],
        correctIndex: 0,
        explanation: "Factoring into quadratic sections keeps pole locations insensitive to coefficient quantization.",
        wrongReason: "Biquads still have nonlinear IIR phase.",
        chapterRef: "Ch.8 Sec.8.2",
      },
      {
        id: "q-18-08-4",
        type: "conceptual",
        prompt: "When is an IIR filter generally preferred over an FIR filter?",
        options: [
          "When steep magnitude selectivity is needed with minimal MAC compute and latency, and linear phase is not required",
          "When exact constant group delay is mandatory",
          "When unconditional stability regardless of coefficient precision is required",
          "When zero feedback is desired",
        ],
        correctIndex: 0,
        explanation: "IIR achieves sharp cutoffs at ~5–10× lower order than FIR.",
        wrongReason: "Linear phase requires FIR.",
        chapterRef: "Ch.8 Sec.8.1",
      },
      {
        id: "q-18-08-5",
        type: "application",
        prompt: "Under the Bilinear Transform s = (2/T_s)(1 − z⁻¹)/(1 + z⁻¹), where does analog DC (s = 0) map?",
        options: ["z = +1 (ω = 0)", "z = −1 (ω = π)", "z = 0", "z = ∞"],
        correctIndex: 0,
        explanation: "Setting z = 1 makes (1 − 1)/(1 + 1) = 0 = s.",
        wrongReason: "z = −1 maps to s = ∞ (analog infinity maps to digital Nyquist).",
        chapterRef: "Ch.8 Sec.8.1",
      },
    ],
    furtherExploration: "Continue to Chapter 9 for window functions (Hann, Hamming, Blackman) and fixed-point quantization effects.",
  },
  {
    id: "ch-09-windowing-and-quantization",
    number: 9,
    title: "Windowing and Quantization",
    readingMinutes: 16,
    badgeTitle: "WINDOW & QUANTIZATION ANALYST",
    introduction: {
      overview:
        "Truncating an infinite ideal impulse response or finite FFT record multiplies it by a window w[n], convolving the true spectrum with W(e^(jω))—creating a fundamental trade-off between main-lobe width and sidelobe leakage.",
      whyItMatters:
        "Choosing Rectangular vs. Hann vs. Blackman windows determines whether a weak −60 dB harmonic can be seen next to a strong fundamental, while coefficient quantization shifts filter poles.",
      realWorldConnection:
        "THD+N audio distortion analyzers use Blackman-Harris windows (−92 dB sidelobes) to uncover parts-per-million harmonics.",
      prerequisites: "Course 18 Chapters 6 and 7.",
    },
    prerequisiteBridge:
      "Connects time-domain window multiplication to frequency-domain main-lobe/sidelobe convolution, Gibbs phenomenon, and finite-wordlength limit cycles.",
    equationIds: ["DSP-WIN-001"],
    labPredictionPrompt:
      "Compare main-lobe width and peak sidelobe attenuation for Rectangular, Hann, Hamming, and Blackman windows on a 64-point FFT.",
    references: ["Harris, F. J., 'On the use of windows for harmonic analysis with the DFT,' Proc. IEEE."],
    learningObjectives: [
      "Explain why multiplying by w[n] in time convolves the spectrum with W(e^(jω)) in frequency.",
      "Compare Rectangular (−13 dB sidelobe, narrowest main lobe), Hann (−31 dB), Hamming (−43 dB), and Blackman (−58 dB, widest main lobe).",
      "Explain the Gibbs phenomenon (~9% overshoot) in rectangular-truncated ideal filters.",
      "Identify finite-wordlength hazards: coefficient quantization drift and zero-input IIR limit cycles.",
    ],
    foundationalConcepts: [
      "Main-lobe vs. sidelobe trade-off: tapering ends suppresses sidelobes at the cost of a wider main lobe.",
      "Gibbs phenomenon: abrupt truncation leaves ~9% ripple overshoot regardless of filter length N.",
      "IIR limit cycles: rounding feedback y[n−1] can trap an idle IIR filter in small steady-state oscillations.",
    ],
    detailedTheory: [
      {
        heading: "Spectral Windowing Trade-Offs",
        body: "Multiplying x[n]·w[n] convolves X(e^(jω)) * W(e^(jω)). A Rectangular window has the sharpest main lobe (4π/N) but terrible −13 dB sidelobes (Gibbs ~9% ripple). Tapered windows (Hann −31 dB, Hamming −43 dB, Blackman −58 dB) push sidelobes down dramatically while widening the main lobe to 8π/N–12π/N.",
        assumptions: "N-point symmetric window w[n].",
      },
      {
        heading: "Quantization and Limit-Cycle Oscillations",
        body: "Quantizing ADC samples adds white noise; quantizing filter coefficients perturbs pole/zero locations; and rounding internal products inside recursive IIR loops can cause small autonomous 'limit-cycle' oscillations even when input is zero.",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 9.1 — Window frequency responses comparing Rectangular (−13 dB) vs. Hann and Blackman sidelobes.",
    },
    equations: [
      {
        label: "Generalized Cosine Window & Spectral Convolution",
        latex: "w[n] = a_0 - a_1\\cos\\!\\left(\\frac{2\\pi n}{N-1}\\right) + a_2\\cos\\!\\left(\\frac{4\\pi n}{N-1}\\right), \\qquad \\mathcal{F}\\{x[n]w[n]\\} = \\frac{1}{2\\pi} X * W",
        variables: [
          { symbol: "a_0, a_1, a_2", meaning: "Window coefficients (Hann: 0.5, 0.5, 0; Hamming: 0.54, 0.46, 0)", unit: "dimensionless" },
          { symbol: "N", meaning: "Window length", unit: "samples" },
        ],
      },
    ],
    derivationSteps: [
      "Identify main-lobe null-to-null width: Rect 4π/N, Hann/Hamming 8π/N, Blackman 12π/N.",
      "Compare dynamic-range visibility of a −45 dB spur under each window.",
    ],
    workedExample: {
      title: "Selecting a Window to Detect a −45 dB Second Harmonic",
      given: "An FFT spectrum analyzer (N = 256) must detect a −45 dB second harmonic located 5 bins away from a non-coherent fundamental.",
      required: "Evaluate Rectangular (−13 dB), Hann (−31 dB), and Blackman (−58 dB) windows.",
      formulaLatex: "\\text{Main-lobe half-width} = \\frac{K\\pi}{N}\\;(\\text{bins} = K/2)",
      substitution: "Rect: −13 dB sidelobe; Hann: −31 dB; Blackman: −58 dB (half-width = 3 bins)",
      calculation: "Blackman sidelobes (−58 dB) sit 13 dB below the −45 dB harmonic, and its 3-bin half-width clears the 5-bin separation!",
      finalAnswer: "Select Blackman (−58 dB sidelobes, 3-bin half-width clears 5-bin spacing)",
      interpretation: "Rectangular and Hann sidelobes would completely bury a −45 dB non-coherent harmonic.",
    },
    applications: [
      "Audio THD+N spectrum measurements using Blackman-Harris windows.",
      "FIR filter truncation suppressing Gibbs passband ripple.",
    ],
    commonMistakes: [
      "Assuming a Rectangular window resolves every signal best (true only for coherent tones; non-coherent weak tones get buried in −13 dB sidelobes).",
      "Forgetting to scale FFT amplitudes by the window's coherent gain (e.g., 0.50 for Hann).",
    ],
    summary: [
      "Tapering time windows suppresses spectral sidelobes at the expense of a wider main lobe.",
      "Coefficient quantization and IIR rounding limit cycles must be managed in fixed-point DSP.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-09-1",
        type: "conceptual",
        prompt: "What is the fundamental trade-off when switching from a Rectangular window to a Blackman window?",
        options: [
          "Sidelobe leakage drops dramatically (−13 dB → −58 dB), but main-lobe width widens (3× wider)",
          "Main lobe narrows and sidelobes drop simultaneously",
          "Nyquist frequency doubles",
          "FFT compute drops by 10×",
        ],
        correctIndex: 0,
        explanation: "Time-frequency uncertainty trades main-lobe frequency sharpness for sidelobe suppression.",
        wrongReason: "No window narrows the main lobe while lowering sidelobes.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-18-09-2",
        type: "conceptual",
        prompt: "What causes the Gibbs phenomenon (~9% ripple overshoot) in an ideal brick-wall FIR filter truncated with a Rectangular window?",
        options: [
          "Abrupt discontinuity at the edges of the finite time window",
          "ADC bit overflow",
          "IIR feedback instability",
          "Aliasing above f_s/2",
        ],
        correctIndex: 0,
        explanation: "Truncating sin(ω_c n)/(πn) abruptly creates ~9% oscillatory overshoot that never shrinks with N.",
        wrongReason: "FIR filters have no feedback instability.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-18-09-3",
        type: "conceptual",
        prompt: "What is a zero-input limit cycle in a fixed-point IIR filter?",
        options: [
          "Small persistent output oscillations caused by rounding/truncation nonlinearities inside the feedback loop",
          "Exact zero output",
          "High-frequency aliasing from the ADC",
          "Spectral leakage in an FFT",
        ],
        correctIndex: 0,
        explanation: "Quantizing y[n−1] creates deadbands where rounded states bounce indefinitely.",
        wrongReason: "Limit cycles are internal to recursive IIR arithmetic, not ADC aliasing.",
        chapterRef: "Ch.9 Sec.9.2",
      },
      {
        id: "q-18-09-4",
        type: "numerical",
        prompt: "A Hann window scales a coherent sinusoid's FFT peak by its coherent gain of 0.50. If the windowed FFT shows 0.25 V_rms, what is the true RMS amplitude?",
        options: ["0.50 V_rms", "0.125 V_rms", "0.25 V_rms", "1.00 V_rms"],
        correctIndex: 0,
        explanation: "True amplitude = measured / coherent gain = 0.25 / 0.50 = 0.50 V_rms.",
        wrongReason: "Multiplying by 0.50 instead of dividing doubles the attenuation error.",
        chapterRef: "Ch.9 Sec.9.1",
      },
      {
        id: "q-18-09-5",
        type: "application",
        prompt: "Which window has the lowest peak sidelobes among Rectangular (−13 dB), Hann (−31 dB), Hamming (−43 dB), and Blackman (−58 dB)?",
        options: ["Blackman (−58 dB)", "Hamming (−43 dB)", "Hann (−31 dB)", "Rectangular (−13 dB)"],
        correctIndex: 0,
        explanation: "Blackman's 3-term cosine taper suppresses sidelobes to −58 dB.",
        wrongReason: "Rectangular has the highest (−13 dB) sidelobes.",
        chapterRef: "Ch.9 Sec.9.1",
      },
    ],
    furtherExploration: "Continue to Chapter 10 for ADC quantization noise, SQNR = 6.02N + 1.76 dB, and oversampling.",
  },
  {
    id: "ch-10-signal-to-quantization-noise-rat",
    number: 10,
    title: "Signal-to-Quantization-Noise Ratio and DSP Applications",
    readingMinutes: 16,
    badgeTitle: "MIXED-SIGNAL DSP ARCHITECT",
    introduction: {
      overview:
        "Rounding continuous voltages to N-bit binary words injects quantization error e[n] ∈ [−Δ/2, +Δ/2], imposing a fundamental Signal-to-Quantization-Noise Ratio ceiling of 6.02N + 1.76 dB.",
      whyItMatters:
        "Understanding SQNR, Effective Number of Bits (ENOB), and oversampling processing gain (10·log₁₀(OSR)) explains how 1-bit sigma-delta audio ADCs achieve >100 dB dynamic range.",
      realWorldConnection:
        "24-bit studio audio interfaces, software-defined radios, and precision instrumentation all budget ADC bits using SQNR and oversampling.",
      prerequisites: "Course 18 Chapter 9 quantization.",
    },
    prerequisiteBridge:
      "Derives uniform quantization noise variance Δ²/12, full-scale sinusoidal SQNR = 6.02N + 1.76 dB, ENOB, and oversampling SNR gain.",
    equationIds: ["DSP-SQNR-001"],
    labPredictionPrompt:
      "Compute ideal SQNR (dB) for a 12-bit ADC, its ENOB if measured SINAD is 68.0 dB, and the processing gain (dB) of 16× oversampling.",
    references: ["Oppenheim, A. V., & Schafer, R. W., Discrete-Time Signal Processing, Pearson."],
    learningObjectives: [
      "Derive uniform quantization noise power σ_q² = Δ²/12 where step size Δ = V_FSR / 2^N.",
      "Derive full-scale sinusoidal SQNR_dB = 6.02 N + 1.76 dB.",
      "Compute Effective Number of Bits ENOB = (SINAD_dB − 1.76) / 6.02 from measured ADC distortion+noise.",
      "Calculate oversampling processing gain 10·log₁₀(OSR) (~3.01 dB or +0.5 bit per 4× oversampling without noise shaping).",
    ],
    foundationalConcepts: [
      "Every +1 ADC bit doubles voltage levels and improves SQNR by +6.02 dB.",
      "Quantization variance σ_q² = Δ²/12 spreads evenly across [−f_s/2, +f_s/2].",
      "Oversampling by OSR spreads fixed Δ²/12 noise over a wider band, gaining +3.01 dB (0.5 bit) per 2× OSR after digital low-pass decimation.",
    ],
    detailedTheory: [
      {
        heading: "Uniform Quantization Noise and SQNR Derivation",
        body: "An N-bit ADC spanning V_FSR has step Δ = V_FSR/2^N. Modeling rounding error as uniform over [−Δ/2, Δ/2] gives noise variance σ_q² = Δ²/12. A full-scale sine wave (amplitude V_FSR/2) has signal power (V_FSR/2)²/2 = 2^(2N) Δ² / 8. Dividing gives SQNR = 1.5·2^(2N), or 10·log₁₀(1.5·2^(2N)) = 6.02 N + 1.76 dB.",
        assumptions: "Busy input signal across many LSBs; uniform rounding without clipping.",
      },
      {
        heading: "ENOB and Oversampling Processing Gain",
        body: "Real ADCs suffer thermal noise and harmonic distortion, quantified by SINAD and ENOB = (SINAD − 1.76)/6.02. Sampling at OSR·(2 f_bw) and digitally filtering back to f_bw rejects (OSR − 1)/OSR of the white quantization noise, adding +10·log₁₀(OSR) dB (and sigma-delta noise shaping adds even more!).",
      },
    ],
    diagram: {
      kind: "dsp-fir",
      caption: "Figure 10.1 — Uniform quantization error Δ²/12 and oversampling noise-floor reduction.",
    },
    equations: [
      {
        label: "Full-Scale Sinusoidal SQNR, ENOB & Oversampling Gain",
        latex: "\\text{SQNR}_{\\text{dB}} = 6.02\\,N + 1.76, \\qquad \\text{ENOB} = \\frac{\\text{SINAD}_{\\text{dB}} - 1.76}{6.02}, \\qquad G_{\\text{OSR}} = 10\\log_{10}(\\text{OSR})",
        variables: [
          { symbol: "N", meaning: "ADC resolution", unit: "bits" },
          { symbol: "SINAD", meaning: "Measured Signal-to-Noise-and-Distortion", unit: "dB" },
          { symbol: "OSR", meaning: "Oversampling ratio f_s / (2 f_bw)", unit: "ratio" },
        ],
      },
    ],
    derivationSteps: [
      "Compute ideal 12-bit SQNR = 6.02(12) + 1.76 = 74.0 dB.",
      "Compute ENOB = (68.0 − 1.76) / 6.02 = 11.0 bits.",
      "Compute 16× oversampling gain = 10·log₁₀(16) = 12.04 dB (+2.0 extra bits).",
    ],
    workedExample: {
      title: "12-Bit ADC SQNR, ENOB, and 16× Oversampling Gain",
      given: "N = 12 bits, measured SINAD = 68.0 dB, oversampling ratio OSR = 16.",
      required: "Ideal SQNR, ENOB, and oversampling processing gain (dB).",
      formulaLatex: "\\text{SQNR} = 6.02(12) + 1.76, \\qquad \\text{ENOB} = \\frac{68.0 - 1.76}{6.02}",
      substitution: "SQNR = 72.24 + 1.76 = 74.0 dB; ENOB = 66.24 / 6.02; G_OSR = 10·log₁₀(16)",
      calculation: "ENOB = 11.00 bits; G_OSR = 12.04 dB (+2.0 bits)",
      finalAnswer: "Ideal SQNR = 74.0 dB, ENOB = 11.0 bits, 16× OSR gain = +12.04 dB",
      interpretation: "Thermal/distortion losses cost 1 effective bit (12 → 11), which 16× oversampling + decimation more than recovers (+2 bits).",
    },
    applications: [
      "24-bit sigma-delta studio audio ADCs combining oversampling with noise shaping.",
      "Software-defined radio (SDR) high-dynamic-range IF digitization.",
    ],
    commonMistakes: [
      "Applying 6.02N + 1.76 dB to a low-level −20 dBFS signal without subtracting 20 dB backoff.",
      "Expecting 4× oversampling without noise shaping to gain +12 dB (4× OSR gives +6.02 dB = +1 bit).",
    ],
    summary: [
      "Full-scale sinusoidal SQNR = 6.02N + 1.76 dB adds ~6 dB per bit.",
      "ENOB captures real-world noise/distortion, while oversampling trades speed for +3 dB per octave of OSR.",
    ],
    knowledgeCheck: [
      {
        id: "q-18-10-1",
        type: "numerical",
        prompt: "What is the ideal full-scale sinusoidal SQNR of an 8-bit ADC?",
        options: ["49.92 dB", "48.16 dB", "61.96 dB", "98.08 dB"],
        correctIndex: 0,
        explanation: "6.02(8) + 1.76 = 48.16 + 1.76 = 49.92 dB.",
        wrongReason: "48.16 dB omits the +1.76 dB sinusoidal peak-to-RMS factor.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-18-10-2",
        type: "numerical",
        prompt: "An ADC has a measured SINAD of 74.0 dB. What is its Effective Number of Bits (ENOB)?",
        options: ["12.0 bits", "10.0 bits", "14.0 bits", "11.0 bits"],
        correctIndex: 0,
        explanation: "ENOB = (74.0 − 1.76) / 6.02 = 72.24 / 6.02 = 12.0 bits.",
        wrongReason: "Dividing 74 by 6.02 without subtracting 1.76 overestimates ENOB.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-18-10-3",
        type: "numerical",
        prompt: "By how many dB does 4× oversampling (without noise shaping) improve ideal SQNR after digital low-pass decimation?",
        options: ["+6.02 dB (+1 bit)", "+12.04 dB (+2 bits)", "+3.01 dB (+0.5 bit)", "+24.08 dB"],
        correctIndex: 0,
        explanation: "10·log₁₀(4) = +6.02 dB (equivalent to +1 effective bit).",
        wrongReason: "+3.01 dB corresponds to 2× OSR.",
        chapterRef: "Ch.10 Sec.10.2",
      },
      {
        id: "q-18-10-4",
        type: "conceptual",
        prompt: "What is the RMS quantization error noise voltage of a uniform quantizer with step size Δ?",
        options: ["Δ / √12", "Δ / 2", "Δ / √2", "Δ"],
        correctIndex: 0,
        explanation: "Integrating e²/Δ from −Δ/2 to +Δ/2 gives variance Δ²/12 ⇒ RMS = Δ/√12.",
        wrongReason: "Δ/2 is the peak error, not RMS.",
        chapterRef: "Ch.10 Sec.10.1",
      },
      {
        id: "q-18-10-5",
        type: "application",
        prompt: "If an 8-bit ADC receives a −12 dBFS sinusoidal signal (1/4 of full-scale amplitude), what is its actual SQNR?",
        options: ["37.92 dB", "49.92 dB", "61.92 dB", "25.92 dB"],
        correctIndex: 0,
        explanation: "Actual SQNR = (6.02×8 + 1.76) − 12.04 = 49.92 − 12.0 = 37.92 dB.",
        wrongReason: "6.02N + 1.76 assumes full-scale input.",
        chapterRef: "Ch.10 Sec.10.1",
      },
    ],
    furtherExploration: "Open LAB-18: Digital Signal Processing to design FIR/IIR filters, inspect FFT spectra, and test SQNR.",
  },
];
