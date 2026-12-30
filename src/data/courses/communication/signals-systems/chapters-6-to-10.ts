import { ChapterContent } from "@/types/learning";

export const SIGNALS_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-fourier-series",
    number: 6,
    title: "Fourier Series",
    readingMinutes: 17,
    badgeTitle: "HARMONIC SPECTRUM ANALYST",
    introduction: {
      overview:
        "Any periodic signal repeating every T_0 seconds—whether a sharp digital clock square wave, PWM train, or distorted AC mains waveform—decomposes cleanly into a discrete sum of harmonically related complex exponentials at integer multiples k f_0.",
      whyItMatters:
        "Passing a digital square clock through finite-bandwidth PCB traces strips high harmonics cleanly predicted by Fourier Series, causing rounded edges and inter-symbol interference.",
      realWorldConnection:
        "Power-quality analyzers compute Total Harmonic Distortion (THD) from Fourier Series harmonic magnitudes to diagnose nonlinear rectifier loads on utility grids.",
      prerequisites: "Chapter 1 periodic average power and Chapter 4 sinusoidal eigenfunctions.",
    },
    prerequisiteBridge:
      "Connects Chapter 1 periodic power waveforms with Chapter 4 LTI eigenfunctions—replacing continuous time shapes with discrete harmonic coefficients c_k and Parseval power spectra.",
    equationIds: ["SIG-FS-001"],
    labPredictionPrompt:
      "Compute what fraction of a symmetric ±5 V square wave's total power sits inside just its first harmonic (k = ±1) vs. all infinitely many higher harmonics.",
    learningObjectives: [
      "Compute Complex Exponential Fourier Series coefficients c_k = (1/T_0) ∫_{T_0} x(t) e^(−j k ω_0 t) dt.",
      "Predict spectral roll-off rate from waveform smoothness (discontinuous jumps decay as 1/k; continuous triangle slopes decay as 1/k²).",
      "Recognize half-wave odd symmetry eliminating all even harmonics (c_2, c_4, ...) in 50% duty square waves.",
      "Apply Parseval's Power Identity P = ∑ |c_k|² to evaluate harmonic bandwidth efficiency.",
    ],
    foundationalConcepts: [
      "Orthogonality of Harmonics: over one period T_0, ∫ e^(j(m−k)ω_0 t) dt = 0 whenever m ≠ k, allowing clean inner-product projection for each harmonic c_k.",
      "Symmetry & Spectrum Sparsity: zero-mean 50% square waves possess half-wave odd symmetry x(t − T_0/2) = −x(t), forcing every even harmonic c_(2m) identically to zero.",
      "Gibbs Phenomenon (~9% overshoot): truncating Fourier Series near a jump discontinuity preserves an unavoidable ~8.9% ringing overshoot regardless of harmonic count.",
    ],
    detailedTheory: [
      {
        heading: "Complex Exponential Synthesis and Analysis",
        body: "Periodic waveform x(t) = x(t + T_0) expands as x(t) = ∑_{k=−∞}^∞ c_k e^(j k ω_0 t) where ω_0 = 2π/T_0. Multiplying by e^(−j m ω_0 t) and averaging over any full period isolates c_m = (1/T_0) ∫_{T_0} x(t) e^(−j m ω_0 t) dt. For real signals, c_(−k) = c_k* (conjugate symmetry), so positive and negative pairs merge cleanly into cosine amplitudes 2|c_k|.",
        assumptions: "Dirichlet conditions satisfied (piecewise finite jumps and finite absolute integral per period).",
      },
      {
        heading: "Parseval's Relation and Smoothness Decay Laws",
        body: "Because harmonics are mutually orthogonal, total average power equals the summed power of every discrete line spectrum component: P = (1/T_0) ∫ |x(t)|² dt = ∑_{k=−∞}^∞ |c_k|². Smoothness dictates spectral bandwidth: step jumps (square waves) have c_k decaying slowly as O(1/k), continuous-value triangle waves decay rapidly as O(1/k²), and smoother waveforms decay even faster.",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 6.1 — Zero-mean 50% square wave time-domain harmonics summing toward ideal step plus discrete |c_k| line spectrum.",
    },
    equations: [
      {
        label: "Fourier Series Analysis & Parseval Power Theorem",
        latex: "c_k = \\frac{1}{T_0}\\int_{T_0} x(t)e^{-j k\\omega_0 t}\\,dt, \\qquad P_{\\text{avg}} = \\sum_{k=-\\infty}^{\\infty} |c_k|^2",
        variables: [
          { symbol: "c_k", meaning: "k-th complex harmonic Fourier coefficient", unit: "V" },
          { symbol: "\\omega_0", meaning: "Fundamental angular frequency 2π/T_0", unit: "rad/s" },
          { symbol: "P_{\\text{avg}}", meaning: "Total normalized periodic average power", unit: "W" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate c_k for odd-symmetric ±A square wave: c_k = (2 A)/(j π k) for odd k, and 0 for even k (and DC c_0 = 0).",
      "Compute fundamental sinusoidal peak amplitude 2|c_1| = 4A / π and fundamental power P_1 = |c_1|² + |c_{−1}|² = 2 (2A/π)² = 8 A² / π².",
      "Divide fundamental power P_1 by total square-wave power P_total = A² to extract fractional power.",
    ],
    workedExample: {
      title: "Harmonic Power Distribution of a ±5 V Symmetric Square Wave",
      given: "A 50% duty-cycle clock switches cleanly between +5.0 V and −5.0 V at f_0 = 1.0 kHz (A = 5.0 V, c_0 = 0).",
      required: "Fundamental sine peak amplitude 2|c_1|, third-harmonic peak 2|c_3|, total power P_total, and percentage of power carried by the fundamental alone.",
      formulaLatex: "|c_k| = \\frac{2 A}{\\pi |k|}\\;(\\text{odd }k), \\qquad P_1 = 2|c_1|^2 = \\frac{8 A^2}{\\pi^2}",
      substitution: "A = 5.0 V → 4A/π = 20/π;  P_total = A² = 25.0 W;  P_1 = 8(25) / π² = 200 / 9.8696",
      calculation: "Fundamental peak = 20/π = 6.366 V;  3rd harmonic peak = 20/(3π) = 2.122 V;  P_1 = 20.264 W → 20.264 / 25.0 = 81.06%",
      finalAnswer: "2|c_1| = 6.37 V,  2|c_3| = 2.12 V,  P_total = 25.0 W,  Fundamental Share = 81.1%",
      interpretation:
        "Even before any higher harmonics arrive, the 1 kHz sine fundamental already carries 81.1% of the square wave's energy—and notice its peak (6.37 V) actually overshoots the 5 V square flat top before higher harmonics cancel the hump!",
    },
    applications: [
      "PWM motor and Buck power converters filter switching harmonics at k f_sw strongly by placing an LC corner well below f_sw.",
      "High-speed serial links quote '5th harmonic rule of thumb' (~2.5× bitrate bandwidth) to keep square edges sharp.",
    ],
    commonMistakes: [
      "Forgetting BOTH k = +1 and k = −1 complex coefficients when summing real fundamental power (yielding 40.5% instead of 81.1%!).",
      "Expecting even harmonics (2f_0, 4f_0) inside a symmetric 50% duty square wave (duty ratio must deviate from 50% to generate even harmonics).",
    ],
    summary: [
      "Periodic waveforms convert into discrete harmonic lines at k f_0 whose roll-off reflects time-domain smoothness.",
      "Parseval's theorem sums |c_k|² across all harmonics to equal total periodic signal power.",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch6-q1",
        type: "numerical",
        prompt: "If a symmetric zero-mean 50% square wave has fundamental peak amplitude 12.0 V, what is its 3rd-harmonic (3 f_0) peak amplitude?",
        options: ["4.0 V", "6.0 V", "1.33 V"],
        correctIndex: 0,
        explanation: "Harmonics of a square wave scale as 1/k, so the 3rd harmonic has amplitude 1/3 of the fundamental = 12.0 / 3 = 4.0 V.",
        wrongReason: "1/k decay applies to discontinuous square jumps (1/k² applies to continuous-edge triangles).",
        chapterRef: "ch-06-fourier-series",
      },
      {
        id: "sig-ch6-q2",
        type: "conceptual",
        prompt: "Which harmonics are strictly ZERO in a periodic 50% duty-cycle zero-mean square wave?",
        options: [
          "DC (k = 0) and all EVEN harmonics (2f_0, 4f_0, 6f_0...)",
          "All odd harmonics",
          "No harmonics are zero",
        ],
        correctIndex: 0,
        explanation: "Half-wave odd symmetry x(t − T_0/2) = −x(t) cancels every even harmonic identically.",
        wrongReason: "Even harmonics appear only when duty cycle deviates from 50% or pulses are asymmetric.",
        chapterRef: "ch-06-fourier-series",
      },
      {
        id: "sig-ch6-q3",
        type: "mcq",
        prompt: "Why do triangle wave Fourier coefficients decay much faster (1/k²) than square wave coefficients (1/k)?",
        options: [
          "Triangle waveforms are continuous in value (only their slope jumps), whereas square waves jump discontinuously in value",
          "Triangle waves have lower fundamental frequency",
          "Triangle waves violate Parseval's theorem",
        ],
        correctIndex: 0,
        explanation: "Every derivative integration smooths a jump discontinuity into 1/k higher decay factor.",
        wrongReason: "Smoother continuous shapes require far less high-frequency harmonic energy.",
        chapterRef: "ch-06-fourier-series",
      },
      {
        id: "sig-ch6-q4",
        type: "conceptual",
        prompt: "What is the Gibbs phenomenon observed when reconstructing a square jump from a truncated Fourier Series?",
        options: [
          "An ~9% overshoot spike persists right next to each jump discontinuity regardless of how many terms are summed",
          "DC offset drifts slowly to infinity",
          "Fundamental frequency shifts upward",
        ],
        correctIndex: 0,
        explanation: "Truncating harmonics leaves ringing spikes whose width shrinks while peak height converges to ~8.95% of step height.",
        wrongReason: "Windowing (e.g. Lanczos/Hamming weights) is required to suppress Gibbs ringing in filter design.",
        chapterRef: "ch-06-fourier-series",
      },
      {
        id: "sig-ch6-q5",
        type: "application",
        prompt: "A real periodic pulse train has complex coefficients c_0 = 2.0, c_1 = 1.5, c_(−1) = 1.5 (all higher terms negligible). Using Parseval's theorem, what is its average power?",
        options: ["8.5 W", "6.25 W", "5.0 W"],
        correctIndex: 0,
        explanation: "P = |c_0|² + |c_1|² + |c_(−1)|² = 4 + 2.25 + 2.25 = 8.5 W.",
        wrongReason: "Square each coefficient individually before summing, rather than squaring the sum.",
        chapterRef: "ch-06-fourier-series",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lathi, B. P. Linear Systems and Signals.",
    ],
    furtherExploration: "Proceed to Chapter 7 to let T_0 → ∞ and extend discrete Fourier Series lines into continuous aperiodic Fourier Transform spectra.",
  },
  {
    id: "ch-07-fourier-transform",
    number: 7,
    title: "Fourier Transform",
    readingMinutes: 17,
    badgeTitle: "FOURIER SPECTRUM ARCHITECT",
    introduction: {
      overview:
        "Allowing period T_0 → ∞ collapses discrete harmonic spacing Δf = 1/T_0 into a continuous frequency density spectrum X(jω) or X(f)—turning differential LTI convolution in time directly into simple algebraic multiplication Y(f) = X(f)·H(f) in frequency.",
      whyItMatters:
        "Every RF channel filter, optical pulse dispersion limit, and spectral mask requirement relies on the fundamental inverse duality between time-domain pulse width and frequency-domain bandwidth.",
      realWorldConnection:
        "Ultra-fast 100 Gbps optical fiber pulses compressed down to picoseconds explode across tens of GHz of spectral bandwidth via rectangular-sinc duality.",
      prerequisites: "Chapter 5 convolution and Chapter 6 Fourier Series limit T_0 → ∞.",
    },
    prerequisiteBridge:
      "Takes Chapter 6's discrete harmonic lines to the continuous aperiodic limit and turns Chapter 5's time convolution integral into algebraic spectral multiplication.",
    equationIds: ["SIG-FT-001"],
    labPredictionPrompt:
      "Calculate the first spectral zero-crossing null frequency of a crisp 0.50 ms rectangular pulse and predict what happens when the pulse narrows to 0.10 ms.",
    learningObjectives: [
      "Compute Continuous-Time Fourier Transforms X(f) = ∫ x(t) e^(−j 2π f t) dt for rectangular, exponential, and impulse pairs.",
      "Apply key transform properties: Time-Scaling compression/expansion, Frequency Shifting (modulation), and Convolution-Multiplication duality.",
      "Derive the Rectangular-Pulse ↔ Sinc-Spectrum pair A·rect(t/τ) ↔ A τ sinc(f τ).",
      "Quantify the Time-Bandwidth Uncertainty principle: shortening pulse duration τ expands first-null mainlobe bandwidth BW = 1/τ.",
    ],
    foundationalConcepts: [
      "Convolution ↔ Multiplication Duality: y(t) = (x * h)(t) transforms identically to Y(f) = X(f) · H(f) (and time-domain window multiplication becomes spectral convolution).",
      "Time-Bandwidth Reciprocity: x(a t) ↔ (1/|a|) X(f/a); squeezing a pulse 5× narrower in time stretches its frequency spectrum 5× wider.",
      "Parseval's Energy Theorem: ∫|x(t)|² dt = ∫|X(f)|² df identifies |X(f)|² directly as Energy Spectral Density (ESD).",
    ],
    detailedTheory: [
      {
        heading: "From Rectangular Pulse to Sinc Spectrum",
        body: "Integrating a centered rectangular pulse of amplitude A spanning [−τ/2, +τ/2] yields X(f) = ∫_{-τ/2}^{τ/2} A e^(−j2πft) dt = A [e^(jπfτ) − e^(−jπfτ)] / (j2πf) = A τ sin(π f τ) / (π f τ) = A τ sinc(f τ). Its peak sits at DC (f = 0) with height A·τ, and the spectrum drops cleanly to zero whenever sin(π f τ) = 0 (nonzero integers), placing its first null bandwidth at f_null = 1 / τ.",
        assumptions: "Standard normalized DSP convention sinc(u) = sin(π u) / (π u) with unit value at u = 0.",
      },
      {
        heading: "Frequency Shifting and Transform Symmetry",
        body: "Multiplying any baseband message m(t) by carrier cos(2π f_c t) splits its spectrum equally onto ±f_c via Euler's identity: m(t) cos(2π f_c t) ↔ ½ [M(f − f_c) + M(f + f_c)]. Similarly, differentiating in time multiplies spectrum by j2πf, emphasizing high frequencies (sharp edges carry wide spectra!).",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 7.1 — Rectangular pulse of duration τ transforming into continuous A·τ sinc(f τ) spectrum with first null at f = 1/τ.",
    },
    equations: [
      {
        label: "Fourier Transform Pair & Rectangular-Sinc Duality",
        latex: "X(f) = \\int_{-\\infty}^{\\infty} x(t) e^{-j2\\pi f t}\\,dt, \\qquad A\\,\\text{rect}\\!\\left(\\frac{t}{\\tau}\\right) \\longleftrightarrow A\\tau\\,\\frac{\\sin(\\pi f \\tau)}{\\pi f \\tau}",
        variables: [
          { symbol: "X(f)", meaning: "Continuous Fourier frequency density spectrum", unit: "V/Hz (V·s)" },
          { symbol: "\\tau", meaning: "Rectangular pulse duration", unit: "s" },
          { symbol: "f_{\\text{null}}", meaning: "First spectral zero-crossing null frequency (1/τ)", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Integrate A e^(−j2πft) across [−τ/2, +τ/2] and apply Euler identity (e^(jθ) − e^(−jθ)) / (2j) = sin θ.",
      "Identify DC peak height X(0) = A·τ using lim_(u→0) sin(u)/u = 1.",
      "Set argument π f τ = π (first positive integer root) to locate first null frequency f_null = 1/τ.",
    ],
    workedExample: {
      title: "Baseband Digital Bit-Pulse Spectrum & Mainlobe Bandwidth",
      given: "A NRZ digital pulse has amplitude A = 2.0 V and duration τ = 0.50 ms (5.0 × 10⁻⁴ s).",
      required: "DC spectral density X(0), first-null mainlobe bandwidth f_null, and new f_null if bitrate increases 5× (τ drops to 0.10 ms).",
      formulaLatex: "X(0) = A\\tau, \\qquad f_{\\text{null}} = \\frac{1}{\\tau}",
      substitution: "X(0) = 2.0 V × 0.50×10⁻³ s;  f_null = 1 / (0.50×10⁻³ s);  Scaled: 1 / (0.10×10⁻³ s)",
      calculation: "X(0) = 1.0 × 10⁻³ V/Hz (1.0 mV·s);  f_null = 2,000 Hz (2.0 kHz);  5× faster pulse: f_null = 10.0 kHz",
      finalAnswer: "X(0) = 1.0 mV/Hz,  f_null = 2.0 kHz (10.0 kHz at τ = 0.10 ms)",
      interpretation:
        "Narrowing bit time 5× leaves zero alternative: required channel bandwidth automatically expands 5× unless pulse shaping (e.g. raised cosine) rounds sharp corners.",
    },
    applications: [
      "RF spectral masks apply root-raised-cosine (RRC) pulse shaping instead of sharp rectangular bits because sinc side-lobes decay slowly as 1/f and leak into neighbor channels.",
      "Optical/acoustic dispersion analyzers invert Y(f)/X(f) directly in the frequency domain instead of attempting difficult time-domain deconvolution.",
    ],
    commonMistakes: [
      "Thinking an ideal frequency-domain brick-wall low-pass filter has finite duration in time (by duality, a brick-wall rect in frequency corresponds to an infinitely non-causal sinc(t) in time!).",
      "Mixing angular ω = 2πf transforms with Hz f transforms without keeping consistent 1/(2π) scaling factors.",
    ],
    summary: [
      "Fourier Transform converts time-domain LTI convolution into frequency multiplication Y(f) = X(f) H(f).",
      "Time compression expands spectral bandwidth proportionally (Δt · Δf ≥ const).",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch7-q1",
        type: "numerical",
        prompt: "A rectangular pulse of duration τ = 250 µs has its first positive Fourier spectral null at what frequency?",
        options: ["4.0 kHz", "2.0 kHz", "250 Hz"],
        correctIndex: 0,
        explanation: "f_null = 1 / τ = 1 / (250 × 10⁻⁶ s) = 4,000 Hz = 4.0 kHz.",
        wrongReason: "First sinc null occurs at 1/τ (not 1/(2τ)).",
        chapterRef: "ch-07-fourier-transform",
      },
      {
        id: "sig-ch7-q2",
        type: "conceptual",
        prompt: "Why is a causal real-time hardware implementation of an IDEAL brick-wall low-pass filter physically impossible?",
        options: [
          "Its inverse Fourier Transform is an infinite-duration sinc(t) extending backward into negative time t < 0 (non-causal)",
          "Capacitors cannot pass frequencies above 1 Hz",
          "Fourier Transform fails for rectangular functions",
        ],
        correctIndex: 0,
        explanation: "Sharp frequency cutoffs create infinitely long oscillatory tails on both sides of t = 0.",
        wrongReason: "Real causal filters approximate flat passbands smoothly (Butterworth, Chebyshev, FIR windowed sinc + delay).",
        chapterRef: "ch-07-fourier-transform",
      },
      {
        id: "sig-ch7-q3",
        type: "mcq",
        prompt: "What happens in the frequency domain if two signals x_1(t) and x_2(t) are MULTIPLIED together in time (e.g. windowing)?",
        options: [
          "Their Fourier transforms X_1(f) and X_2(f) are CONVOLVED together in frequency",
          "Their Fourier transforms are added",
          "Their Fourier transforms vanish",
        ],
        correctIndex: 0,
        explanation: "Time multiplication equals frequency convolution (the exact dual of time convolution = frequency multiplication!).",
        wrongReason: "That spectral convolution is why windowing smears crisp tones into side-lobes.",
        chapterRef: "ch-07-fourier-transform",
      },
      {
        id: "sig-ch7-q4",
        type: "conceptual",
        prompt: "What is the Fourier Transform X(f) of a constant DC voltage x(t) = 5.0 V for all time?",
        options: ["5.0 δ(f)", "5.0 everywhere across all f", "0"],
        correctIndex: 0,
        explanation: "Pure constant DC carries zero oscillating energy at any nonzero frequency f ≠ 0, placing all weight into 5 δ(f) at f = 0.",
        wrongReason: "Notice constant 1 in time is the dual of impulse δ(f) in frequency.",
        chapterRef: "ch-07-fourier-transform",
      },
      {
        id: "sig-ch7-q5",
        type: "application",
        prompt: "If you stretch a recorded audio clip cleanly to play at HALF speed x(t/2) without changing pitch correction, what happens to its frequency spectrum?",
        options: [
          "Spectrum compresses to HALF frequency width (all pitches drop by one octave) and doubles in amplitude",
          "Spectrum widens 2× in frequency",
          "Spectrum stays identical",
        ],
        correctIndex: 0,
        explanation: "Time expansion by 2 compresses frequency by 2: x(t/2) ↔ 2 X(2 f).",
        wrongReason: "Slowing playback drops frequencies downward.",
        chapterRef: "ch-07-fourier-transform",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lathi, B. P. Linear Systems and Signals.",
    ],
    furtherExploration: "Proceed to Chapter 8 to sample continuous spectra onto discrete sequences using the Nyquist-Shannon Sampling Theorem.",
  },
  {
    id: "ch-08-sampling-and-aliasing",
    number: 8,
    title: "Sampling and Aliasing",
    readingMinutes: 16,
    badgeTitle: "NYQUIST SAMPLING SPECIALIST",
    introduction: {
      overview:
        "Bridging continuous analog physics and discrete DSP processors requires periodic impulse sampling at interval T_s = 1/f_s. In frequency, time sampling replicates the baseband spectrum infinitely every f_s—creating irreversible spectral aliasing overlap whenever f_s < 2 f_max.",
      whyItMatters:
        "Once an un-filtered high-frequency tone aliases downward during ADC conversion, zero amount of downstream digital DSP filtering can ever untangle it from genuine baseband frequencies.",
      realWorldConnection:
        "CD audio samples at 44.1 kHz (> 2 × 20 kHz), oscilloscope front-ends mandate analog anti-aliasing low-pass filters ahead of ADCs, and Software-Defined Radios exploit intentional bandpass sub-sampling.",
      prerequisites: "Chapter 7 Fourier convolution/multiplication duality and Dirac spectra.",
    },
    prerequisiteBridge:
      "Applies Chapter 7's time-multiplication/frequency-convolution rule directly to periodic impulse-train sampling, deriving Shannon-Nyquist reconstruction and alias folding.",
    equationIds: ["SIG-SAMP-001"],
    labPredictionPrompt:
      "Predict what frequency appears inside DSP memory if a two-tone waveform (6 kHz + 14 kHz) is digitized at f_s = 20 kHz without an anti-aliasing filter.",
    learningObjectives: [
      "Explain why multiplying x(t) by impulse train ∑ δ(t − n T_s) creates spectral copies shifted by ±k f_s.",
      "State the Nyquist-Shannon Sampling Theorem (f_s > 2 f_max strictly for exact recovery via ideal low-pass sinc interpolation).",
      "Compute exact folded alias frequencies f_alias = |f_in − k · f_s| mapped inside [0, f_s/2].",
      "Size analog anti-aliasing transition bands ahead of oversampled ADCs.",
    ],
    foundationalConcepts: [
      "Spectral Replication: sampling every T_s = 1/f_s copies X(f) at integer centers 0, ±f_s, ±2f_s, ..., scaled by f_s.",
      "Nyquist Frequency (f_Nyq = f_s / 2) vs. Nyquist Rate (2 f_max): f_s must exceed twice the highest signal frequency f_max so adjacent spectral replicas never touch or fold.",
      "Irreversible Aliasing: any tone above f_s/2 folds identically across integer multiples of f_s back down into [0, f_s/2]—appearing disguised as a genuine low-frequency signal.",
    ],
    detailedTheory: [
      {
        heading: "Spectral Copies and Nyquist-Shannon Recovery",
        body: "Ideal impulse sampling forms x_s(t) = x(t) · ∑ δ(t − n T_s). By Chapter 7 duality, multiplying by a periodic impulse train convolves X(f) with frequency impulses spaced by f_s = 1/T_s, producing X_s(f) = f_s ∑_{k=−∞}^∞ X(f − k f_s). When x(t) is bandlimited strictly within |f| ≤ f_max and f_s > 2 f_max, replicas remain cleanly separated! Passing x_s(t) through a low-pass reconstruction filter of gain T_s and cutoff f_s/2 recovers exact continuous x(t) via Whittaker-Shannon sinc interpolation.",
        assumptions: "Ideal Dirac sampling and strictly bandlimited continuous input signal.",
      },
      {
        heading: "Alias Folding and Analog Anti-Aliasing Front-Ends",
        body: "If a rogue high-frequency tone f_in > f_s/2 enters the sampler, the k-th spectral replica at f_in − k f_s lands inside [−f_s/2, +f_s/2], producing apparent positive tone f_alias = min_k |f_in − k f_s| ≤ f_s/2. Notice real signals sampled exactly at 2 f_max (e.g., sin(π n) at zero crossings!) lose phase/amplitude cleanly—requiring strict inequality f_s > 2 f_max plus practical analog filter transition margin (~2.5×–4× f_max).",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 8.1 — Baseband spectrum replicated every f_s showing clean Nyquist guard separation vs. overlapping alias folding.",
    },
    equations: [
      {
        label: "Nyquist Criterion & Apparent Alias Frequency",
        latex: "f_s > 2 f_{\\max}, \\qquad f_{\\text{alias}} = \\min_{k \\in \\mathbb{Z}} |f_{\\text{in}} - k f_s| \\le \\frac{f_s}{2}",
        variables: [
          { symbol: "f_s", meaning: "ADC sampling clock frequency (1/T_s)", unit: "Hz" },
          { symbol: "f_{\\max}", meaning: "Highest true frequency in baseband signal", unit: "Hz" },
          { symbol: "f_{\\text{alias}}", meaning: "Apparent aliased frequency inside [0, f_s/2]", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Identify Nyquist fold ceiling f_s / 2 for given sampling rate f_s = 20 kHz (ceiling = 10 kHz).",
      "Check tone 1 (6 kHz ≤ 10 kHz): lies strictly inside baseband, so apparent frequency = 6 kHz.",
      "Check tone 2 (14 kHz > 10 kHz): subtract nearest integer multiple k = 1 × 20 kHz → |14 − 20| = 6 kHz.",
    ],
    workedExample: {
      title: "Dual-Tone Aliasing Collision in an Unfiltered ADC",
      given: "An ADC samples at f_s = 20.0 kHz without an analog anti-aliasing filter. Input waveform contains two equal tones: f_1 = 6.0 kHz and f_2 = 14.0 kHz.",
      required: "Minimum safe sampling rate for both tones, and actual apparent digital frequencies observed at f_s = 20.0 kHz.",
      formulaLatex: "f_{s,\\min} > 2 f_2, \\qquad f_{\\text{alias},2} = |14.0 - 1 \\times 20.0|",
      substitution: "f_s,min > 2 × 14.0 = 28.0 kHz;  At f_s = 20.0 kHz: f_Nyq = 10.0 kHz;  f_alias,2 = |14.0 − 20.0|",
      calculation: "f_1 = 6.0 kHz (< 10 kHz, valid);  f_alias,2 = 6.0 kHz (collides directly onto f_1!)",
      finalAnswer: "Requires f_s > 28.0 kHz;  At 20 kHz, 14 kHz aliases onto 6.0 kHz",
      interpretation:
        "Inside the sampled sequence, cos(2π·14000·n/20000) = cos(1.4π n) = cos(−0.6π n) = cos(2π·6000·n/20000)—mathematically indistinguishable from the real 6 kHz tone!",
    },
    applications: [
      "Oversampled Sigma-Delta ADCs sample at 64×–256× audio rate so cheap single-pole RC anti-aliasing filters suffice cleanly ahead of sharp digital decimation.",
      "Bandpass sampling purposely uses lower ADC clock rates on narrow high-IF RF signals sitting cleanly inside one Nyquist zone [k f_s/2, (k+1) f_s/2].",
    ],
    commonMistakes: [
      "Trying to remove aliasing AFTER digitization using a digital DSP low-pass filter (useless once high tones have already folded into baseband!).",
      "Forgetting phase inversion or thinking tones near f_s/2 + Δ fold to f_s/2 + Δ instead of reflecting symmetrically back to f_s/2 − Δ.",
    ],
    summary: [
      "Sampling replicates baseband spectra every f_s; f_s > 2 f_max prevents spectral overlap.",
      "Analog anti-aliasing filters MUST block energy above f_s/2 BEFORE the sample-and-hold switch closes.",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch8-q1",
        type: "numerical",
        prompt: "A 17 kHz sine tone is sampled at f_s = 20 kHz. At what apparent baseband frequency does it appear?",
        options: ["3.0 kHz", "17.0 kHz", "7.0 kHz"],
        correctIndex: 0,
        explanation: "f_alias = |17 − 1 × 20| = 3.0 kHz (inside [0, 10 kHz]).",
        wrongReason: "Find nearest integer multiple k·f_s to f_in.",
        chapterRef: "ch-08-sampling-and-aliasing",
      },
      {
        id: "sig-ch8-q2",
        type: "conceptual",
        prompt: "Why MUST an anti-aliasing filter be built with analog hardware BEFORE the ADC rather than inside DSP software afterward?",
        options: [
          "Once sampled, aliased tones become mathematically identical to legitimate baseband samples and cannot be separated afterward",
          "DSP software cannot run low-pass filters",
          "Analog filters cost zero components",
        ],
        correctIndex: 0,
        explanation: "cos(2π(f_s − f_0) n T_s) evaluates identically at every sample n to cos(2π f_0 n T_s).",
        wrongReason: "Sampling discards inter-sample information permanently.",
        chapterRef: "ch-08-sampling-and-aliasing",
      },
      {
        id: "sig-ch8-q3",
        type: "numerical",
        prompt: "A sensor contains useful signals up to 4.0 kHz and heavy switching interference starting at 16.0 kHz. If the ADC samples at f_s = 20.0 kHz, where does the 16.0 kHz interference alias?",
        options: ["Right onto 4.0 kHz (exact edge of useful signal!)", "Onto 10.0 kHz", "Does not alias"],
        correctIndex: 0,
        explanation: "|16.0 − 20.0| = 4.0 kHz—which is why anti-aliasing transition bands must attenuate before (f_s − f_signal_max) = 16 kHz, not just above 10 kHz!",
        wrongReason: "Even though 16 > 10 aliases into [0, 10], any jammer above f_s − f_pass lands straight inside your passband!",
        chapterRef: "ch-08-sampling-and-aliasing",
      },
      {
        id: "sig-ch8-q4",
        type: "mcq",
        prompt: "In time-domain reconstruction, what ideal interpolating kernel reconstructs bandlimited continuous x(t) from samples x[n]?",
        options: ["Shifted sinc(t / T_s − n) pulses", "Rectangular step zero-order hold", "Dirac squares"],
        correctIndex: 0,
        explanation: "An ideal brick-wall reconstruction filter in frequency has a sinc(t/T_s) impulse response in time.",
        wrongReason: "Zero-order hold is only a practical DAC approximation introducing sinc frequency droop.",
        chapterRef: "ch-08-sampling-and-aliasing",
      },
      {
        id: "sig-ch8-q5",
        type: "application",
        prompt: "Why does sampling a 1.000 kHz sine wave at EXACTLY f_s = 2.000 kHz fail guaranteed amplitude recovery in practice?",
        options: [
          "If sample instants land at the sine wave's zero crossings, every sample equals 0.000 V!",
          "2.000 kHz causes infinite current",
          "Nyquist requires f_s < f_max",
        ],
        correctIndex: 0,
        explanation: "Exact boundary f_s = 2 f_max loses phase sensitivity; strict inequality f_s > 2 f_max is mandatory.",
        wrongReason: "Verify sin(π n) = 0 identically for all integers n.",
        chapterRef: "ch-08-sampling-and-aliasing",
      },
    ],
    references: [
      "Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. Signals and Systems.",
      "Lyons, R. G. Understanding Digital Signal Processing.",
    ],
    furtherExploration: "Proceed to Chapter 9 to translate baseband spectra cleanly onto high-frequency wireless channels via AM and FM modulation.",
  },
  {
    id: "ch-09-amplitude-and-frequency-modulati",
    number: 9,
    title: "Amplitude and Frequency Modulation",
    readingMinutes: 17,
    badgeTitle: "RF MODULATION ENGINEER",
    introduction: {
      overview:
        "Low-frequency voice and telemetry signals cannot radiate efficiently from practical antennas or share open air without interfering. Modulation impresses baseband messages onto high-frequency RF carriers via envelope amplitude (AM) or instantaneous phase/frequency (FM).",
      whyItMatters:
        "Understanding AM power efficiency limits, overmodulation envelope distortion, and FM Carson bandwidth trade-offs underpins every broadcast and wireless link design.",
      realWorldConnection:
        "AM aviation bands prioritize ultra-simple envelope detection and narrow 10 kHz channels, while wideband FM broadcast sacrifices 180+ kHz of spectrum via Carson's rule for superior noise immunity.",
      prerequisites: "Chapter 7 Fourier frequency-shifting theorem.",
    },
    prerequisiteBridge:
      "Applies Chapter 7 frequency-shifting m(t) cos(ω_c t) to derive DSB-TC Amplitude Modulation power efficiency and Bessel-derived FM Carson bandwidth.",
    equationIds: ["SIG-MOD-001"],
    labPredictionPrompt:
      "Compare how much useful message sideband power actually leaves an AM transmitter at modulation index μ = 0.80 vs. total RF carrier + sideband power.",
    learningObjectives: [
      "Contrast DSB-TC (transmitted carrier for simple diode envelope recovery) vs. DSB-SC (suppressed carrier for 100% power efficiency).",
      "Compute AM modulation index μ = A_m / A_c, sideband power ratio, and overall transmission efficiency η = μ² / (2 + μ²).",
      "Relate instantaneous frequency f_i(t) = f_c + k_f m(t) and peak deviation Δf = k_f A_m in Frequency Modulation (FM).",
      "Estimate practical 98%-power FM transmission bandwidth using Carson's Rule BW_FM ≈ 2(Δf + f_m).",
    ],
    foundationalConcepts: [
      "AM Envelope Non-Inversion (μ ≤ 1): s_AM(t) = A_c [1 + μ cos(ω_m t)] cos(ω_c t); exceeding μ > 1 reverses carrier phase and corrupts simple diode envelope detectors.",
      "AM Power Waste: even at maximum μ = 1.0, two-thirds (66.7%) of transmitted power sits in the unmodulated carrier wave carrying zero message information, leaving at most 33.3% in sidebands.",
      "Carson's FM Bandwidth Rule: unlike linear AM (BW = 2 f_m), nonlinear FM spreads infinite Bessel sidebands whose dominant 98% energy spans BW ≈ 2(Δf + f_m) = 2(β + 1)f_m.",
    ],
    detailedTheory: [
      {
        heading: "AM Spectrum, Modulation Index, and Power Efficiency",
        body: "Expanding standard AM s(t) = A_c [1 + μ cos(ω_m t)] cos(ω_c t) yields carrier term A_c cos(ω_c t) plus upper and lower sidebands (μ A_c / 2) cos((ω_c ± ω_m)t). Carrier power is P_c = A_c² / 2 while BOTH sidebands together carry P_SB = 2 · (μ A_c / 2)² / 2 = P_c (μ² / 2). Therefore total RF power becomes P_total = P_c (1 + μ²/2), capping useful message fraction η = P_SB / P_total = μ² / (2 + μ²) at 33.3% when μ = 1.",
        assumptions: "Single-tone sinusoidal baseband modulation m(t) = A_m cos(ω_m t) with 100% linear RF power amplifier.",
      },
      {
        heading: "Nonlinear FM Angle Modulation and Carson's Rule",
        body: "Frequency Modulation locks constant carrier amplitude A_c while varying instantaneous frequency linearly: f_i(t) = f_c + k_f m(t), giving phase deviation β = Δf / f_m. For narrowband FM (β ≪ 1), BW ≈ 2 f_m matches AM; for wideband FM (β ≫ 1), sidebands spread roughly across ±Δf. Carson's formula BW_FM ≈ 2(Δf + f_m) bridges both regimes accurately within 2% total power capture, trading extra RF bandwidth for massive FM capture-effect SNR gain.",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 9.1 — AM time envelope + 3-line RF spectrum (f_c ± f_m) compared against constant-envelope FM Bessel spectrum.",
    },
    equations: [
      {
        label: "AM Sideband Efficiency & FM Carson Bandwidth",
        latex: "P_{\\text{total}} = P_c\\left(1 + \\frac{\\mu^2}{2}\\right), \\quad \\eta_{\\text{AM}} = \\frac{\\mu^2}{2 + \\mu^2}, \\qquad \\text{BW}_{\\text{FM}} \\approx 2(\\Delta f + f_m)",
        variables: [
          { symbol: "\\mu", meaning: "AM modulation index (0 ≤ μ ≤ 1 avoids envelope distortion)", unit: "dimensionless" },
          { symbol: "P_c", meaning: "Unmodulated AM carrier power", unit: "W" },
          { symbol: "\\Delta f", meaning: "Peak FM frequency deviation", unit: "Hz" },
          { symbol: "f_m", meaning: "Highest baseband modulating frequency", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Sum AM carrier power P_c and sideband power P_SB = P_c (μ² / 2) to get P_total.",
      "Divide P_SB by P_total cleanly so P_c cancels, giving η = μ² / (2 + μ²).",
      "For FM, evaluate modulation index β = Δf / f_m and compute 98%-power Carson bandwidth 2(Δf + f_m).",
    ],
    workedExample: {
      title: "AM Transmitter Power Efficiency vs. Wideband FM Carson Bandwidth",
      given: "(A) An AM broadcast carrier P_c = 100 W is modulated by a tone at index μ = 0.80.  (B) A commercial FM stereo station uses peak deviation Δf = 75.0 kHz and max audio baseband f_m = 15.0 kHz.",
      required: "(A) Total transmitted AM power and sideband power efficiency η_AM;  (B) FM modulation index β and Carson bandwidth BW_FM.",
      formulaLatex: "P_{\\text{total}} = 100\\left(1 + \\frac{0.80^2}{2}\\right), \\qquad \\text{BW}_{\\text{FM}} = 2(75.0 + 15.0)",
      substitution: "μ²/2 = 0.64/2 = 0.32;  η_AM = 0.64 / (2 + 0.64);  β = 75.0 / 15.0",
      calculation: "P_total = 100(1.32) = 132.0 W;  η_AM = 0.64 / 2.64 = 24.24%;  β = 5.0;  BW_FM = 2(90.0) = 180.0 kHz",
      finalAnswer: "AM: P_total = 132 W (η = 24.2%),  FM: β = 5.0, BW_FM = 180 kHz",
      interpretation:
        "Even at 80% AM depth, 75.8% of RF energy sits wasted in the carrier; meanwhile, wideband FM spends 180 kHz (12× f_m) to gain huge noise immunity while running nonlinear Class-C/E amplifiers cleanly thanks to constant envelope.",
    },
    applications: [
      "SSB-SC (Single Sideband Suppressed Carrier) cuts AM bandwidth in half (f_m) and reaches 100% power efficiency for long-range HF maritime/amateur voice.",
      "Constant-envelope FM allows battery-saving saturated Class-E/switching RF power amplifiers without intermodulation clipping.",
    ],
    commonMistakes: [
      "Setting AM modulation index μ > 1.0 (overmodulation collapses envelope troughs through zero, severely distorting diode receivers).",
      "Assuming FM bandwidth equals merely 2 f_m regardless of peak frequency deviation Δf.",
    ],
    summary: [
      "AM translates baseband linearly to f_c ± f_m (BW = 2 f_m), capping standard carrier-transmitted efficiency at 33.3%.",
      "FM maintains constant carrier amplitude and achieves wideband noise resistance across Carson bandwidth 2(Δf + f_m).",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch9-q1",
        type: "numerical",
        prompt: "At 100% modulation (μ = 1.0), what is the absolute maximum percentage of total AM power contained in BOTH information sidebands combined?",
        options: ["33.3%", "50.0%", "66.7%"],
        correctIndex: 0,
        explanation: "η = 1² / (2 + 1²) = 1/3 = 33.3% (with 66.7% remaining inside the unmodulated carrier).",
        wrongReason: "Remember total power grows to 1.5 P_c when μ = 1, so sidebands hold 0.5 / 1.5 = 33.3%.",
        chapterRef: "ch-09-amplitude-and-frequency-modulati",
      },
      {
        id: "sig-ch9-q2",
        type: "numerical",
        prompt: "An FM radio telemetry link operates with peak frequency deviation Δf = 20 kHz and maximum message frequency f_m = 5 kHz. Estimate Carson's RF bandwidth.",
        options: ["50 kHz", "25 kHz", "10 kHz"],
        correctIndex: 0,
        explanation: "BW_FM ≈ 2(Δf + f_m) = 2(20 + 5) = 50 kHz.",
        wrongReason: "Include the factor of 2 spanning positive + negative deviations around f_c.",
        chapterRef: "ch-09-amplitude-and-frequency-modulati",
      },
      {
        id: "sig-ch9-q3",
        type: "conceptual",
        prompt: "Why does Double-Sideband Transmitted-Carrier AM deliberately waste over 66% of its power transmitting the carrier wave?",
        options: [
          "The strong carrier keeps the RF envelope strictly positive so receivers can demodulate using a single passive diode and RC capacitor",
          "Without a carrier, antennas refuse to radiate",
          "It doubles SNR over FM",
        ],
        correctIndex: 0,
        explanation: "DSB-SC saves carrier power but requires complex coherent local-oscillator phase locking; AM allows dirt-cheap diode envelope detectors.",
        wrongReason: "Compare receiver simplicity vs. transmitter power efficiency.",
        chapterRef: "ch-09-amplitude-and-frequency-modulati",
      },
      {
        id: "sig-ch9-q4",
        type: "mcq",
        prompt: "Why can an FM transmitter use a highly efficient nonlinear saturating Class-C amplifier whereas linear AM cannot?",
        options: [
          "FM encodes all information purely inside zero-crossing phase/frequency while keeping carrier envelope flat",
          "FM signals have zero frequency bandwidth",
          "FM turns DC directly into digital bits",
        ],
        correctIndex: 0,
        explanation: "Nonlinear amplitude compression leaves FM's frequency variations untouched, whereas clipping destroys AM's amplitude envelope.",
        wrongReason: "Constant-envelope modulation tolerates saturating high-efficiency PAs cleanly.",
        chapterRef: "ch-09-amplitude-and-frequency-modulati",
      },
      {
        id: "sig-ch9-q5",
        type: "application",
        prompt: "Given s_AM(t) = 20 [1 + 0.5 cos(2π · 2000 t)] cos(2π · 10⁶ t), what are the three spectral component frequencies present?",
        options: [
          "998 kHz, 1000 kHz, 1002 kHz",
          "2 kHz and 1000 kHz only",
          "1000 kHz and 2000 kHz",
        ],
        correctIndex: 0,
        explanation: "Carrier sits at f_c = 1000 kHz while sidebands sit at f_c ± f_m = 1000 ± 2 kHz.",
        wrongReason: "Notice there is NO baseband 2 kHz energy left in the RF wave.",
        chapterRef: "ch-09-amplitude-and-frequency-modulati",
      },
    ],
    references: [
      "Lathi, B. P., & Ding, Z. Modern Digital and Analog Communication Systems.",
      "Haykin, S., & Moher, M. Communication Systems.",
    ],
    furtherExploration: "Proceed to Chapter 10 to recover corrupted signals buried in Gaussian noise using optimal Matched Filtering.",
  },
  {
    id: "ch-10-noise-filtering-and-signal-recov",
    number: 10,
    title: "Noise, Filtering and Signal Recovery",
    readingMinutes: 16,
    badgeTitle: "SIGNAL RECOVERY ARCHITECT",
    introduction: {
      overview:
        "Extracting weak radar returns, biomedical pulses, or digital bits buried below broadband Additive White Gaussian Noise (AWGN) poses an optimization trade-off: narrowing filter bandwidth slashes noise power yet smears signal shape unless matched optimally to the waveform.",
      whyItMatters:
        "No linear time-invariant filter can ever beat the Matched Filter's peak output Signal-to-Noise Ratio (2 E_s / N_0)—making matched correlation the theoretical ceiling of radar, sonar, and digital symbol detection.",
      realWorldConnection:
        "GPS satellites broadcast −130 dBm signals far below thermal noise floor; GPS receivers extract exact navigation locks using long PRN matched-filter correlators boosting SNR by +43 dB!",
      prerequisites: "Chapter 5 convolution, Chapter 7 Parseval energy, and Chapter 10 of Course 05 thermal noise.",
    },
    prerequisiteBridge:
      "Concludes Course 06 by marrying Chapter 5 impulse convolution with Course 05 Chapter 10 white thermal noise to prove Cauchy-Schwarz Matched-Filter optimality (bridging directly into LAB-11 Digital Comms & LAB-18 DSP).",
    equationIds: ["SIG-MATCH-001"],
    labPredictionPrompt:
      "Determine what determines maximum recoverable output SNR of a matched filter: the pulse's shape/bandwidth, or ONLY its total pulse energy E_s relative to noise density N_0?",
    learningObjectives: [
      "Distinguish flat one-sided Additive White Gaussian Noise PSD (N_0 W/Hz) from finite-variance bandlimited noise (P_n = N_0 · B_eq).",
      "Derive the optimal linear Matched Filter impulse response h_opt(t) = s(T − t) using the Cauchy-Schwarz inequality.",
      "Show that Matched Filtering implements cross-correlation mathematically via convolution with a time-reversed copy.",
      "Calculate theoretical peak SNR_max = 2 E_s / N_0 in both linear units and decibels.",
    ],
    foundationalConcepts: [
      "White Noise Spectral Flatness: ideal white noise has constant one-sided PSD N_0 (two-sided N_0/2 across ±f) so total noise power passing through bandwidth B_eq equals N_0 B_eq.",
      "Matched Filter Optimality: to maximize output signal peak-power vs. noise variance at sampling instant t = T, filter frequency response must mirror complex conjugate H(f) = S*(f) e^(−j2π f T)—matching the waveform shape rather than merely chopping bandwidth!",
      "Time-Reversed Template: in time, H(f) ↔ h(t) = s(T − t) (a time-reversed, delayed causal replica of the target pulse itself).",
    ],
    detailedTheory: [
      {
        heading: "Signal-to-Noise Filtering Trade-Off and Matched Filter Derivation",
        body: "Filtering a pulse s(t) contaminated by white noise (two-sided PSD N_0/2) through LTI filter H(f) produces output signal s_o(T) = ∫ S(f) H(f) e^(j2π f T) df and average output noise power σ_n² = (N_0/2) ∫ |H(f)|² df. Applying the Cauchy-Schwarz inequality |∫ S·H df|² ≤ (∫|S|² df)(∫|H|² df) achieves strict equality iff H(f) = k S*(f) e^(−j2π f T). Substituting reveals that ∫|H|² cancels cleanly, leaving maximum possible peak output SNR_max = 2 E_s / N_0!",
        assumptions: "Known deterministic pulse s(t) of finite energy E_s in stationary Additive White Gaussian Noise (one-sided PSD N_0).",
      },
      {
        heading: "Practical Correlation Receivers and Pulse Compression",
        body: "Remarkably, peak SNR depends ONLY on total pulse energy E_s and noise spectral density N_0—independent of pulse duration or frequency sweep shape! Radar transmitters exploit this by sending long low-peak-power chirped pulses containing large energy E_s, then feeding echoes through a dispersive chirp matched filter to compress all energy cleanly into one razor-sharp narrow timing peak.",
      },
    ],
    diagram: {
      kind: "signals-fft",
      caption: "Figure 10.1 — Time-reversed matched filter template h(t) = s(T − t) compressing noisy input into a clean correlation peak at t = T.",
    },
    equations: [
      {
        label: "Optimal Causal Matched Filter & Peak Output SNR",
        latex: "h_{\\text{opt}}(t) = s(T - t), \\qquad \\text{SNR}_{\\max} = \\frac{s_o^2(T)}{\\sigma_n^2} = \\frac{2 E_s}{N_0}, \\qquad \\text{SNR}_{\\text{dB}} = 10\\log_{10}\\!\\left(\\frac{2 E_s}{N_0}\\right)",
        variables: [
          { symbol: "s(T - t)", meaning: "Causal time-reversed impulse template of signal s(t)", unit: "V" },
          { symbol: "E_s", meaning: "Total pulse energy ∫|s(t)|² dt", unit: "J (V²·s)" },
          { symbol: "N_0", meaning: "One-sided white noise power spectral density", unit: "W/Hz (V²/Hz)" },
        ],
      },
    ],
    derivationSteps: [
      "Compute causal matched filter impulse response h(t) = s(T − t) spanning [0, T] so peak alignment occurs right at t = T.",
      "Apply Cauchy-Schwarz upper bound on |s_o(T)|² / [(N_0/2) ∫|H(f)|² df].",
      "Cancel ∫|H(f)|² df leaving (∫|S(f)|² df)/(N_0/2) = 2 E_s / N_0.",
    ],
    workedExample: {
      title: "Radar Echo Matched-Filter SNR Ceiling",
      given: "A target pulse of energy E_s = 2.0 × 10⁻¹² J arrives buried in one-sided white Gaussian noise PSD N_0 = 4.0 × 10⁻¹⁴ W/Hz.",
      required: "Theoretical maximum matched-filter peak SNR (both linear ratio and dB).",
      formulaLatex: "\\text{SNR}_{\\max} = \\frac{2 E_s}{N_0}, \\qquad \\text{SNR}_{\\text{dB}} = 10\\log_{10}(\\text{SNR}_{\\max})",
      substitution: "SNR_max = (2 × 2.0 × 10⁻¹²) / (4.0 × 10⁻¹⁴)",
      calculation: "SNR_max = 4.0×10⁻¹² / 4.0×10⁻¹⁴ = 100.0 (linear power ratio);  SNR_dB = 10 log10(100) = 20.0 dB",
      finalAnswer: "SNR_max = 100 (20.0 dB)",
      interpretation:
        "Whether the transmitter sends a short 100 ns spike or a long 100 µs spread-spectrum chirp carrying the same 2 pJ energy, an ideal matched filter delivers the identical 20.0 dB output SNR peak at sampling instant t = T.",
    },
    applications: [
      "Integrate-and-dump filters for rectangular NRZ digital bits represent exact matched filtering (convolving rect with rect yields a triangular peak sampled at bit end t = T_b).",
      "CDMA/5G spread-spectrum correlation codes pull valid user data out from −20 dB below raw thermal channel noise.",
    ],
    commonMistakes: [
      "Omitting the factor of 2 in 2 E_s / N_0 when N_0 is specified as ONE-SIDED PSD (two-sided PSD is N_0/2).",
      "Evaluating output SNR with 20 log10 instead of 10 log10 (2 E_s / N_0 is already a POWER ratio, not an amplitude ratio!).",
    ],
    summary: [
      "Time-reversed matched filtering h(t) = s(T − t) achieves the theoretical Cauchy-Schwarz SNR limit 2 E_s / N_0 in white noise.",
      "Output peak SNR depends solely on pulse energy-to-noise-density ratio E_s / N_0 rather than waveform shape.",
    ],
    knowledgeCheck: [
      {
        id: "sig-ch10-q1",
        type: "numerical",
        prompt: "If a rectangular bit pulse of amplitude 2.0 V lasts T_b = 1.0 µs (energy E_s = A² T_b = 4.0×10⁻⁶ J) in one-sided noise N_0 = 8.0×10⁻⁸ W/Hz, what is matched-filter SNR_max?",
        options: ["100 (20.0 dB)", "50 (17.0 dB)", "200 (23.0 dB)"],
        correctIndex: 0,
        explanation: "SNR_max = 2 E_s / N_0 = (2 × 4.0×10⁻⁶) / (8.0×10⁻⁸) = 8×10⁻⁶ / 8×10⁻⁸ = 100 (20.0 dB).",
        wrongReason: "Include the factor of 2 for one-sided N_0.",
        chapterRef: "ch-10-noise-filtering-and-signal-recov",
      },
      {
        id: "sig-ch10-q2",
        type: "conceptual",
        prompt: "What shape should a causal Matched Filter impulse response h(t) take to detect a rising ramp signal s(t) = t on [0, T]?",
        options: [
          "A falling ramp h(t) = T − t on [0, T] (time-reversed and shifted causal template)",
          "An identical rising ramp h(t) = t",
          "A flat rectangular boxcar",
        ],
        correctIndex: 0,
        explanation: "Time-reversing s(τ) and shifting by T gives h(t) = s(T − t) = T − t so template aligns cleanly at t = T during convolution.",
        wrongReason: "Convolution flips h once internally; flipping it a second time in h(t) = s(T − t) matches s without reversal during sliding overlap.",
        chapterRef: "ch-10-noise-filtering-and-signal-recov",
      },
      {
        id: "sig-ch10-q3",
        type: "mcq",
        prompt: "When a matched filter processes a symmetric rectangular pulse (duration T_b) at its input, what waveform shape emerges at the filter's output signal?",
        options: [
          "A symmetrical triangle peaking cleanly at t = T_b and tapering linearly to zero at 0 and 2 T_b",
          "A flat constant line",
          "A narrower sharper rectangle",
        ],
        correctIndex: 0,
        explanation: "Convolving two equal-width rectangles produces a triangle peaking when they overlap 100% at t = T_b.",
        wrongReason: "Sample the ADC strictly at the triangular peak t = T_b!",
        chapterRef: "ch-10-noise-filtering-and-signal-recov",
      },
      {
        id: "sig-ch10-q4",
        type: "conceptual",
        prompt: "How does doubling the transmitter pulse duration (at fixed voltage amplitude) affect maximum matched-filter output SNR in white noise?",
        options: [
          "Doubles pulse energy E_s, boosting peak linear SNR by 2× (+3.0 dB)",
          "Halves peak SNR",
          "Leaves SNR unchanged",
        ],
        correctIndex: 0,
        explanation: "Longer pulses carry proportionally more energy E_s = ∫ s² dt, linearly raising 2 E_s / N_0.",
        wrongReason: "Matched filter narrows its effective passband automatically to match the longer pulse.",
        chapterRef: "ch-10-noise-filtering-and-signal-recov",
      },
      {
        id: "sig-ch10-q5",
        type: "application",
        prompt: "If you pass broadband white noise (N_0 = 10⁻¹⁰ W/Hz) through a brick-wall bandpass filter of width 50 kHz, what is output noise power?",
        options: ["5.0 µW", "2.0 µW", "50.0 mW"],
        correctIndex: 0,
        explanation: "P_noise = N_0 × B = 10⁻¹⁰ W/Hz × 50,000 Hz = 5.0 × 10⁻⁶ W = 5.0 µW.",
        wrongReason: "Multiply one-sided PSD N_0 by positive frequency passband width B.",
        chapterRef: "ch-10-noise-filtering-and-signal-recov",
      },
    ],
    references: [
      "Lathi, B. P., & Ding, Z. Modern Digital and Analog Communication Systems.",
      "Proakis, J. G., & Salehi, M. Fundamentals of Communication Systems.",
    ],
    furtherExploration:
      "Continue to LAB-06 Signals and Systems to explore interactive Fourier synthesis, aliasing thresholds, and AM/FM waveforms in 2D/3D.",
  },
];
