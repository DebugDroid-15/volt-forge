import { ChapterContent } from "@/types/learning";

export const COMM_CHAPTERS_6_TO_10: ChapterContent[] = [
  {
    id: "ch-06-higher-order-qam",
    number: 6,
    title: "Higher-Order QAM",
    readingMinutes: 16,
    badgeTitle: "QAM SPECTRAL ARCHITECT",
    introduction: {
      overview:
        "Phase-only modulation (8-PSK, 16-PSK) squeezes all constellation points onto a single circle—crowding neighbors tightly together as M grows. Quadrature Amplitude Modulation (M-QAM) utilizes BOTH amplitude and phase across a square 2D grid, packing 4 to 12 bits per symbol far more energy-efficiently.",
      whyItMatters:
        "Jumping from QPSK up to 16-QAM, 64-QAM, 256-QAM, and Wi-Fi 7's 4096-QAM enables multi-gigabit wireless throughput inside narrow 20–160 MHz bands—while shrinking Euclidean point spacing and elevating Peak-to-Average Power Ratio (PAPR).",
      realWorldConnection:
        "5G NR and Wi-Fi links dynamically run Adaptive Modulation and Coding (AMC), climbing seamlessly up to 256/1024-QAM right beside access points and falling back down to QPSK near cell edges.",
      prerequisites: "Chapter 5 QPSK I/Q axes and 2D constellation energy.",
    },
    prerequisiteBridge:
      "Expands Chapter 5's 4-point QPSK corners into dense √M × √M square M-QAM lattices—quantifying exact average energy E_s,avg = (2/3)(M − 1)a² and per-step SNR penalties.",
    equationIds: ["COMM-QAM-001"],
    labPredictionPrompt:
      "Compare normalized minimum squared bit-energy spacing (d_min² / E_b) of 16-QAM vs. QPSK to explain why 16-QAM requires roughly +4 dB extra E_b/N_0 (~7 dB higher SNR).",
    learningObjectives: [
      "Contrast M-PSK vs. Square M-QAM packing efficiency on the 2D I/Q plane (showing why 16-QAM beats 16-PSK by ~4.2 dB!).",
      "Construct Gray-coded 16-QAM and 64-QAM grids as separable I and Q 1D-PAM levels ({±1, ±3, ...} · a).",
      "Compute average symbol energy E_s,avg = (2/3)(M − 1) a² and normalized distance d_min² / E_b = 6 log2(M) / (M − 1).",
      "Evaluate linear PA power-backoff requirements imposed by non-constant M-QAM envelope PAPR.",
    ],
    foundationalConcepts: [
      "Separable Square M-QAM: any square M = 2^(2n) QAM grid splits independently into √M-PAM on I (carrying k/2 bits) and √M-PAM on Q (carrying k/2 bits).",
      "Energy Packing Efficiency: E_s,avg = (2/3)(M − 1)a² where d_min = 2a; doubling bits/sym (QPSK → 16-QAM) keeps identical point spacing only by multiplying symbol power 5× (and bit energy 2.5× = +3.98 dB!).",
      "Envelope PAPR Penalty: outer corner points (±3, ±3) radiate 9× more power than inner points (±1, ±1), yielding PAPR = 9/5 = +2.55 dB (even before RRC pulse overshoot).",
    ],
    detailedTheory: [
      {
        heading: "Why M-QAM Beats M-PSK Above M = 4",
        body: "Putting 16 symbols on a single constant-amplitude circle (16-PSK) cramps adjacent points just 22.5° apart (d_min = 2√E_s sin(π/16) = 0.390 √E_s → d_min² = 0.152 E_s). Placing 16 symbols cleanly onto a 4 × 4 square lattice {±1, ±3}a yields average energy E_s = 2 · (1² + 3²)/2 · a² = 10 a², so d_min² = 4 a² = 0.40 E_s—yielding 0.40 / 0.152 = 2.63× (+4.20 dB) HUGE energy superiority over 16-PSK at identical baud rate!",
        assumptions: "Square M = L² (L = 2^m) symmetric QAM lattice with equiprobable symbols.",
      },
      {
        heading: "Adaptive Modulation and Coding (AMC) Scaling",
        body: "Generalizing over L = √M bipolar levels {±1, ±3, ..., ±(L−1)}a uses identity ∑_{i=1}^{L/2} (2i − 1)² = L(L² − 1)/6, yielding average 2D energy E_s,avg = (2/3)(M − 1)a². Since E_b = E_s / log2(M) and d_min² = 4 a², normalized bit efficiency becomes d_min² / E_b = 6 log2(M) / (M − 1). Check M = 4 (QPSK): 6(2)/3 = 4.00; M = 16: 6(4)/15 = 1.60 (−3.98 dB per bit); M = 64: 6(6)/63 = 0.571 (−8.45 dB per bit!). Roughly every +3 dB of extra symbol SNR lets AMC add +1 bit/symbol smoothly!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 6.1 — Gray-coded 16-QAM 4×4 grid {±1, ±3}a vs. crowded 16-PSK unit circle showing 4.2 dB geometric efficiency gain.",
    },
    equations: [
      {
        label: "Square M-QAM Average Symbol Energy & Normalized Bit Distance",
        latex: "E_{s,\\text{avg}} = \\frac{2}{3}(M - 1)a^2, \\qquad d_{\\min} = 2 a, \\qquad \\frac{d_{\\min}^2}{E_b} = \\frac{6\\log_2(M)}{M - 1}",
        variables: [
          { symbol: "M", meaning: "Square constellation size (4, 16, 64, 256, 1024)", unit: "symbols" },
          { symbol: "a", meaning: "Half-distance between adjacent constellation neighbors", unit: "√J" },
          { symbol: "E_{s,\\text{avg}}, E_b", meaning: "Average symbol energy and average per-bit energy", unit: "J" },
        ],
      },
    ],
    derivationSteps: [
      "Sum squared 1D coordinates (±1a)² and (±3a)² evenly: E_I,avg = ½(1 + 9)a² = 5 a².",
      "Double for orthogonal I + Q axes: E_s,avg = 5 a² + 5 a² = 10 a² (confirming (2/3)(16 − 1)a² = 10 a²).",
      "Divide E_s,avg by k = 4 bits/sym (E_b = 2.5 a²) and evaluate d_min² / E_b = 4 / 2.5 = 1.60 vs. QPSK's 4.00.",
    ],
    workedExample: {
      title: "16-QAM Energy Normalization, PAPR & QPSK Noise Penalty",
      given: "Equiprobable square 16-QAM constellation grid I, Q ∈ {−3a, −a, +a, +3a} with half-spacing a = 1.00 m√J.",
      required: "Average symbol energy E_s,avg, average bit energy E_b, constellation Peak-to-Average Power Ratio (PAPR in dB), and E_b/N_0 penalty vs. QPSK (in dB).",
      formulaLatex: "E_{s,\\text{avg}} = \\frac{2}{3}(16 - 1)a^2 = 10 a^2, \\qquad \\text{PAPR} = \\frac{E_{\\max}}{E_{s,\\text{avg}}}",
      substitution: "E_max (outer corners ±3, ±3) = (3² + 3²) a² = 18 a²;  d_min² = 4 a²",
      calculation: "E_s,avg = 10.0 µJ;  E_b = 10.0 / 4 = 2.50 µJ;  PAPR = 18/10 = 1.80 (+2.55 dB);  Penalty = 10 log10(4.0 / 1.60) = 10 log10(2.5) = +3.98 dB",
      finalAnswer: "E_s = 10.0 µJ,  E_b = 2.50 µJ,  PAPR = 1.80 (+2.55 dB),  +3.98 dB penalty vs. QPSK",
      interpretation:
        "Packing 2× more bits per symbol than QPSK sacrifices 4.0 dB of energy efficiency per bit (and ~7.0 dB in total symbol SNR) while adding +2.55 dB constellation envelope peak fluctuation.",
    },
    applications: [
      "Wi-Fi 7 (802.11be) extends up to 4096-QAM (12 bits/sym), demanding >38 dB SNR and ultra-low phase-noise PLLs at close indoor ranges.",
      "Probabilistic Constellation Shaping (PCS) transmits inner low-energy QAM points more frequently than outer high-energy corners to save up to ~1.5 dB toward Shannon capacity!",
    ],
    commonMistakes: [
      "Assuming 16-QAM symbol SNR requirement is only +4 dB above QPSK (remember E_s = 4 E_b for 16-QAM vs. 2 E_b for QPSK, so symbol SNR requirement jumps by +4.0 + 3.0 = +7.0 dB!).",
      "Routing 256-QAM through a heavily saturated nonlinear power amplifier without Digital Pre-Distortion (DPD) or power backoff.",
    ],
    summary: [
      "Square M-QAM exploits 2D amplitude + phase cleanly, far outperforming circular M-PSK above 4 symbols.",
      "Each jump in QAM order boosts spectral efficiency while shrinking neighbor margin (6 log2(M)/(M − 1)) and tightening PA linearity specs.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch6-q1",
        type: "numerical",
        prompt: "Using E_s,avg = (2/3)(M − 1) a² with half-spacing a = 1, what is the average symbol energy of square 64-QAM?",
        options: ["42.0 (giving E_b = 7.0)", "64.0", "10.0"],
        correctIndex: 0,
        explanation: "E_s,avg = (2/3)(64 − 1)(1)² = (2/3)(63) = 42.0; dividing by 6 bits/sym gives E_b = 7.0.",
        wrongReason: "Evaluate (2/3)(M − 1) cleanly.",
        chapterRef: "ch-06-higher-order-qam",
      },
      {
        id: "comm-ch6-q2",
        type: "conceptual",
        prompt: "Why does modern LTE/5G NEVER use 16-PSK or 64-PSK and ALWAYS switches to 16-QAM / 64-QAM instead?",
        options: [
          "16-QAM spreads points across interior 2D amplitude rings instead of crowding all 16 points tightly onto one outer circle, winning >4 dB energy margin",
          "16-PSK violates Fourier transforms",
          "QAM has constant zero PAPR",
        ],
        correctIndex: 0,
        explanation: "2D lattice packing maximizes minimum distance d_min per unit average power.",
        wrongReason: "QAM actually has higher PAPR than PSK, yet its >4 dB (and >9 dB at 64!) geometric gain completely dominates.",
        chapterRef: "ch-06-higher-order-qam",
      },
      {
        id: "comm-ch6-q3",
        type: "numerical",
        prompt: "In 256-QAM (8 bits/symbol) at 20 Mbaud symbol rate, what raw bit rate is transmitted?",
        options: ["160 Mbps", "80 Mbps", "5.12 Gbps"],
        correctIndex: 0,
        explanation: "R_b = 8 bits/sym × 20 Mbaud = 160 Mbps.",
        wrongReason: "log2(256) = 8 bits/symbol.",
        chapterRef: "ch-06-higher-order-qam",
      },
      {
        id: "comm-ch6-q4",
        type: "mcq",
        prompt: "Why must a 64-QAM cellular transmitter operate with ~6–8 dB Output Power Backoff (or Digital Pre-Distortion) below P1dB saturation?",
        options: [
          "Amplitude compression of outer corner symbols warps the QAM square into a blurry rounded blob, exploding Error Vector Magnitude",
          "To eliminate Q channel",
          "To lower carrier frequency",
        ],
        correctIndex: 0,
        explanation: "AM/AM compression and AM/PM phase warp distort outer higher-power QAM symbols.",
        wrongReason: "Non-constant-envelope signals demand linear amplification regions.",
        chapterRef: "ch-06-higher-order-qam",
      },
      {
        id: "comm-ch6-q5",
        type: "application",
        prompt: "Roughly how many extra decibels of channel SNR does upgrading QAM order by +2 bits/symbol (e.g. QPSK → 16-QAM, or 16-QAM → 64-QAM) cost at fixed BER?",
        options: ["~6–7 dB extra symbol SNR", "+1.0 dB", "+20 dB"],
        correctIndex: 0,
        explanation: "Shannon predicts ~+3 dB per +1 bit/s/Hz → ~+6 dB per +2 bits/s/Hz (+6–7 dB in uncoded square QAM).",
        wrongReason: "Check d_min²/E_s ratio: 2.0 (QPSK) → 0.40 (16-QAM, −7.0 dB) → 0.095 (64-QAM, −6.2 dB).",
        chapterRef: "ch-06-higher-order-qam",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Goldsmith, A. Wireless Communications.",
    ],
    furtherExploration: "Proceed to Chapter 7 to diagnose real-world RF impairments—I/Q gain imbalance, phase noise, PA compression, and EVM—directly off Constellation Diagrams.",
  },
  {
    id: "ch-07-constellation-diagrams",
    number: 7,
    title: "Constellation Diagrams",
    readingMinutes: 15,
    badgeTitle: "CONSTELLATION DIAGNOSTIC ENGINEER",
    introduction: {
      overview:
        "A receiver's measured baseband Constellation Diagram acts like an X-ray diagnostic monitor of the entire RF chain: every impairment—thermal AWGN, LO phase noise, I/Q gain/quadrature skew, DC carrier leakage, and PA clipping—leaves a distinct geometric signature summarized quantitatively by Error Vector Magnitude (EVM).",
      whyItMatters:
        "Before touching code or filters, seasoned RF engineers glance straight at a 64-QAM constellation cloud to pinpoint instantly whether a link failure stems from noisy LNAs, leaky mixers, or saturated PAs.",
      realWorldConnection:
        "Wireless standards (3GPP 5G NR / IEEE 802.11ax) certify physical transmitters strictly by maximum allowed EVM% (e.g., ≤ 3.5% for 64-QAM, ≤ 1.8% for 256-QAM).",
      prerequisites: "Chapter 6 QAM constellations and Course 09 RF mixers/amplifiers.",
    },
    prerequisiteBridge:
      "Turns Chapter 6's ideal symbol points into a practical vector-signal-analyzer diagnostic tool quantifying Error Vector Magnitude (EVM), Modulation Error Ratio (MER), and hardware RF impairments.",
    equationIds: ["COMM-EVM-001"],
    labPredictionPrompt:
      "Convert a measured 8.0% RMS Error Vector Magnitude (EVM) into decibels and equivalent effective Modulation Error Ratio (MER / SNR).",
    learningObjectives: [
      "Identify visual constellation signatures for: (1) AWGN circular blobs, (2) LO Phase Noise tangential banana arcs, (3) I/Q Amplitude/Skew diamond warping, (4) Carrier Leakage origin shift, and (5) PA AM/AM + AM/PM corner pin-cushion compression.",
      "Compute RMS Error Vector Magnitude EVM_% = 100 · √(∑|r_n − s_n|² / ∑|s_n|²).",
      "Convert seamlessly among EVM_%, EVM_dB = 20 log10(EVM_frac), and effective MER_dB = −EVM_dB.",
      "Match mandatory EVM ceilings against high-order QAM constellation densities.",
    ],
    foundationalConcepts: [
      "Error Vector Magnitude (EVM): RMS distance between received symbol vectors r_n and closest ideal reference points s_n, normalized by RMS constellation amplitude.",
      "Signature Separation: Radial/Tangential arcs = Phase Noise; Rigid whole-grid translation = LO DC leakage; Rectangle/parallelogram stretch = I/Q mixer mismatch; Outer-corner inward curl = PA saturation.",
      "MER ≈ −20 log10(EVM): for Gaussian-like errors, EVM_dB directly equals negative effective SNR seen by the slicer!",
    ],
    detailedTheory: [
      {
        heading: "Hardware Impairment Geometry on the I/Q Plane",
        body: "Thermal AWGN scatters every symbol isotropically into fuzzy circular clouds of uniform radius. Oscillator Phase Noise twists symbols purely in angle θ—stretching outer high-radius QAM points into curved tangential 'bananas' while barely moving low-radius points! LO leakage injects unmodulated carrier onto zero frequency, shifting the entire constellation rigid off-center away from (0,0). Mixing I and Q with unequal gains turns squares into rectangles; non-90° LO phase skew tilts axes into parallelograms. Finally, saturating a nonlinear PA pulls outer corners inward (AM/AM) and twists them in phase (AM/PM).",
        assumptions: "Synchronized symbol-rate sampling after carrier frequency offset (CFO) tracking.",
      },
      {
        heading: "Quantifying EVM and MER Limits",
        body: "Summing error vector power over N symbols gives EVM_rms = √[ (1/N) ∑ |r_n − s_n|² / P_avg ]. Multiplying by 100 yields EVM_%, while decibel EVM is 20 log10(EVM_rms). Because Modulation Error Ratio MER equals P_avg / P_error = 1 / EVM_rms², an EVM of 10% corresponds to −20 dB EVM = +20 dB MER! Remember 64-QAM needs ~27–30 dB SNR cleanly, locking spec EVM below ~3.2%–3.5%.",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 7.1 — Visual constellation diagnostics comparing isotropic AWGN, tangential phase-noise arcs, I/Q skew, and PA compression.",
    },
    equations: [
      {
        label: "Error Vector Magnitude (EVM) & Modulation Error Ratio (MER)",
        latex: "\\text{EVM}_{\\text{rms}} = \\sqrt{\\frac{\\frac{1}{N}\\sum_{n=1}^N |r_n - s_n|^2}{P_{\\text{avg}}}}, \\qquad \\text{EVM}_{\\text{dB}} = 20\\log_{10}(\\text{EVM}_{\\text{rms}}) = -\\text{MER}_{\\text{dB}}",
        variables: [
          { symbol: "r_n, s_n", meaning: "Measured complex symbol and ideal target constellation point", unit: "V" },
          { symbol: "P_{\\text{avg}}", meaning: "Mean-square constellation reference power", unit: "V²" },
          { symbol: "\\text{MER}_{\\text{dB}}", meaning: "Effective constellation Signal-to-Error power ratio", unit: "dB" },
        ],
      },
    ],
    derivationSteps: [
      "Identify normalized RMS error amplitude EVM_rms = 0.080 (8.0%) on unit-average-power constellation.",
      "Take 20 log10(0.080) to convert RMS ratio into EVM_dB.",
      "Negate EVM_dB (equivalently compute 10 log10(1 / 0.080²)) to extract effective MER_dB.",
    ],
    workedExample: {
      title: "16-QAM Constellation EVM (%) & Effective MER Verification",
      given: "A 16-QAM vector signal analyzer measures an RMS symbol error distance of 0.080 on a power-normalized constellation (P_avg = 1.00).",
      required: "EVM in percent, EVM in dB, effective MER (dB), and suitability against a 16-QAM spec ceiling of ≤ 12.5% EVM.",
      formulaLatex: "\\text{EVM}_{\\text{dB}} = 20\\log_{10}(0.080), \\qquad \\text{MER}_{\\text{dB}} = -\\text{EVM}_{\\text{dB}}",
      substitution: "EVM_% = 0.080 × 100 = 8.0%;  log10(0.080) = −1.0969",
      calculation: "EVM_dB = 20 × (−1.0969) = −21.94 dB;  MER = +21.94 dB (Error power = 0.0064 = 0.64% of signal)",
      finalAnswer: "EVM = 8.0% (−21.9 dB),  MER = 21.9 dB (Passes 12.5% 16-QAM limit cleanly)",
      interpretation:
        "An 8.0% EVM corresponds to ~22 dB effective SNR—passing 16-QAM comfortably yet far too noisy for 64-QAM (which mandates ≤ 3.5% / ≥ 29 dB MER!).",
    },
    applications: [
      "Zero-IF direct-conversion receivers run continuous digital I/Q calibration loops to correct mixer gain/phase imbalances and suppress DC carrier offset down below −50 dBc.",
      "Phase-noise clean fractional-N PLLs are critical at 28 GHz mmWave where 20 log10(N) frequency multiplication amplifies oscillator jitter into sweeping constellation arcs.",
    ],
    commonMistakes: [
      "Using 10 log10(EVM_frac) instead of 20 log10(EVM_frac) (EVM is an amplitude/voltage vector ratio, not power!).",
      "Assuming a high-EVM circular cloud at low power comes from PA clipping when it's actually thermal AWGN (PA clipping turns outer corners inward selectively while inner points stay crisp!).",
    ],
    summary: [
      "Constellation geometry visually isolates AWGN, phase noise, I/Q imbalance, LO leakage, and nonlinear PA compression.",
      "EVM_dB = 20 log10(EVM_rms) = −MER_dB directly translates constellation fuzziness into decibel link margin.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch7-q1",
        type: "numerical",
        prompt: "What Modulation Error Ratio (MER) in decibels corresponds cleanly to an RMS EVM of 1.0% (0.010)?",
        options: ["+40.0 dB", "+20.0 dB", "+30.0 dB"],
        correctIndex: 0,
        explanation: "MER = −20 log10(0.010) = −20 × (−2) = +40.0 dB (required for 1024/4096-QAM!).",
        wrongReason: "Use 20 log10, not 10 log10, since EVM is a voltage-vector magnitude ratio.",
        chapterRef: "ch-07-constellation-diagrams",
      },
      {
        id: "comm-ch7-q2",
        type: "conceptual",
        prompt: "Looking at a 64-QAM constellation, you notice the inner 4 symbols look fairly round while the outer perimeter symbols stretch into curved tangential arcs along circles centered at the origin. What is the culprit?",
        options: [
          "Local-oscillator Phase Noise / residual timing jitter",
          "DC carrier feedthrough",
          "Excessive transmitter attenuation",
        ],
        correctIndex: 0,
        explanation: "Phase jitter θ rotates outer high-radius vectors proportionally farther (arc length = r · θ) tangentially than inner low-radius symbols.",
        wrongReason: "AWGN gives uniform round blobs everywhere; phase noise stretches strictly tangentially proportional to radius.",
        chapterRef: "ch-07-constellation-diagrams",
      },
      {
        id: "comm-ch7-q3",
        type: "mcq",
        prompt: "Which hardware defect skews a square 16-QAM grid into a slanted diamond / parallelogram shape?",
        options: [
          "Quadrature phase error (I and Q LO paths misaligned away from exact 90°)",
          "White thermal resistor noise",
          "Sampling below Nyquist rate",
        ],
        correctIndex: 0,
        explanation: "When the sine/cosine axes aren't orthogonal (90° + φ), the Q axis tilts diagonally relative to I.",
        wrongReason: "Pure I/Q amplitude imbalance stretches into a rectangle; pure LO phase skew tilts into a parallelogram.",
        chapterRef: "ch-07-constellation-diagrams",
      },
      {
        id: "comm-ch7-q4",
        type: "conceptual",
        prompt: "What visual pattern reveals an RF Power Amplifier being driven too hard above its P1dB saturation point on a 16-QAM signal?",
        options: [
          "The four outermost high-amplitude corner points compress inward radially and twist slightly in phase relative to inner points",
          "The entire constellation shifts uniformly right by +0.5 V",
          "Points disappear completely",
        ],
        correctIndex: 0,
        explanation: "AM/AM gain compression squashes peak corner amplitudes while inner low-power symbols remain linear.",
        wrongReason: "Uniform whole-grid shift indicates DC offset / LO leakage instead.",
        chapterRef: "ch-07-constellation-diagrams",
      },
      {
        id: "comm-ch7-q5",
        type: "application",
        prompt: "If IEEE 802.11ax Wi-Fi requires ≤ −35 dB EVM to sustain 1024-QAM cleanly, what is the maximum allowable RMS EVM percentage?",
        options: ["~1.78%", "10.0%", "3.50%"],
        correctIndex: 0,
        explanation: "10^(−35 / 20) = 10^(−1.75) = 0.01778 = 1.78%.",
        wrongReason: "Invert 20 log10(EVM) carefully.",
        chapterRef: "ch-07-constellation-diagrams",
      },
    ],
    references: [
      "Keysight Technologies. Vector Signal Analysis & EVM Measurement Application Note.",
      "Razavi, B. RF Microelectronics.",
    ],
    furtherExploration: "Proceed to Chapter 8 to connect RF link noise floors and receiver Noise Figure cleanly to baseband E_b/N_0 in AWGN channels.",
  },
  {
    id: "ch-08-noise-and-awgn-channels",
    number: 8,
    title: "Noise and AWGN Channels",
    readingMinutes: 16,
    badgeTitle: "AWGN LINK BUDGET ENGINEER",
    introduction: {
      overview:
        "Additive White Gaussian Noise (AWGN) models inescapable thermal agitation noise across wireless receivers via flat spectral density N_0 = k_B T F_sys (−174 dBm/Hz + NF_dB at 290 K). Translating received RF Carrier-to-Noise Ratio (C/N) into normalized Bit Energy-to-Noise Ratio (E_b/N_0) forms the universal currency comparing every modulation scheme fairly.",
      whyItMatters:
        "Two receivers measuring identical 10 dB C/N across different filter bandwidths have totally different bit error rates—only E_b/N_0 = (C/N)·(B / R_b) determines bit error probability directly!",
      realWorldConnection:
        "Spacecraft telemetry engineers and cellular link planners chain Friis path loss (Course 10 Ch. 1), receiver Noise Figure (Course 09 Ch. 10), and C/N-to-E_b/N_0 scaling to size transmit power and dish diameters.",
      prerequisites: "Course 09 Chapter 10 Noise Figure and Course 10 Chapter 1 Friis path loss.",
    },
    prerequisiteBridge:
      "Unifies Course 09 thermal Noise Figure (−174 dBm/Hz + NF) with Course 10 received power P_r to compute Receiver Sensitivity, C/N, and bit-normalized E_b/N_0.",
    equationIds: ["COMM-AWGN-001"],
    labPredictionPrompt:
      "Calculate the thermal noise floor (dBm), Carrier-to-Noise Ratio (dB), and exact E_b/N_0 (dB) of a 250 kbps receiver receiving −95.0 dBm across a 1.0 MHz IF filter with NF = 6.0 dB.",
    learningObjectives: [
      "Derive room-temperature (290 K) thermal noise floor density k_B T_0 = 4.00 × 10⁻²¹ W/Hz = −174.0 dBm/Hz.",
      "Compute total receiver noise power N_dBm = −174.0 + 10 log10(B_Hz) + NF_dB.",
      "Convert Carrier-to-Noise Ratio (C/N) cleanly to normalized Bit-Energy-to-Noise Density E_b/N_0 = (C/N) · (B / R_b).",
      "Relate E_s/N_0 to E_b/N_0 across M-ary constellations via E_s/N_0 = log2(M) · (E_b/N_0).",
    ],
    foundationalConcepts: [
      "−174 dBm/Hz Universal Baseline: at T_0 = 290 K, available noise power density k_B T_0 = 1.3806×10⁻²³ × 290 = 4.004×10⁻²¹ W/Hz = −173.98 dBm/Hz ≈ −174 dBm/Hz.",
      "C/N vs. E_b/N_0 Distinction: C/N = (P_r) / (N_0 B) depends on IF bandwidth B; E_b/N_0 = (P_r / R_b) / N_0 = (C/N) · (B / R_b) removes arbitrary IF filter width cleanly so BER depends solely on E_b/N_0!",
      "Processing Gain B / R_b: spreading bits across wide bandwidth B ≫ R_b raises E_b/N_0 above raw C/N by 10 log10(B/R_b) dB (used by GPS and LoRa!).",
    ],
    detailedTheory: [
      {
        heading: "Thermal Noise Power Budget at 290 K",
        body: "At standard IEEE room temperature T_0 = 290 K, thermal agitation injects available noise k_B T_0 ≈ 4.00 × 10⁻²¹ W/Hz = −174.0 dBm/Hz into any matched 50 Ω antenna port. Across an effective receiver noise bandwidth B (in Hz) with front-end Noise Figure NF_dB, total input-referred noise power is N_dBm = −174.0 + 10 log10(B) + NF_dB. Subtracting N_dBm from Friis received carrier power P_r(dBm) yields pre-detection Carrier-to-Noise Ratio C/N (dB).",
        assumptions: "Matched 50 Ω antenna at T_ant = 290 K inside stationary Gaussian noise.",
      },
      {
        heading: "Converting C/N into E_b/N_0",
        body: "Because Carrier Power C = E_b · R_b (Joules/bit × bits/s = Watts!) and Noise Power N = N_0 · B (W/Hz × Hz = Watts!), dividing C/N yields (E_b R_b) / (N_0 B). Rearranging isolates the fundamental link equation: E_b / N_0 = (C / N) · (B / R_b), or in decibels: (E_b/N_0)_dB = (C/N)_dB + 10 log10(B / R_b)! Notice if bit rate drops 10× at constant P_r (keeping C fixed while collecting each bit 10× longer!), E_b/N_0 automatically gains +10 dB—letting LoRa receive signals −20 dB below the raw RF noise floor!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 8.1 — Receiver link budget ladder from −174 dBm/Hz thermal floor through IF noise power N to bit-normalized E_b/N_0.",
    },
    equations: [
      {
        label: "Receiver Noise Floor & C/N to E_b/N_0 Conversion",
        latex: "N_{\\text{dBm}} = -174.0 + 10\\log_{10}(B) + \\text{NF}_{\\text{dB}}, \\qquad \\frac{E_b}{N_0} = \\frac{C}{N}\\cdot\\frac{B}{R_b} \\iff \\left(\\frac{E_b}{N_0}\\right)_{\\text{dB}} = \\left(\\frac{C}{N}\\right)_{\\text{dB}} + 10\\log_{10}\\!\\left(\\frac{B}{R_b}\\right)",
        variables: [
          { symbol: "N_{\\text{dBm}}", meaning: "Total input-referred receiver thermal noise power", unit: "dBm" },
          { symbol: "B", meaning: "Receiver effective noise bandwidth", unit: "Hz" },
          { symbol: "\\text{NF}_{\\text{dB}}", meaning: "Receiver front-end Noise Figure", unit: "dB" },
          { symbol: "R_b", meaning: "Information/coded bit rate", unit: "bps" },
        ],
      },
    ],
    derivationSteps: [
      "Evaluate noise floor across B = 1.0 MHz (10 log10(10⁶) = 60.0 dB) and NF = 6.0 dB: N = −174 + 60 + 6 = −108.0 dBm.",
      "Subtract noise floor from received signal P_r = −95.0 dBm to find C/N = +13.0 dB.",
      "Add processing bandwidth ratio 10 log10(1.0 MHz / 250 kbps) = 10 log10(4) = +6.02 dB to obtain E_b/N_0.",
    ],
    workedExample: {
      title: "AWGN Receiver Sensitivity, C/N & E_b/N_0 Calculation",
      given: "A 250 kbps digital radio receives P_r = −95.0 dBm across an IF noise bandwidth B = 1.00 MHz with front-end Noise Figure NF = 6.00 dB (T_0 = 290 K).",
      required: "Total receiver noise power N (dBm), Carrier-to-Noise Ratio C/N (dB), and normalized bit energy ratio E_b/N_0 (dB).",
      formulaLatex: "N = -174.0 + 60.0 + 6.00, \\qquad (E_b/N_0)_{\\text{dB}} = (C/N)_{\\text{dB}} + 10\\log_{10}\\!\\left(\\frac{1000}{250}\\right)",
      substitution: "N = −108.0 dBm;  C/N = −95.0 − (−108.0) = +13.0 dB;  10 log10(4.0) = +6.02 dB",
      calculation: "E_b/N_0 = 13.00 + 6.02 = +19.02 dB",
      finalAnswer: "Noise Floor = −108.0 dBm,  C/N = 13.0 dB,  E_b/N_0 = 19.0 dB",
      interpretation:
        "Running at 250 kbps inside a 1 MHz filter integrates 4× longer per bit than the filter's noise rate—lifting effective E_b/N_0 cleanly to 19 dB!",
    },
    applications: [
      "LoRa CSS (Chirp Spread Spectrum) spreads 300 bps data across 125 kHz (B/R_b ≈ 417 = +26 dB processing gain), decoding cleanly even at C/N = −20 dB below raw noise!",
      "Every receiver sensitivity spec (S_min = −174 + 10logB + NF + SNR_req) drops straight out of this equation.",
    ],
    commonMistakes: [
      "Using 20 log10 instead of 10 log10 when scaling bandwidth B or B/R_b (both B and C/N are POWER ratios!).",
      "Forgetting that raising bit rate R_b 2× at fixed transmit watts P_t and fixed channel drops E_b/N_0 directly by −3.01 dB because each bit gets half as much time!",
    ],
    summary: [
      "Room-temperature thermal noise starts at −174 dBm/Hz and scales with bandwidth 10 log10(B) and Noise Figure.",
      "E_b/N_0 = (C/N)(B/R_b) normalizes link margin to energy per bit so modulation schemes can be compared apples-to-apples.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch8-q1",
        type: "numerical",
        prompt: "What is the total room-temperature input thermal noise power across a 10 MHz receiver bandwidth with Noise Figure NF = 4.0 dB?",
        options: ["−100.0 dBm", "−104.0 dBm", "−170.0 dBm"],
        correctIndex: 0,
        explanation: "N = −174.0 + 10 log10(10⁷) + 4.0 = −174.0 + 70.0 + 4.0 = −100.0 dBm.",
        wrongReason: "Sum −174, +70 dBHz (for 10 MHz), and +4 dB NF.",
        chapterRef: "ch-08-noise-and-awgn-channels",
      },
      {
        id: "comm-ch8-q2",
        type: "conceptual",
        prompt: "If a fixed-power spacecraft keeps P_r and N_0 constant while cutting its telemetry data rate in HALF (from 20 kbps down to 10 kbps), how does E_b/N_0 change?",
        options: [
          "Increases by +3.01 dB because each bit integrates twice as much signal energy",
          "Drops by 3.01 dB",
          "Stays identical",
        ],
        correctIndex: 0,
        explanation: "E_b = P_r / R_b; halving bit rate doubles Joules per bit cleanly.",
        wrongReason: "Slowing transmission rate is the classic fallback used to close weak links!",
        chapterRef: "ch-08-noise-and-awgn-channels",
      },
      {
        id: "comm-ch8-q3",
        type: "numerical",
        prompt: "A GPS satellite signal arrives at C/N = −16.0 dB inside a 2.046 MHz receiver front end while carrying 50 bps navigation bits. What is available E_b/N_0 (given 2.046 MHz / 50 bps = 40,920 ≈ +46.1 dB)?",
        options: ["+30.1 dB", "−62.1 dB", "−16.0 dB"],
        correctIndex: 0,
        explanation: "E_b/N_0 = C/N + Processing Gain = −16.0 + 46.1 = +30.1 dB (crystal-clear lock despite sitting 16 dB buried under noise!).",
        wrongReason: "Add processing gain 10 log10(B/R_b) directly onto C/N_dB.",
        chapterRef: "ch-08-noise-and-awgn-channels",
      },
      {
        id: "comm-ch8-q4",
        type: "mcq",
        prompt: "In 16-QAM (4 bits/sym), if E_b/N_0 = 10 dB, what is SYMBOL energy-to-noise ratio E_s/N_0?",
        options: ["16.0 dB (E_s = 4 E_b → +6.02 dB)", "10.0 dB", "4.0 dB"],
        correctIndex: 0,
        explanation: "E_s/N_0 = log2(M) · (E_b/N_0) → 10 dB + 10 log10(4) = 16.02 dB.",
        wrongReason: "Always convert between E_b/N_0 and E_s/N_0 using 10 log10(log2 M).",
        chapterRef: "ch-08-noise-and-awgn-channels",
      },
      {
        id: "comm-ch8-q5",
        type: "application",
        prompt: "What is the minimum Receiver Sensitivity S_min (in dBm) of a 200 kHz BLE chip (10logB = 53 dB) having NF = 7 dB and requiring SNR_req = 12 dB?",
        options: ["−102.0 dBm", "−114.0 dBm", "−126.0 dBm"],
        correctIndex: 0,
        explanation: "S_min = −174 + 53 + 7 + 12 = −114 + 12 = −102.0 dBm.",
        wrongReason: "Add Thermal Density (−174) + Bandwidth (53) + NF (7) + Required SNR (12).",
        chapterRef: "ch-08-noise-and-awgn-channels",
      },
    ],
    references: [
      "Sklar, B. Digital Communications: Fundamentals and Applications.",
      "Proakis, J. G., & Salehi, M. Digital Communications.",
    ],
    furtherExploration: "Proceed to Chapter 9 to translate E_b/N_0 directly into exact Bit Error Rate (BER) waterfall curves across ASK, FSK, PSK, and QAM.",
  },
  {
    id: "ch-09-probability-of-error-and-ber",
    number: 9,
    title: "Probability of Error and BER",
    readingMinutes: 17,
    badgeTitle: "BER WATERFALL ANALYST",
    introduction: {
      overview:
        "Even in clean line-of-sight links, Gaussian noise tails reach infinity with small nonzero probability—causing occasional random symbol crossings whose rate falls steeply in a 'waterfall curve' dictated by the Gaussian Q-function Q(d_min / √(2 N_0)).",
      whyItMatters:
        "Predicting exact Bit Error Rate (BER = 10⁻⁵ or 10⁻⁹) from E_b/N_0 lets engineers size link margins precisely without running slow billion-bit Monte Carlo sweeps during early link design.",
      realWorldConnection:
        "Fiber Ethernet mandates BER < 10⁻¹², cellular voice targets ~10⁻³, and deep-space NASA links check uncoded vs. FEC BER waterfalls rigorously using Q-function / erfc identities.",
      prerequisites: "Chapter 8 E_b/N_0 and Chapters 3–6 Euclidean constellation distances d_min.",
    },
    prerequisiteBridge:
      "Connects Chapters 3–6 constellation distances d_min with Chapter 8 Gaussian noise N_0 via the universal Q-function and complementary error function erfc BER laws.",
    equationIds: ["COMM-BER-001"],
    labPredictionPrompt:
      "Calculate the minimum required E_b/N_0 (in dB) to achieve BER = 10⁻⁵ on uncoded BPSK/QPSK, and compare against uncoded 16-QAM.",
    learningObjectives: [
      "Define the Gaussian tail probability Q(x) = (1/√(2π)) ∫_x^∞ exp(−u²/2) du and relate Q(x) = ½ erfc(x / √2).",
      "Evaluate exact BER formulas for coherent BPSK/QPSK: P_b = Q(√(2 E_b/N_0)), coherent BFSK: Q(√(E_b/N_0)), and non-coherent BFSK: ½ exp(−E_b/(2 N_0)).",
      "Use the Union Bound / Nearest-Neighbor formula for Gray-coded square M-QAM: P_b ≈ [4(1 − 1/√M) / log2(M)] · Q(√(3 log2(M) E_b / [(M − 1) N_0])).",
      "Compare steep 'waterfall' BER behavior (exponential sensitivity around ~10 dB E_b/N_0) across modulations.",
    ],
    foundationalConcepts: [
      "Universal Pairwise Error Formula: for ANY two equiprobable signals separated by d_min in AWGN of variance σ² = N_0/2 along their connecting axis, flip error probability equals Q(d_min / √(2 N_0))!",
      "Q vs. erfc Relationship: Q(x) = ½ erfc(x / √2); plugging BPSK d_min = 2√E_b yields Q(√(2 E_b/N_0)) = ½ erfc(√(E_b/N_0)).",
      "Exponential Cliff: around E_b/N_0 ≈ 9–10 dB on BPSK, just +1 dB extra transmit power improves BER roughly 10× (e.g., from 10⁻⁵ down to ~10⁻⁶)!",
    ],
    detailedTheory: [
      {
        heading: "Deriving Exact BER from Constellation Spacing",
        body: "Projecting 2D AWGN onto the 1D vector bridging two adjacent constellation points separated by distance d_min leaves a 1D zero-mean Gaussian random variable of variance σ² = N_0/2. An error occurs whenever noise exceeds half the separation (> d_min / 2), giving exact pairwise probability P_2 = Q((d_min/2) / √(N_0/2)) = Q(d_min / √(2 N_0)). Plugging d_min = 2√E_b gives BPSK/QPSK P_b = Q(√(2 E_b/N_0)); plugging d_min = √(2 E_b) gives coherent OOK & BFSK P_b = Q(√(E_b/N_0)) (literally 3 dB shifted!).",
        assumptions: "Gray-coded bit labeling with zero ISI and perfect carrier/timing sync in stationary AWGN.",
      },
      {
        heading: "M-QAM Union Bound and Non-Coherent Exponential BER",
        body: "In square M-QAM (Section 6: d_min² = 6 E_b log2(M)/(M−1)), interior points have 4 nearest neighbors, edge points have 3, and corners have 2—averaging N_n = 4(1 − 1/√M) neighbors per symbol. Dividing SER by k = log2(M) (valid under Gray coding at moderate/high SNR) gives P_b ≈ [4(1 − 1/√M)/log2(M)] Q(√(3 log2(M) E_b / [(M − 1) N_0])). Notice that at 16-QAM, d_min²/E_b drops 2.5× (+3.98 dB penalty vs. BPSK) and nearest-neighbor factor 3/4 shifts slightly, requiring ~13.4 dB for BER = 10⁻⁵!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 9.1 — Waterfall BER curves (log10 BER vs. E_b/N_0 dB) comparing BPSK/QPSK, coherent BFSK, 16-QAM, and 64-QAM.",
    },
    equations: [
      {
        label: "Gaussian Q-Function, BPSK/QPSK BER & Square M-QAM BER",
        latex: "Q(x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x}{\\sqrt{2}}\\right), \\qquad P_{b,\\text{BPSK/QPSK}} = Q\\!\\left(\\sqrt{\\frac{2 E_b}{N_0}}\\right), \\qquad P_{b,\\text{QAM}} \\approx \\frac{4(1 - 1/\\sqrt{M})}{\\log_2 M}\\,Q\\!\\left(\\sqrt{\\frac{3\\log_2 M}{M-1}\\frac{E_b}{N_0}}\\right)",
        variables: [
          { symbol: "Q(x)", meaning: "Standard normal zero-mean unit-variance upper tail probability", unit: "probability" },
          { symbol: "P_b", meaning: "Bit Error Probability (BER)", unit: "dimensionless" },
          { symbol: "E_b / N_0", meaning: "Linear bit-energy to noise-density ratio", unit: "ratio" },
        ],
      },
    ],
    derivationSteps: [
      "Look up Gaussian tail threshold x where Q(x) = 1.0 × 10⁻⁵ (x = 4.265).",
      "Equate √(2 E_b / N_0) = 4.265 for uncoded BPSK/QPSK → E_b/N_0 = 4.265² / 2 = 9.095.",
      "Convert 9.095 into decibels via 10 log10(9.095) = 9.59 dB, and evaluate 16-QAM equivalent threshold (~13.4 dB).",
    ],
    workedExample: {
      title: "Required E_b/N_0 Threshold for 10⁻⁵ BER (BPSK/QPSK vs. 16-QAM)",
      given: "Target uncoded Bit Error Rate P_b = 1.0 × 10⁻⁵ in AWGN. Reference Gaussian tail values: Q(4.265) = 1.00 × 10⁻⁵, Q(4.20) = 1.33 × 10⁻⁵ (note 16-QAM prefactor 4(1 − 1/4)/4 = 0.75 → requires Q(x) = 10⁻⁵ / 0.75 = 1.333 × 10⁻⁵ at x = 4.20).",
      required: "Exact uncoded E_b/N_0 (in linear and dB) required for BPSK/QPSK vs. 16-QAM.",
      formulaLatex: "\\left.\\frac{E_b}{N_0}\\right|_{\\text{BPSK}} = \\frac{4.265^2}{2}, \\qquad \\left.\\frac{E_b}{N_0}\\right|_{\\text{16QAM}} = \\frac{15}{12}(4.20)^2",
      substitution: "BPSK: 18.190 / 2 = 9.095;  16-QAM: (5/4) × 17.64 = 22.05",
      calculation: "BPSK/QPSK: 10 log10(9.095) = 9.59 dB;  16-QAM: 10 log10(22.05) = 13.43 dB (and BFSK = 9.59 + 3.01 = 12.60 dB)",
      finalAnswer: "BPSK/QPSK: 9.59 dB,  16-QAM: 13.43 dB (+3.84 dB extra per bit)",
      interpretation:
        "Switching from QPSK to 16-QAM doubles bit throughput cleanly if the link enjoys +3.84 dB extra E_b/N_0 (+6.85 dB extra total symbol SNR).",
    },
    applications: [
      "Non-coherent BFSK requires no carrier phase loop and achieves simple exact exponential BER P_b = ½ exp(−E_b / (2 N_0)) (roughly ~0.8–1.0 dB worse than coherent BFSK at 10⁻⁵).",
      "In Rayleigh multipath wireless fading (non-LOS urban cells), BER falls painfully slowly as 1/(SNR) rather than exponentially exp(−SNR)—motivating MIMO spatial diversity and interleaving!",
    ],
    commonMistakes: [
      "Plugging E_b/N_0 in DECIBELS directly into √(2 E_b/N_0) inside Q(·) instead of converting dB back to linear ratio!",
      "Forgetting the factor of √2 difference between Q(x) and erfc(x/√2) (P_b,BPSK = Q(√(2 E_b/N_0)) = 0.5 erfc(√(E_b/N_0))!).",
    ],
    summary: [
      "AWGN bit error rates scale directly through Q(d_min / √(2 N_0)), collapsing rapidly around ~10 dB E_b/N_0.",
      "Every modulation sits along a clear waterfall offset fixed by its normalized constellation distance d_min² / E_b.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch9-q1",
        type: "numerical",
        prompt: "Using non-coherent BFSK BER P_b = ½ exp(−E_b / (2 N_0)), what is BER when linear E_b/N_0 = 20 (13.0 dB)?",
        options: ["~2.27 × 10⁻⁵", "~1.0 × 10⁻²", "~1.0 × 10⁻⁹"],
        correctIndex: 0,
        explanation: "P_b = 0.5 exp(−20 / 2) = 0.5 exp(−10) = 0.5 × 4.54 × 10⁻⁵ = 2.27 × 10⁻⁵.",
        wrongReason: "Remember to divide E_b/N_0 by 2 inside the exponential for non-coherent BFSK.",
        chapterRef: "ch-09-probability-of-error-and-ber",
      },
      {
        id: "comm-ch9-q2",
        type: "conceptual",
        prompt: "If you measure QPSK BER = 10⁻⁵ at E_b/N_0 = 9.6 dB, roughly how much additional E_b/N_0 is needed to maintain 10⁻⁵ BER on coherent OOK or coherent BFSK?",
        options: ["+3.0 dB (~12.6 dB)", "+10.0 dB", "0 dB"],
        correctIndex: 0,
        explanation: "Both coherent OOK and coherent orthogonal BFSK have half the squared distance per bit (2 E_b vs. 4 E_b), costing exactly +3.01 dB.",
        wrongReason: "Halving d_min² doubles required linear E_b/N_0 (+3.01 dB).",
        chapterRef: "ch-09-probability-of-error-and-ber",
      },
      {
        id: "comm-ch9-q3",
        type: "mcq",
        prompt: "Which expression equals the exact BPSK BER in terms of complementary error function `erfc`?",
        options: [
          "0.5 erfc(√(E_b / N_0))",
          "0.5 erfc(√(2 E_b / N_0))",
          "erfc(E_b / N_0)",
        ],
        correctIndex: 0,
        explanation: "Substituting x = √(2 E_b/N_0) into Q(x) = 0.5 erfc(x/√2) cancels the √2 neatly, giving 0.5 erfc(√(E_b/N_0)).",
        wrongReason: "Notice √2 sits inside Q(√(2 E_b/N_0)) yet disappears inside erfc(√(E_b/N_0))!",
        chapterRef: "ch-09-probability-of-error-and-ber",
      },
      {
        id: "comm-ch9-q4",
        type: "conceptual",
        prompt: "Why does BER in a flat Rayleigh multipath fading wireless channel improve ONLY linearly (~1/SNR) instead of dropping exponentially like AWGN?",
        options: [
          "Deep destructive multipath cancellations occasionally drop instantaneous received signal far below average regardless of moderate average SNR",
          "AWGN variance increases 100×",
          "Q-function diverges in fading",
        ],
        correctIndex: 0,
        explanation: "Occasional deep channel fades dominate average error probability unless mitigated by MIMO/frequency diversity and coding interleaving.",
        wrongReason: "Multipath dips defeat exponential AWGN tails unless diversity branches keep one path strong.",
        chapterRef: "ch-09-probability-of-error-and-ber",
      },
      {
        id: "comm-ch9-q5",
        type: "application",
        prompt: "In the Union Bound for 16-QAM BER, why is the Symbol Error Rate divided by log2(16) = 4?",
        options: [
          "Because Gray-coded nearest-neighbor symbol errors flip only 1 of the 4 bits inside the symbol",
          "Because 3 out of 4 bits are ignored",
          "To convert dB to linear",
        ],
        correctIndex: 0,
        explanation: "At moderate-to-high SNR, nearly all errors jump to adjacent neighbors differing by just 1 bit out of 4 (P_b ≈ P_s / k).",
        wrongReason: "Gray coding minimizes BER/SER ratio cleanly to 1/k.",
        chapterRef: "ch-09-probability-of-error-and-ber",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Sklar, B. Digital Communications: Fundamentals and Applications.",
    ],
    furtherExploration: "Proceed to Chapter 10 to close the transceiver design with Carrier/Timing Synchronization, Channel Coding Gain, and complete Link Margins.",
  },
  {
    id: "ch-10-digital-receiver-architecture-an",
    number: 10,
    title: "Digital Receiver Architecture and Performance",
    readingMinutes: 16,
    badgeTitle: "SYSTEMS & CODING ARCHITECT",
    introduction: {
      overview:
        "Textbook AWGN curves assume a receiver magically knows exact incoming carrier frequency, carrier phase, symbol timing ticks, and channel impulse distortion—and omit Forward Error Correction (FEC) codes that routinely save 4–8 dB of transmit power.",
      whyItMatters:
        "Completing a practical digital receiver requires chaining RF downconversion (Superheterodyne vs. Zero-IF I/Q), Carrier & Timing PLL synchronization, Adaptive Channel Equalization, and LDPC/Polar Soft-Decision Decoding.",
      realWorldConnection:
        "Modern 5G NR, Wi-Fi 7, and Starlink modems operate reliably within ~1–2 dB of the ultimate Shannon Limit using soft-decision LDPC/Polar iterative decoders paired with OFDM multi-carrier equalization.",
      prerequisites: "Chapter 2 RRC timing, Chapter 7 EVM, and Chapter 9 uncoded BER.",
    },
    prerequisiteBridge:
      "Completes Course 11 by integrating Chapters 1–9 modulation/BER into physical Superheterodyne/Direct-Conversion receivers, Costas/Gardner sync loops, and net FEC Link Margin analysis.",
    equationIds: ["COMM-FEC-001"],
    labPredictionPrompt:
      "Check whether adding a Rate-3/4 LDPC Forward Error Correction code (net Coding Gain = +4.5 dB) closes an uncoded QPSK link currently failing at E_b/N_0 = 8.0 dB vs. 9.6 dB uncoded threshold.",
    learningObjectives: [
      "Contrast Superheterodyne dual-conversion vs. Direct-Conversion (Zero-IF I/Q) vs. Direct-RF-Sampling SDR receiver architectures.",
      "Explain Carrier Phase/Frequency Synchronization (Costas Loop / Preamble Pilot) and Symbol Timing Recovery (Gardner / Early-Late Gate).",
      "Describe how Channel Equalizers (Zero-Forcing / MMSE / OFDM cyclic prefixes) undo multipath channel ISI cleanly.",
      "Quantify net Forward Error Correction Coding Gain (ΔE_b/N_0 at fixed BER) and compute complete digital Link Fade Margin.",
    ],
    foundationalConcepts: [
      "Superheterodyne vs. Zero-IF Image Problem: Superheterodyne shifts RF to an intermediate frequency IF so bulky SAW filters crush the mirror image (f_LO ± f_IF); Zero-IF mixes straight to 0 Hz DC so the mirror image IS the signal itself—requiring careful I/Q balance!",
      "Soft-Decision FEC Coding Gain: rather than slicing demodulator bits early to hard {0,1} (throwing away confidence info!), feeding soft Log-Likelihood Ratios (LLRs) into LDPC/Turbo/Polar decoders unlocks an extra ~2 dB coding gain (total ~4–8 dB!).",
      "OFDM Multipath Immunity: splitting wideband symbols into narrow parallel FFT subcarriers preceded by a Cyclic Prefix turns severe time-domain channel convolution cleanly into trivial 1-tap complex division per subcarrier!",
    ],
    detailedTheory: [
      {
        heading: "Receiver RF Architectures and Synchronization Loops",
        body: "Before an ADC/DSP can slice constellations, three synchronizations lock sequentially: (1) Frame & Coarse Frequency Acquisition correlates known preamble sync words (Zadoff-Chu / Barker); (2) Symbol Timing Recovery (such as non-data-aided Gardner Timing Error Detector sampling 2×/symbol) nudges interpolator clocks cleanly onto the peak open center of the RRC eye diagram; (3) Carrier Recovery (Costas Loop or pilot phase tracking) kills residual Hz/phase spin so constellation clouds lock rigidly upright.",
        assumptions: "Quasi-static multipath coherence over packet preamble or OFDM symbol period.",
      },
      {
        heading: "Forward Error Correction Coding Gain and Final Link Margin",
        body: "Remember uncoded BPSK/QPSK demands E_b/N_0 = 9.59 dB for BER = 10⁻⁵—meaning a link arriving at E_b/N_0 = 8.0 dB breaks with ~2×10⁻⁴ uncoded errors! Wrapping data inside a Rate-3/4 LDPC code sends 4 coded channel bits for every 3 info bits (note: E_b/N_0 ALREADY measures energy per INFORMATION bit E_b = (4/3) E_c!), while iterative soft-decision parity checks deliver e.g. G_code = +4.50 dB net coding gain at 10⁻⁵ BER—dropping required E_b/N_0 from 9.59 dB down to 5.09 dB and turning an unusable link into a rock-solid +2.91 dB margin!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 10.1 — Complete digital SDR I/Q receiver chain (LNA → I/Q Mixer → RRC → Sync/Equalizer → Soft LDPC Decoder) plus Coding Gain waterfall.",
    },
    equations: [
      {
        label: "Coded Link Margin & Soft-Decision Coding Gain",
        latex: "\\text{Margin}_{\\text{dB}} = \\left.\\frac{E_b}{N_0}\\right|_{\\text{avail}} - \\left(\\left.\\frac{E_b}{N_0}\\right|_{\\text{uncoded}} - G_{\\text{code}}\\right), \\qquad E_c = R_c\\,E_b\\;\\left(R_c = \\frac{k}{n}\\right)",
        variables: [
          { symbol: "G_{\\text{code}}", meaning: "Net FEC Coding Gain in E_b/N_0 at target BER", unit: "dB" },
          { symbol: "R_c", meaning: "Channel code rate (information bits k / coded bits n)", unit: "ratio" },
          { symbol: "\\text{Margin}_{\\text{dB}}", meaning: "Remaining link fade margin above target BER", unit: "dB" },
        ],
      },
    ],
    derivationSteps: [
      "Subtract net LDPC Coding Gain G_code = 4.50 dB from uncoded QPSK threshold 9.59 dB to find coded threshold 5.09 dB.",
      "Compare available link E_b/N_0 = 8.00 dB against coded threshold 5.09 dB for net Link Margin (+2.91 dB).",
      "Compute code rate bandwidth expansion factor 1/R_c = 4/3 (requiring 33.3% higher channel baud rate R_s to sustain identical net user throughput).",
    ],
    workedExample: {
      title: "Rate-3/4 LDPC Coded QPSK Link Margin & Throughput Recovery",
      given: "An uncoded QPSK link delivers available information E_b/N_0 = 8.00 dB (failing the 9.59 dB requirement for 10⁻⁵ BER). Adding a Rate R_c = 3/4 soft-decision LDPC code supplies net Coding Gain G_code = 4.50 dB at 10⁻⁵ BER while carrying 30.0 Mbps net user information rate.",
      required: "Coded E_b/N_0 threshold, resulting net Link Margin (dB), and required coded channel symbol rate R_s (Mbaud) to preserve 30.0 Mbps user data.",
      formulaLatex: "\\text{Thresh}_{\\text{coded}} = 9.59 - 4.50, \\qquad \\text{Margin} = 8.00 - \\text{Thresh}_{\\text{coded}}, \\qquad R_s = \\frac{R_{b,\\text{info}}}{R_c \\cdot \\log_2(4)}",
      substitution: "Thresh_coded = 5.09 dB;  Margin = 8.00 − 5.09;  Coded bit rate = 30.0 / 0.75 = 40.0 Mbps",
      calculation: "Thresh_coded = 5.09 dB;  Net Margin = +2.91 dB (Pass!);  R_s = 40.0 / 2 = 20.0 Mbaud",
      finalAnswer: "Coded Threshold = 5.09 dB,  Link Margin = +2.91 dB,  Channel Rate = 20.0 Mbaud",
      interpretation:
        "Trading 33% extra RF baud rate for Rate-3/4 LDPC coding drops minimum required bit energy 2.8× (−4.5 dB), rescuing a broken link cleanly with +2.91 dB margin to spare!",
    },
    applications: [
      "Hard-decision vs. Soft-decision decoding: throwing away confidence bits (`0.01` vs. `0.99`) before LDPC/Viterbi decoding wastes ~2.0 dB of link budget across AWGN!",
      "Linear MMSE equalizers avoid Noise Enhancement compared to naive Zero-Forcing equalizers that blow up thermal noise at deep multipath frequency nulls.",
    ],
    commonMistakes: [
      "Subtracting code-rate tax 10 log10(R_c) a SECOND time from published net E_b/N_0 Coding Gain figures (properly defined net Coding Gain ALREADY accounts for parity energy per info bit E_b!).",
      "Using Zero-Forcing equalization directly over a deep channel spectral notch—amplifying channel noise toward infinity!",
    ],
    summary: [
      "Practical digital receivers combine I/Q mixing, timing/carrier sync PLLs, multipath equalization, and soft-decision FEC decoding.",
      "Soft-decision LDPC/Polar codes trade modest parity overhead for 4–8 dB net Coding Gain, pushing systems close to Shannon's limit.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch10-q1",
        type: "numerical",
        prompt: "If uncoded BPSK requires E_b/N_0 = 9.6 dB at 10⁻⁵ BER and a Rate-1/2 convolutional/LDPC code delivers +5.2 dB net Coding Gain, what E_b/N_0 meets 10⁻⁵ BER coded?",
        options: ["4.4 dB", "14.8 dB", "7.4 dB"],
        correctIndex: 0,
        explanation: "Threshold_coded = 9.6 − 5.2 = 4.4 dB.",
        wrongReason: "Coding Gain REDUCES the required E_b/N_0 threshold.",
        chapterRef: "ch-10-digital-receiver-architecture-an",
      },
      {
        id: "comm-ch10-q2",
        type: "conceptual",
        prompt: "Why do modern cellular/Wi-Fi receivers feed multi-bit 'Soft-Decision' LLRs into LDPC/Viterbi decoders rather than slicing 1-bit 'Hard' {0,1} values early?",
        options: [
          "Soft values preserve reliability confidence (e.g. a borderline 0.02 V symbol weighs far less than a strong +1.0 V symbol), adding ~2 dB extra Coding Gain",
          "Soft decisions require 10× higher clock frequency",
          "Hard decisions violate Shannon capacity",
        ],
        correctIndex: 0,
        explanation: "Retaining analog distance information lets parity checks prioritize flipping only weak, low-confidence noisy bits.",
        wrongReason: "Early hard-slicing discards valuable signal reliability metadata irreversibly.",
        chapterRef: "ch-10-digital-receiver-architecture-an",
      },
      {
        id: "comm-ch10-q3",
        type: "mcq",
        prompt: "What happens if a receiver uses a naive 'Zero-Forcing (ZF)' equalizer W(f) = 1 / H_ch(f) when a multipath channel exhibits a deep −30 dB notch at frequency f_n?",
        options: [
          "Inverting H_ch(f_n) multiplies receiver thermal noise by +30 dB (1000× power) at that notch ('noise enhancement'), ruining SNR",
          "Multipath disappears with zero noise penalty",
          "Carrier frequency shifts to DC",
        ],
        correctIndex: 0,
        explanation: "MMSE equalizers balance ISI cancellation cleanly against noise amplification at spectral nulls (while OFDM avoids amplification altogether via water-filling/coding!).",
        wrongReason: "Inverting tiny channel gains amplifies receiver noise catastrophically.",
        chapterRef: "ch-10-digital-receiver-architecture-an",
      },
      {
        id: "comm-ch10-q4",
        type: "conceptual",
        prompt: "What is the primary vulnerability of a Zero-IF Direct-Conversion receiver compared to a Superheterodyne receiver?",
        options: [
          "LO leakage, DC offset drift, and I/Q mismatch sit right inside the 0 Hz baseband passband, degrading EVM unless digitally calibrated",
          "Zero-IF cannot receive QAM",
          "Zero-IF requires giant external IF SAW filters",
        ],
        correctIndex: 0,
        explanation: "Direct-conversion eliminates external IF SAW filters for compact SoC integration at the cost of DC offset and self-mixing I/Q calibration.",
        wrongReason: "Zero-IF actually saves external SAW filters—making it dominant inside integrated Wi-Fi/5G RFICs.",
        chapterRef: "ch-10-digital-receiver-architecture-an",
      },
      {
        id: "comm-ch10-q5",
        type: "application",
        prompt: "How does OFDM with a Cyclic Prefix (CP) convert frequency-selective multipath convolution y(t) = x(t) * h(t) into simple per-subcarrier multiplication?",
        options: [
          "Appending a cyclic copy turns linear channel convolution into circular convolution, which the FFT diagonalizes into independent flat 1-tap complex gains H[k]",
          "Cyclic Prefix eliminates noise completely",
          "OFDM transmits only 1 Hz sine waves",
        ],
        correctIndex: 0,
        explanation: "Whenever CP duration exceeds channel delay spread τ_max, inter-block ISI vanishes and every FFT bin sees strictly flat scaling.",
        wrongReason: "Circular convolution ↔ element-wise DFT multiplication is the mathematical pillar of Wi-Fi and 5G!",
        chapterRef: "ch-10-digital-receiver-architecture-an",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Razavi, B. RF Microelectronics.",
    ],
    furtherExploration:
      "Continue to LAB-11 Digital Communication Systems to modulate ASK, FSK, QPSK, and 16-QAM constellations across interactive AWGN SNR sweeps and verify live BER curves.",
  },
];
