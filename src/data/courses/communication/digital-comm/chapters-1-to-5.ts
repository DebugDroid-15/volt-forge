import { ChapterContent } from "@/types/learning";

export const COMM_CHAPTERS_1_TO_5: ChapterContent[] = [
  {
    id: "ch-01-digital-communication-fundamentals",
    number: 1,
    title: "Digital Communication Fundamentals",
    readingMinutes: 15,
    badgeTitle: "SHANNON CAPACITY ANALYST",
    introduction: {
      overview:
        "Digital communication transforms noisy analog physical channels into reliable bit pipes by quantizing messages, compressing redundancy (Source Coding), guarding bits with error-correcting parity (Channel Coding), and mapping groups of bits onto discrete channel symbols.",
      whyItMatters:
        "Unlike analog AM/FM where noise accumulates irreversibly across every repeater hop, digital signals regenerate cleanly back to exact discrete levels—bounded fundamentally only by the Shannon-Hartley Channel Capacity theorem.",
      realWorldConnection:
        "Every cellular 5G base station, Wi-Fi 7 router, and deep-space probe compares its achieved bits/s/Hz spectral efficiency directly against Shannon's C = B log2(1 + SNR) brick wall.",
      prerequisites: "Course 06 Chapter 8 sampling and Chapter 10 noise/SNR.",
    },
    prerequisiteBridge:
      "Builds upon Course 06 Signal-to-Noise Ratio and bandwidth theory to distinguish Bit Rate vs. Baud Symbol Rate and derive the Shannon-Hartley error-free channel limit.",
    equationIds: ["COMM-SHAN-001"],
    labPredictionPrompt:
      "Calculate the absolute theoretical maximum error-free bit rate (Mbps) over a 20.0 MHz channel running at 15.0 dB Signal-to-Noise Ratio.",
    learningObjectives: [
      "Trace the standard digital transceiver chain: Source Encoder → Channel Encoder → Modulator → Physical Channel → Demodulator → Channel Decoder.",
      "Distinguish Baud Symbol Rate R_s (symbols/s) from Bit Rate R_b = R_s · log2(M) (bits/s).",
      "Compute Channel Capacity C = B log2(1 + SNR) and Bandwidth Efficiency C/B (bits/s/Hz).",
      "Explain why expanding bandwidth B indefinitely cannot push capacity to infinity when transmit power P is fixed (C_∞ = 1.44 P / N_0).",
    ],
    foundationalConcepts: [
      "Baud vs. Bit Rate (R_b = k R_s): packing k = log2(M) bits into each symbol multiplies raw data rate k-fold without changing symbol clock rate R_s.",
      "Shannon-Hartley Capacity C = B log2(1 + S/N): below rate C, codes exist achieving arbitrarily tiny bit error probability; above C, errors become mathematically unavoidable.",
      "Shannon Limit (−1.59 dB E_b/N_0): even with infinite bandwidth, transferring 1 bit reliably in AWGN requires absolute minimum E_b/N_0 = ln(2) = −1.59 dB!",
    ],
    detailedTheory: [
      {
        heading: "Transceiver Architecture and Bit-to-Symbol Mapping",
        body: "Source coding strips predictable statistical redundancy (Huffman/MP3/H.265) to minimize bits per second. Channel coding injects structured parity check bits (LDPC/Polar/Turbo) so receivers correct random noise flips. Finally, the Mapper bundles k = log2(M) coded bits into one of M discrete waveform shapes (symbols) transmitted every T_s = 1/R_s seconds, yielding R_b = k R_s.",
        assumptions: "Memoryless Additive White Gaussian Noise (AWGN) channel of flat brick-wall bandwidth B Hz.",
      },
      {
        heading: "Shannon-Hartley Law and Bandwidth-Power Trade-Off",
        body: "Claude Shannon proved maximum reliable rate C = B log2(1 + P / (N_0 B)). Notice two crucial limits: (1) Bandwidth-limited regime (high SNR): C grows only logarithmically with power (+3 dB SNR gives just +1 bit/s/Hz!), making high-order QAM dense packing vital; (2) Power-limited regime (wide B, tiny SNR): substituting ln(1 + x) ≈ x gives C_∞ = (P/N_0)/ln(2) = 1.443 P/N_0, proving minimum energy per bit E_b/N_0 > ln(2) = −1.59 dB is an absolute law of physics!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 1.1 — Digital transceiver pipeline and Shannon-Hartley bandwidth efficiency C/B vs. SNR_dB curve.",
    },
    equations: [
      {
        label: "Symbol-to-Bit Rate & Shannon-Hartley Channel Capacity",
        latex: "R_b = R_s \\log_2(M), \\qquad C = B \\log_2\\!\\left(1 + \\frac{S}{N}\\right), \\qquad \\eta_{\\max} = \\frac{C}{B}\\;\\text{(bits/s/Hz)}",
        variables: [
          { symbol: "R_b, R_s", meaning: "Raw bit rate (bps) and symbol baud rate (sym/s)", unit: "bps, baud" },
          { symbol: "M", meaning: "Constellation alphabet size (2^k)", unit: "symbols" },
          { symbol: "B", meaning: "Passband RF channel bandwidth", unit: "Hz" },
          { symbol: "S/N", meaning: "Linear Signal-to-Noise power ratio (10^(SNR_dB/10))", unit: "ratio" },
        ],
      },
    ],
    derivationSteps: [
      "Convert SNR_dB = 15.0 dB strictly to linear power ratio: S/N = 10^(15.0/10) = 31.623.",
      "Evaluate spectral efficiency log2(1 + 31.623) = ln(32.623) / ln(2) = 5.0278 bits/s/Hz.",
      "Multiply efficiency by channel bandwidth B = 20.0 MHz to extract Shannon capacity C.",
    ],
    workedExample: {
      title: "20 MHz Wi-Fi Channel Shannon Capacity & Efficiency",
      given: "A wireless channel has bandwidth B = 20.0 MHz operating at linear Signal-to-Noise Ratio SNR_dB = 15.0 dB.",
      required: "Maximum theoretical error-free spectral efficiency η_max (bits/s/Hz) and capacity C (Mbps).",
      formulaLatex: "S/N = 10^{15.0/10}, \\qquad C = 20.0\\,\\text{MHz}\\cdot\\log_2(1 + S/N)",
      substitution: "S/N = 10^(1.5) = 31.623;  1 + S/N = 32.623",
      calculation: "η_max = log2(32.623) = 5.028 bits/s/Hz;  C = 20.0 × 5.028 = 100.56 Mbps",
      finalAnswer: "η_max = 5.03 bits/s/Hz,  Shannon Capacity C = 100.6 Mbps",
      interpretation:
        "Even with ideal coding, zero implementation loss, and zero guard bands, physics forbids pushing >100.6 Mbps error-free across a 20 MHz 15 dB SNR channel—realistic 64-QAM Rate-3/4 Wi-Fi achieves ~65–72 Mbps cleanly below that roof.",
    },
    applications: [
      "Deep-space Voyager probes operate in the power-limited regime using ultra-wide spreading and low-rate codes near ~0 dB E_b/N_0.",
      "Fiber-optic coherent 64-QAM links pack >10 bits/s/Hz inside crowded DWDM C-band bandwidths.",
    ],
    commonMistakes: [
      "Plugging decibel SNR_dB directly inside log2(1 + SNR) instead of converting dB → linear power ratio 10^(SNR_dB/10) first!",
      "Confusing Baud rate (symbols/second) with Bit rate (always R_b = R_s · log2 M).",
    ],
    summary: [
      "Digital systems trade alphabet size M (k = log2 M bits/symbol) and channel bandwidth B against noise tolerance.",
      "Shannon's C = B log2(1 + S/N) sets the absolute error-free communication capacity ceiling.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch1-q1",
        type: "numerical",
        prompt: "What is the theoretical Shannon capacity of a 10 MHz channel operating at S/N = 7 (linear, ~8.45 dB)?",
        options: ["30 Mbps", "70 Mbps", "10 Mbps"],
        correctIndex: 0,
        explanation: "C = 10 MHz × log2(1 + 7) = 10 × log2(8) = 10 × 3 = 30.0 Mbps.",
        wrongReason: "Remember to add 1 before taking log base-2.",
        chapterRef: "ch-01-digital-communication-fundamentals",
      },
      {
        id: "comm-ch1-q2",
        type: "numerical",
        prompt: "A 64-QAM transmitter operates at symbol rate R_s = 25 Mbaud. What is its raw coded bit rate R_b?",
        options: ["150 Mbps", "25 Mbps", "1.6 Gbps"],
        correctIndex: 0,
        explanation: "64 = 2⁶ → k = 6 bits/symbol → R_b = 6 × 25 Mbaud = 150 Mbps.",
        wrongReason: "Compute log2(64) = 6 bits per symbol, not 64.",
        chapterRef: "ch-01-digital-communication-fundamentals",
      },
      {
        id: "comm-ch1-q3",
        type: "conceptual",
        prompt: "At fixed transmit signal power P in broadband white noise (N_0 W/Hz), what happens if you keep doubling bandwidth B → ∞?",
        options: [
          "Capacity does NOT go to infinity; it saturates cleanly at C_∞ = 1.443 (P / N_0) because total noise N = N_0 B grows with B",
          "Capacity shoots to infinity linearly",
          "Capacity drops back to zero",
        ],
        correctIndex: 0,
        explanation: "Wider bandwidth lets extra white noise in proportionally, flattening capacity cleanly to (P/N_0)/ln(2).",
        wrongReason: "Notice N_total = N_0 · B increases as B expands!",
        chapterRef: "ch-01-digital-communication-fundamentals",
      },
      {
        id: "comm-ch1-q4",
        type: "mcq",
        prompt: "What is the primary engineering purpose of Source Coding vs. Channel Coding?",
        options: [
          "Source coding removes natural data redundancy (compression); Channel coding adds controlled parity redundancy to defeat channel noise",
          "Both perform identical compression",
          "Channel coding removes all parity bits",
        ],
        correctIndex: 0,
        explanation: "First strip natural predictable fluff cleanly, then wrap compressed bits with mathematically structured FEC parity.",
        wrongReason: "Distinguish lossless/lossy compression from forward error correction.",
        chapterRef: "ch-01-digital-communication-fundamentals",
      },
      {
        id: "comm-ch1-q5",
        type: "application",
        prompt: "In a very noisy deep-space link operating at high bandwidth efficiency deficit (low SNR = 0 dB, S/N = 1), how many bits/s/Hz does Shannon permit?",
        options: ["1.0 bit/s/Hz", "0 bits/s/Hz", "10 bits/s/Hz"],
        correctIndex: 0,
        explanation: "C/B = log2(1 + 1.0) = log2(2) = 1.0 bit/s/Hz even when signal power equals noise power!",
        wrongReason: "0 dB linear ratio equals 1.0, giving log2(2) = 1.",
        chapterRef: "ch-01-digital-communication-fundamentals",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Sklar, B. Digital Communications: Fundamentals and Applications.",
    ],
    furtherExploration: "Proceed to Chapter 2 to convert discrete bit symbols into physical baseband/passband pulse shapes free of Inter-Symbol Interference (ISI).",
  },
  {
    id: "ch-02-baseband-and-passband-transmissi",
    number: 2,
    title: "Baseband and Passband Transmission",
    readingMinutes: 16,
    badgeTitle: "PULSE SHAPING & ISI ENGINEER",
    introduction: {
      overview:
        "Sending sharp square pulses through band-limited RF channels smears symbol edges into adjacent slots, creating Inter-Symbol Interference (ISI). Harry Nyquist proved that Raised-Cosine pulse shaping eliminates ISI completely at integer sampling instants while tightly bounding RF passband width.",
      whyItMatters:
        "Without Root-Raised-Cosine (RRC) pulse shaping, digital transmissions spill wide sinc sidelobes directly into neighboring radio channels, failing FCC spectral masks and corrupting symbols via ISI.",
      realWorldConnection:
        "Every cellular, satellite DVB-S2, and cable DOCSIS modem runs split TX/RX Root-Raised-Cosine FIR filters with roll-off factor α = 0.15–0.35 to satisfy both zero-ISI and tight spectral packing.",
      prerequisites: "Course 06 Chapter 7 Fourier pulse duality and Chapter 1 symbol rate R_s.",
    },
    prerequisiteBridge:
      "Applies Course 06 Chapter 7 Rectangular-Sinc Fourier duality directly to Nyquist Zero-ISI pulse shaping, Root-Raised-Cosine (RRC) matched filtering, and passband RF bandwidth.",
    equationIds: ["COMM-RRC-001"],
    labPredictionPrompt:
      "Compute the exact occupied passband RF bandwidth when sending 40 Mbps over 16-QAM using Raised-Cosine pulse shaping with roll-off factor α = 0.25.",
    learningObjectives: [
      "Diagnose Inter-Symbol Interference (ISI) caused by rectangular pulses smeared across bandlimited channels.",
      "State Nyquist's Zero-ISI Criterion: pulse p(t) crosses strictly zero at all nonzero symbol multiples t = k T_s (k ≠ 0).",
      "Calculate baseband bandwidth R_s(1 + α)/2 and RF passband bandwidth BW_RF = R_s (1 + α) for Raised-Cosine roll-off 0 ≤ α ≤ 1.",
      "Explain why TX and RX split Raised-Cosine into two Root-Raised-Cosine (RRC) filters to maximize matched-filter SNR AND eliminate ISI simultaneously.",
    ],
    foundationalConcepts: [
      "Nyquist Zero-ISI Condition: consecutive pulses may overlap freely everywhere between ticks as long as every neighbor pulse crosses 0.000 V right at t = n T_s!",
      "Raised-Cosine Roll-Off α (0 ≤ α ≤ 1): α = 0 hits minimum ideal Nyquist bandwidth R_s (passband) via unbuildable sinc(t/T_s); raising α toward 0.25–0.35 adds gentle spectral shoulders that make tails decay rapidly as 1/t³!",
      "Eye Diagram Diagnostics: overlaying consecutive symbol windows reveals vertical 'eye opening' (noise margin), horizontal crossing width (timing jitter margin), and zero-ISI alignment.",
    ],
    detailedTheory: [
      {
        heading: "Nyquist ISI Criterion and Raised-Cosine Shaping",
        body: "Filtering rectangular NRZ pulses through a practical channel spreads time tails out into neighboring symbol periods. Nyquist showed zero ISI requires folded spectrum ∑ P(f − k R_s) = T_s = constant. While ideal brick-wall sinc(t/T_s) satisfies this in minimal passband BW = R_s (or R_s/2 baseband), its 1/t time tails decay dangerously slowly—any tiny clock jitter causes diverging ISI sums! Multiplying the brick-wall edge by smooth raised-cosine shoulders parameterized by excess-bandwidth roll-off α expands passband slightly to BW_RF = R_s (1 + α) while accelerating time-tail decay to 1/t³.",
        assumptions: "Symmetric flat passband channel after equalization; passband double-sideband DSB transmission.",
      },
      {
        heading: "Root-Raised-Cosine (RRC) TX/RX Splitting",
        body: "Recall Course 06 Chapter 10: optimal AWGN detection requires RX filter H_RX(f) = H_TX*(f) (Matched Filter). Splitting total Raised-Cosine response H_RC(f) cleanly as H_TX(f) = √H_RC(f) and H_RX(f) = √H_RC(f) achieves BOTH optimal 2E_s/N_0 matched SNR AND exact overall cascade H_TX · H_RX = H_RC zero-ISI cleanly at sampling instants!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 2.1 — Raised-Cosine pulse train hitting zero crossings at all neighbor sample ticks alongside open Receiver Eye Diagram.",
    },
    equations: [
      {
        label: "Raised-Cosine Passband Bandwidth & Spectral Efficiency",
        latex: "BW_{\\text{RF}} = R_s (1 + \\alpha), \\qquad BW_{\\text{baseband}} = \\frac{R_s (1 + \\alpha)}{2}, \\qquad \\eta_{\\text{mod}} = \\frac{R_b}{BW_{\\text{RF}}} = \\frac{\\log_2(M)}{1 + \\alpha}",
        variables: [
          { symbol: "R_s", meaning: "Transmitted symbol baud rate (R_b / log2 M)", unit: "sym/s (baud)" },
          { symbol: "\\alpha", meaning: "Excess bandwidth roll-off factor (0 ≤ α ≤ 1)", unit: "dimensionless" },
          { symbol: "BW_{\\text{RF}}", meaning: "Double-sideband modulated RF passband width", unit: "Hz" },
        ],
      },
    ],
    derivationSteps: [
      "Divide bit rate R_b = 40.0 Mbps by bits/symbol k = log2(16) = 4 to obtain baud rate R_s = 10.0 Mbaud.",
      "Multiply R_s by (1 + α) = 1.25 for full passband occupied RF bandwidth BW_RF.",
      "Divide R_b / BW_RF for realized passband spectral efficiency in bits/s/Hz.",
    ],
    workedExample: {
      title: "40 Mbps 16-QAM Root-Raised-Cosine Bandwidth & Spectral Efficiency",
      given: "Transmit R_b = 40.0 Mbps using 16-QAM (M = 16, k = 4 bits/symbol) shaped with RRC filters of roll-off factor α = 0.25.",
      required: "Symbol baud rate R_s (Mbaud), occupied RF passband bandwidth BW_RF (MHz), and realized spectral efficiency (bits/s/Hz).",
      formulaLatex: "R_s = \\frac{40.0\\,\\text{Mbps}}{4}, \\qquad BW_{\\text{RF}} = R_s (1 + 0.25)",
      substitution: "R_s = 10.0 Mbaud;  BW_RF = 10.0 × 1.25;  η_mod = 40.0 / 12.5",
      calculation: "R_s = 10.0 Mbaud;  BW_RF = 12.50 MHz;  η_mod = 3.20 bits/s/Hz",
      finalAnswer: "R_s = 10.0 Mbaud,  RF Bandwidth = 12.5 MHz,  Efficiency = 3.20 bits/s/Hz",
      interpretation:
        "Even with 25% smooth excess roll-off protecting against timing jitter, 16-QAM fits 40 Mbps cleanly inside 12.5 MHz of RF spectrum—unlike raw unfiltered square pulses whose sinc sidelobes pollute tens of MHz!",
    },
    applications: [
      "Wireline high-speed SerDes (PCIe Gen6 PAM4) replaces two-level NRZ with 4-level PAM4 (k = 2) specifically to halve Nyquist symbol bandwidth inside lossy copper PCB traces.",
      "Eye-diagram vertical height directly reveals residual ISI and noise margin right on bench oscilloscopes.",
    ],
    commonMistakes: [
      "Using baseband Nyquist formula R_s(1 + α)/2 for a modulated RF carrier (passband modulation creates BOTH upper and lower sidebands, doubling bandwidth to R_s(1 + α)!).",
      "Forgetting to pair TX RRC with a matching RX RRC—observing only the TX RRC pulse directly shows mild ISI until the second √H_RC RX filter completes full Nyquist Raised-Cosine shaping!",
    ],
    summary: [
      "Raised-Cosine pulse shaping eliminates ISI at symbol sampling points while cutting RF sidelobes cleanly inside BW_RF = R_s (1 + α).",
      "Splitting Raised-Cosine symmetrically into TX and RX Root-Raised-Cosine filters optimizes SNR and zero-ISI together.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch2-q1",
        type: "numerical",
        prompt: "A QPSK transmitter sends 20 Mbps using Raised-Cosine shaping with roll-off α = 0.20. What RF passband bandwidth BW_RF does it occupy?",
        options: ["12.0 MHz", "6.0 MHz", "24.0 MHz"],
        correctIndex: 0,
        explanation: "QPSK carries k = 2 bits/symbol → R_s = 20/2 = 10 Mbaud → BW_RF = 10 × (1 + 0.20) = 12.0 MHz.",
        wrongReason: "Remember BOTH to divide bit rate by k = 2 AND keep full DSB passband factor (1 + α) without /2!",
        chapterRef: "ch-02-baseband-and-passband-transmissi",
      },
      {
        id: "comm-ch2-q2",
        type: "conceptual",
        prompt: "Why do real communication modems use Root-Raised-Cosine (RRC) at BOTH transmitter and receiver instead of putting the entire Raised-Cosine filter solely at the transmitter?",
        options: [
          "Cascade √H_RC · √H_RC produces zero-ISI H_RC overall while symmetrically making the RX filter an optimal white-noise Matched Filter!",
          "RRC filters eliminate antennas",
          "Transmitters cannot run FIR filters",
        ],
        correctIndex: 0,
        explanation: "Symmetrical TX/RX square-root splitting satisfies both Nyquist Zero-ISI and Cauchy-Schwarz Matched Filtering simultaneously.",
        wrongReason: "Remember RX Matched Filtering optimizes output SNR against AWGN.",
        chapterRef: "ch-02-baseband-and-passband-transmissi",
      },
      {
        id: "comm-ch2-q3",
        type: "mcq",
        prompt: "What happens to a Raised-Cosine filter's time-domain side-lobe ripples if you choose tiny roll-off α = 0.01 instead of α = 0.35?",
        options: [
          "Bandwidths shrink slightly, yet time tails oscillate strongly (≈ 1/t), making the link fragile to tiny clock sampling-jitter errors",
          "Time tails vanish faster",
          "Eye height opens wider horizontally",
        ],
        correctIndex: 0,
        explanation: "Sharper frequency corners (α → 0) stretch time-domain ringing, shrinking horizontal eye timing margin.",
        wrongReason: "Time-Bandwidth uncertainty links sharp spectral edges to long time tails.",
        chapterRef: "ch-02-baseband-and-passband-transmissi",
      },
      {
        id: "comm-ch2-q4",
        type: "conceptual",
        prompt: "On an oscilloscope Eye Diagram, which visual distortion directly indicates severe receiver clock timing jitter sensitivity?",
        options: [
          "Horizontal eye width narrowing and wide fuzzy trace bundles at the threshold crossing instants",
          "Tall vertical opening",
          "Flat horizontal top rail",
        ],
        correctIndex: 0,
        explanation: "Narrow horizontal eye openings leave scant timing margin for Clock-and-Data Recovery (CDR) sampling.",
        wrongReason: "Vertical eye height measures noise margin; horizontal eye width measures timing margin.",
        chapterRef: "ch-02-baseband-and-passband-transmissi",
      },
      {
        id: "comm-ch2-q5",
        type: "application",
        prompt: "In baseband wireline Ethernet/PCIe, how does upgrading from NRZ (2-level) to PAM4 (4-level) at identical 100 Gbps bit rate help over lossy copper backplanes?",
        options: [
          "Doubles bits per symbol (2 bits/sym), halving baud rate R_s and cutting required Nyquist analog frequency in half where copper skin loss is much lower",
          "Doubles signal noise immunity per bit",
          "Removes equalization",
        ],
        correctIndex: 0,
        explanation: "Cutting Nyquist frequency from 50 GHz down to 25 GHz avoids brutal PCB dielectric/skin loss (at the expense of 3 smaller sub-eyes).",
        wrongReason: "PAM4 trades 9.5 dB vertical eye spacing for 50% Nyquist frequency reduction.",
        chapterRef: "ch-02-baseband-and-passband-transmissi",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Sklar, B. Digital Communications: Fundamentals and Applications.",
    ],
    furtherExploration: "Proceed to Chapter 3 to modulate carrier amplitudes digitally using On-Off Keying and M-ary ASK.",
  },
  {
    id: "ch-03-ask-modulation",
    number: 3,
    title: "ASK Modulation",
    readingMinutes: 14,
    badgeTitle: "AMPLITUDE KEYING ENGINEER",
    introduction: {
      overview:
        "Amplitude-Shift Keying (ASK) conveys digital bits by stepping carrier sinusoidal amplitude among discrete voltage levels—most famously On-Off Keying (OOK), where transmitters simply turn the carrier ON for '1' and completely OFF for '0'.",
      whyItMatters:
        "OOK requires virtually zero transmitter standby power during '0's and demodulates cleanly with an ultra-cheap passive diode envelope detector—dominating short-range garage remotes, keyless fobs, and fiber-optic intensity links despite a 3 dB noise penalty vs. BPSK.",
      realWorldConnection:
        "433 MHz garage-door openers, sub-GHz smart meters, and 10GBASE-SR optical fiber links pulse lasers/RF switches directly via OOK or 4-ASK (PAM4-over-carrier).",
      prerequisites: "Chapter 2 passband transmission and Course 06 Chapter 9 AM envelope detection.",
    },
    prerequisiteBridge:
      "Adapts Course 06 Chapter 9's analog AM carrier envelope cleanly to discrete binary OOK and M-ary ASK, quantifying average energy E_b,avg, Euclidean spacing d_min, and the 3 dB BPSK penalty.",
    equationIds: ["COMM-ASK-001"],
    labPredictionPrompt:
      "Compare average bit energy E_b and squared constellation separation d_min² of binary On-Off Keying (A_0 = 0, A_1 = A) against antipodal BPSK.",
    learningObjectives: [
      "Express Binary OOK / ASK passband signals s(t) = A_m p(t) cos(2π f_c t) and locate 1D unipolar constellation points.",
      "Compute average bit energy E_b,avg = ½ (E_1 + E_0) = A² T_b / 4 for equiprobable OOK.",
      "Derive minimum Euclidean distance d_min = √(2 E_b,avg) explaining OOK's exact 3.01 dB E_b/N_0 penalty relative to antipodal BPSK (d_min = 2 √E_b).",
      "Contrast Coherent ASK correlation detection against simple Non-Coherent Envelope Thresholding (with adaptive threshold A_1/2 fading risk).",
    ],
    foundationalConcepts: [
      "Unipolar OOK Constellation: places symbol '0' at origin (0) and symbol '1' at +√(2 E_b,avg) along the In-Phase (I) axis—giving asymmetrical DC bias and zero energy transmitted on half the bits.",
      "3 dB Power Penalty vs. Antipodal Signaling: unipolar {0, A} spends half its energy shifting the constellation mean off origin; centering to antipodal {−A/2, +A/2} keeps identical spacing while halving average energy!",
      "Fading Threshold Sensitivity: because OOK distinguishes amplitude height (not zero-crossing polarity), fluctuating wireless channel gain forces dynamic AGC threshold tracking at A_received / 2.",
    ],
    detailedTheory: [
      {
        heading: "OOK Energy Accounting and Euclidean Distance",
        body: "Let bit '1' transmit sinusoid s_1(t) = A cos(2π f_c t) over duration T_b (energy E_1 = A² T_b / 2 into 1 Ω) and bit '0' transmit 0 V (E_0 = 0). Assuming equiprobable 0s and 1s, average bit energy equals E_b,avg = ½(E_1 + 0) = A² T_b / 4 (so Peak Power = 2 × Average Power, PAPR = 3.01 dB!). Representing basis function φ_1(t) = √(2/T_b) cos(2π f_c t) puts bit '1' at coordinate √E_1 = √(2 E_b,avg) and bit '0' at 0, giving separation d_min = √(2 E_b,avg) so d_min² = 2 E_b,avg—strictly half of BPSK's 4 E_b!",
        assumptions: "Equally likely independent bits {0, 1} with carrier f_c ≫ 1/T_b.",
      },
      {
        heading: "Non-Coherent Simplicity vs. Amplifier Linearity",
        body: "Why use OOK despite losing 3 dB noise margin? During '0' bits, the RF transmitter switches completely off—saving battery power and enabling dirt-cheap sub-microamp wake-up receivers built from one Schottky diode + RC integrator! However, unlike constant-envelope FSK/PSK, multi-level 4-ASK / PAM4 varies carrier envelope continuously, demanding linear Class-A/AB RF amplifiers and careful pulse shaping to suppress spectral splash.",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 3.1 — Unipolar OOK time waveform and 1D constellation vs. centered antipodal BPSK showing 2× squared distance efficiency.",
    },
    equations: [
      {
        label: "OOK Bit Energy, Constellation Distance & BPSK Penalty",
        latex: "E_1 = \\frac{A^2 T_b}{2}, \\qquad E_{b,\\text{avg}} = \\frac{E_1}{2} = \\frac{A^2 T_b}{4}, \\qquad d_{\\min,\\text{OOK}}^2 = 2 E_{b,\\text{avg}} = \\frac{1}{2}\\,d_{\\min,\\text{BPSK}}^2",
        variables: [
          { symbol: "A", meaning: "Carrier peak voltage during logic '1' pulse", unit: "V" },
          { symbol: "T_b", meaning: "Bit period duration", unit: "s" },
          { symbol: "E_{b,\\text{avg}}", meaning: "Average transmitted energy per bit (1 Ω ref)", unit: "J" },
          { symbol: "d_{\\min}", meaning: "Euclidean signal-space distance between '0' and '1'", unit: "√J" },
        ],
      },
    ],
    derivationSteps: [
      "Compute pulse energy for bit '1': E_1 = ∫₀^(T_b) [A cos(ω_c t)]² dt = A² T_b / 2.",
      "Average equiprobable '1' and '0' bit energies: E_b,avg = 0.5 (E_1 + 0) = A² T_b / 4.",
      "Square constellation distance d_min = √E_1 = √(2 E_b,avg) and divide by BPSK d_min² = 4 E_b to confirm exact 3.01 dB loss.",
    ],
    workedExample: {
      title: "OOK Bit Energy, Euclidean Separation & PAPR Analysis",
      given: "An OOK 433 MHz key-fob transmits bit '1' with amplitude A = 4.00 V (normalized to 1 Ω) for T_b = 1.00 µs (1.00 Mbps) and stays OFF (0 V) for bit '0'.",
      required: "Active pulse energy E_1 (µJ), average bit energy E_b,avg (µJ), Peak-to-Average Power Ratio (PAPR), and d_min² in terms of E_b,avg.",
      formulaLatex: "E_1 = \\frac{(4.00)^2 (10^{-6})}{2}, \\qquad E_{b,\\text{avg}} = \\frac{E_1}{2}, \\qquad \\text{PAPR} = \\frac{P_{\\text{peak}}}{P_{\\text{avg}}}",
      substitution: "E_1 = (16.0 × 10⁻⁶) / 2 = 8.00 µJ;  E_b,avg = 8.00 / 2 = 4.00 µJ",
      calculation: "P_peak (during '1') = 8.00 W;  P_avg = 4.00 W → PAPR = 2.00 (+3.01 dB);  d_min² = E_1 = 8.00 µJ = 2.0 · E_b,avg",
      finalAnswer: "E_1 = 8.0 µJ,  E_b,avg = 4.0 µJ,  PAPR = 2.0 (3.0 dB),  d_min² = 2 E_b,avg",
      interpretation:
        "Although switching off during '0' drops average energy to 4.0 µJ, it steals half of the squared noise separation—requiring 2× (+3.01 dB) more average power than BPSK for identical BER.",
    },
    applications: [
      "Fiber-optic Intensity Modulation / Direct Detection (IM/DD) uses OOK and PAM4 because optical photodiodes naturally respond to light intensity (power ≥ 0) rather than optical phase.",
      "Ultra-low-power 2.4 GHz wake-up radios listen passively for an OOK preamble packet drawing <1 µW before booting the main chip.",
    ],
    commonMistakes: [
      "Setting non-coherent OOK decision threshold rigidly at a fixed volt level (channel rain/distance fades shift optimal threshold A_rx/2 continuously!).",
      "Assuming OOK uses zero bandwidth when transmitting pure '0' sequences—sudden abrupt ON/OFF edges spread wideband energy unless rounded.",
    ],
    summary: [
      "OOK transmits energy solely for '1' bits, enabling ultra-simple envelope receivers at a 3.01 dB average-power penalty vs. BPSK.",
      "Channel gain variations directly shift the optimal OOK decision threshold A_rx / 2.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch3-q1",
        type: "numerical",
        prompt: "For equal bit error rate in coherent AWGN, how many decibels more average bit energy (E_b/N_0) does binary OOK require compared to antipodal BPSK?",
        options: ["+3.01 dB (2× average power)", "+6.02 dB", "0 dB"],
        correctIndex: 0,
        explanation: "Because d_min,OOK² = 2 E_b vs. d_min,BPSK² = 4 E_b, OOK needs double average E_b/N_0 (+3.01 dB) to match noise margin.",
        wrongReason: "Compare squared constellation distance per unit average bit energy.",
        chapterRef: "ch-03-ask-modulation",
      },
      {
        id: "comm-ch3-q2",
        type: "conceptual",
        prompt: "Why do optical fiber links (such as 10G Ethernet SFP+) predominantly modulate lasers with OOK or PAM4 intensity modulation rather than BPSK at low cost?",
        options: [
          "Photodiodes naturally measure optical intensity (squared E-field magnitude ≥ 0) without requiring phase-locked local optical lasers",
          "Light waves lack phase",
          "Glass fiber absorbs negative voltages",
        ],
        correctIndex: 0,
        explanation: "Intensity modulation / direct detection (IM/DD) detects optical envelope power cleanly with a single photodiode.",
        wrongReason: "Coherent optical BPSK/QAM requires ultra-stable tunable local lasers for >400G long-haul links.",
        chapterRef: "ch-03-ask-modulation",
      },
      {
        id: "comm-ch3-q3",
        type: "mcq",
        prompt: "What happens in a non-coherent OOK receiver if a passing truck causes a sudden −6 dB signal fade while the receiver threshold stays hardcoded at 50% of the nominal amplitude?",
        options: [
          "Received '1' amplitude drops by half (2× voltage drop = −6 dB!) straight onto the fixed threshold, triggering massive false '0' errors!",
          "BER improves",
          "Threshold automatically tracks to 0",
        ],
        correctIndex: 0,
        explanation: "Without AGC or adaptive peak-tracking thresholding, fading drags '1' below a fixed slicer level.",
        wrongReason: "Zero-crossing antipodal BPSK keeps optimal threshold fixed at 0.00 V regardless of amplitude fading!",
        chapterRef: "ch-03-ask-modulation",
      },
      {
        id: "comm-ch3-q4",
        type: "numerical",
        prompt: "If an equiprobable OOK transmitter sends +20 dBm (100 mW) continuously whenever sending '1's and 0 mW for '0's, what is its LONG-TERM average RF output power?",
        options: ["50 mW (+17.0 dBm)", "100 mW (+20.0 dBm)", "25 mW (+14.0 dBm)"],
        correctIndex: 0,
        explanation: "Average of 100 mW and 0 mW equals 50 mW = +17.0 dBm.",
        wrongReason: "PAPR of equiprobable 50% OOK equals exactly 2:1 (3.01 dB).",
        chapterRef: "ch-03-ask-modulation",
      },
      {
        id: "comm-ch3-q5",
        type: "application",
        prompt: "What happens to a 4-ASK (unipolar 0, A, 2A, 3A) signal if passed through a nonlinear saturating Class-C RF power amplifier?",
        options: [
          "Upper amplitude steps (2A vs. 3A) compress together, destroying outer constellation spacing and spiking BER",
          "Amplitude levels separate wider cleanly",
          "Zero distortion occurs",
        ],
        correctIndex: 0,
        explanation: "Multi-level ASK/QAM requires backed-off linear amplifiers so amplitude ratios remain intact.",
        wrongReason: "Only constant-envelope schemes (FSK, MSK, GFSK) survive saturating Class-C amplifiers cleanly.",
        chapterRef: "ch-03-ask-modulation",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Haykin, S., & Moher, M. Communication Systems.",
    ],
    furtherExploration: "Proceed to Chapter 4 to encode bits into constant-envelope Frequency-Shift Keying (FSK & MSK) immune to PA clipping and fading thresholds.",
  },
  {
    id: "ch-04-fsk-modulation",
    number: 4,
    title: "FSK Modulation",
    readingMinutes: 15,
    badgeTitle: "FSK & MSK MODULATION ENGINEER",
    introduction: {
      overview:
        "Frequency-Shift Keying (FSK) hops a constant-amplitude RF carrier smoothly between distinct tone frequencies f_1 and f_2—trading slightly wider RF spectrum for rock-solid immunity to nonlinear power-amplifier saturation and flat envelope amplitude fading.",
      whyItMatters:
        "Keeping carrier amplitude strictly constant lets battery-powered Bluetooth Low Energy and LoRa/ISM chips run ultra-efficient switching Class-E amplifiers without costly linear backoff.",
      realWorldConnection:
        "Bluetooth Classic/LE (Gaussian FSK, GFSK), GSM cellular (GMSK), and sub-GHz telemetry radios build directly upon minimum-shift continuous-phase FSK orthogonality.",
      prerequisites: "Chapter 3 ASK trade-offs and Course 06 Chapter 9 FM bandwidth.",
    },
    prerequisiteBridge:
      "Applies Course 06 Chapter 9 constant-envelope FM angle modulation cleanly to orthogonal digital frequency shifts, Minimum Shift Keying (MSK), and coherent vs. non-coherent tone spacing.",
    equationIds: ["COMM-FSK-001"],
    labPredictionPrompt:
      "Find the minimum tone frequency separation Δf = |f_2 − f_1| ensuring zero cross-correlation (orthogonality) for 200 kbps coherent BFSK vs. non-coherent BFSK.",
    learningObjectives: [
      "Distinguish Discontinuous-Phase BFSK from Continuous-Phase FSK (CPFSK) and Minimum Shift Keying (MSK, modulation index h = 0.5).",
      "Compute tone correlation ∫ s_1(t) s_2(t) dt to derive minimum coherent orthogonal separation Δf_coh = 1 / (2 T_b) vs. non-coherent separation Δf_nc = 1 / T_b.",
      "Compare orthogonal BFSK bit-error energy efficiency (d_min² = 2 E_b) against antipodal BPSK (4 E_b) and unipolar OOK.",
      "Explain why Gaussian pre-filtering (GFSK / GMSK) shrinks out-of-band spectral sidelobes dramatically.",
    ],
    foundationalConcepts: [
      "Constant-Envelope Advantage: amplitude stays constant 100% of every symbol, enabling saturated high-efficiency Class-C/E transmitters and zero threshold-fading distortion.",
      "Coherent vs. Non-Coherent Orthogonality: phase-locked coherent receivers allow zero correlation at Δf = 1 / (2 T_b) (h = Δf·T_b = 0.5, MSK!), whereas simple non-coherent frequency-discriminator receivers need full cycle separation Δf = 1 / T_b (h = 1.0).",
      "Orthogonal Signal Geometry: because ∫ s_1 s_2 dt = 0, orthogonal states sit 90° apart at distance d_min = √(E_b + E_b) = √(2 E_b)—requiring 3.01 dB more E_b/N_0 than 180° antipodal BPSK.",
    ],
    detailedTheory: [
      {
        heading: "Orthogonal Tone Spacing and Minimum Shift Keying (MSK)",
        body: "Integrating product cos(2π f_1 t) cos(2π f_2 t) over symbol time T_b yields proportional term sin(2π Δf T_b) / (2π Δf T_b) + ... (assuming f_1 + f_2 ≫ 1/T_b). Zero cross-correlation hits its very first root at 2π Δf T_b = π → Δf_coh = 1 / (2 T_b) (modulation index h = Δf · T_b = 0.5)! Maintaining smooth phase continuity across bit edges at h = 0.5 creates Minimum Shift Keying (MSK), whose continuous phase avoids abrupt spectral jumps and achieves compact mainlobe occupancy!",
        assumptions: "Large carrier frequency f_c ≫ Δf with matched integration window T_b.",
      },
      {
        heading: "Non-Coherent Detection and Gaussian Shaping (GFSK)",
        body: "If receiver local oscillators cannot track exact carrier phase, quadrature I/Q non-coherent matched filter correlation requires zero inner product regardless of arbitrary phase offset θ—pushing the first guaranteed root up to Δf_nc = 1 / T_b (h = 1.0). Passing binary NRZ bits through a smooth Gaussian low-pass pulse shaper ahead of the VCO creates GFSK (Bluetooth) and GMSK (GSM), turning sharp frequency steps into rounded trajectories that drop adjacent-channel RF interference by 20–30 dB!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 4.1 — Constant-envelope FSK frequency transitions alongside orthogonal 90° BFSK vs. 180° antipodal BPSK signal space.",
    },
    equations: [
      {
        label: "FSK Modulation Index, Orthogonal Tone Spacing & Euclidean Distance",
        latex: "h = \\Delta f\\,T_b, \\qquad \\Delta f_{\\text{coh,min}} = \\frac{1}{2 T_b}\\;(h=0.5), \\qquad \\Delta f_{\\text{nc,min}} = \\frac{1}{T_b}\\;(h=1.0), \\qquad d_{\\min,\\text{BFSK}}^2 = 2 E_b",
        variables: [
          { symbol: "\\Delta f", meaning: "Frequency separation |f_2 − f_1| between marks and spaces", unit: "Hz" },
          { symbol: "T_b", meaning: "Bit duration (1 / R_b)", unit: "s" },
          { symbol: "h", meaning: "FSK modulation index", unit: "dimensionless" },
        ],
      },
    ],
    derivationSteps: [
      "Compute bit duration T_b = 1 / (200×10³) = 5.00 µs from R_b = 200 kbps.",
      "Apply coherent orthogonal condition h = 0.5: Δf_coh = 1 / (2 × 5.0 µs) = 100 kHz.",
      "Apply non-coherent orthogonality condition h = 1.0: Δf_nc = 1 / (5.0 µs) = 200 kHz.",
    ],
    workedExample: {
      title: "200 kbps FSK Minimum Orthogonal Tone Separation",
      given: "A sub-GHz ISM transceiver transmits binary FSK at bit rate R_b = 200 kbps (T_b = 5.00 µs) around center carrier f_c = 868.0 MHz.",
      required: "Minimum tone spacing Δf and exact carrier frequencies (f_1, f_2) for (A) coherent MSK (h = 0.5) and (B) non-coherent orthogonal FSK (h = 1.0).",
      formulaLatex: "\\Delta f_{\\text{coh}} = \\frac{R_b}{2}, \\qquad \\Delta f_{\\text{nc}} = R_b",
      substitution: "R_b = 200 kHz;  f_1, f_2 = f_c ± Δf / 2",
      calculation: "Coherent MSK: Δf = 100 kHz → f = 868 MHz ± 50 kHz;  Non-Coherent FSK: Δf = 200 kHz → f = 868 MHz ± 100 kHz",
      finalAnswer: "Coherent MSK: Δf = 100 kHz (±50 kHz),  Non-Coherent: Δf = 200 kHz (±100 kHz)",
      interpretation:
        "Phase-locking the receiver cuts minimum tone separation in half (halving bandwidth!) while maintaining full mathematical zero-crosstalk orthogonality between '0' and '1' filters.",
    },
    applications: [
      "Bluetooth Low Energy (BLE) runs 1 Mbps or 2 Mbps GFSK with modulation index h ≈ 0.50 (Gaussian BT = 0.5) so cheap, zero-linearity PAs run tiny coin cells for years.",
      "M-ary orthogonal FSK (e.g., 64-FSK) actually GAINS energy efficiency as M increases, approaching the Shannon −1.59 dB limit—at extreme spectral bandwidth cost!",
    ],
    commonMistakes: [
      "Confusing peak carrier deviation (±f_dev from f_c) with total tone separation Δf = f_2 − f_1 = 2 f_dev!",
      "Attempting non-coherent envelope/discriminator detection on h = 0.5 tones without phase tracking (non-coherent correlation isn't zero at h = 0.5!).",
    ],
    summary: [
      "Constant-envelope FSK resists PA compression and envelope fading, enabling ultra-efficient nonlinear transmitters.",
      "Orthogonality requires Δf = 1/(2 T_b) for coherent MSK and Δf = 1/T_b for non-coherent FSK.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch4-q1",
        type: "numerical",
        prompt: "What is the minimum tone separation Δf = |f_2 − f_1| for a 1.0 Mbps NON-COHERENT orthogonal FSK transceiver?",
        options: ["1.0 MHz", "500 kHz", "2.0 MHz"],
        correctIndex: 0,
        explanation: "Non-coherent orthogonality requires h = Δf · T_b = 1.0 → Δf = R_b = 1.0 MHz (±500 kHz deviation around f_c).",
        wrongReason: "500 kHz works only for phase-tracked coherent MSK (h = 0.5).",
        chapterRef: "ch-04-fsk-modulation",
      },
      {
        id: "comm-ch4-q2",
        type: "conceptual",
        prompt: "Why do orthogonal coherent BFSK symbols sit at 90° (d_min² = 2 E_b) rather than 180° (d_min² = 4 E_b like BPSK)?",
        options: [
          "Two orthogonal waveforms have zero inner product (<s_1, s_2> = 0), so Pythagoras yields d² = E_b + E_b = 2 E_b rather than (√E_b + √E_b)² = 4 E_b",
          "Because FSK wastes half the bit time off",
          "Because FSK carrier frequency is half",
        ],
        correctIndex: 0,
        explanation: "Antipodal opposites (−s, +s) sit 2× farther apart in voltage (4× in squared distance) than perpendicular equal-energy vectors.",
        wrongReason: "Check vector triangle: |s_1 − s_2|² = |s_1|² + |s_2|² − 2⟨s_1,s_2⟩.",
        chapterRef: "ch-04-fsk-modulation",
      },
      {
        id: "comm-ch4-q3",
        type: "mcq",
        prompt: "What does adding a Gaussian pre-filter before an FSK frequency modulator (creating Bluetooth GFSK) accomplish?",
        options: [
          "Rounds sharp frequency step transitions, sharply suppressing out-of-band adjacent channel interference",
          "Doubles bit rate per symbol",
          "Turns constant envelope into deep AM dips",
        ],
        correctIndex: 0,
        explanation: "Smooth phase slope transitions cut high-frequency sidelobes while preserving constant envelope.",
        wrongReason: "GFSK keeps amplitude constant yet introduces controlled mild ISI balanced by narrower spectrum.",
        chapterRef: "ch-04-fsk-modulation",
      },
      {
        id: "comm-ch4-q4",
        type: "conceptual",
        prompt: "What defines Minimum Shift Keying (MSK) among all continuous-phase FSK schemes?",
        options: [
          "Continuous phase across bit boundaries with the smallest possible orthogonal coherent index h = 0.5 (Δf = 1/(2 T_b))",
          "Discontinuous random phase jumps every bit",
          "Amplitude switching to zero on '0's",
        ],
        correctIndex: 0,
        explanation: "MSK achieves exact coherent orthogonality with minimal 0.5 modulation index and continuous phase.",
        wrongReason: "MSK is mathematically equivalent to Offset-QPSK shaped by half-sinusoid pulses!",
        chapterRef: "ch-04-fsk-modulation",
      },
      {
        id: "comm-ch4-q5",
        type: "application",
        prompt: "In coherent AWGN comparison, how much better is BPSK's bit energy efficiency than orthogonal coherent BFSK at identical BER?",
        options: ["3.01 dB better (needs half the E_b/N_0)", "Equal (0 dB difference)", "6.02 dB better"],
        correctIndex: 0,
        explanation: "d_min,BPSK² = 4 E_b vs. d_min,BFSK² = 2 E_b → exact factor of 2 = 3.01 dB advantage to antipodal BPSK.",
        wrongReason: "Compare 4 E_b vs. 2 E_b.",
        chapterRef: "ch-04-fsk-modulation",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Sklar, B. Digital Communications: Fundamentals and Applications.",
    ],
    furtherExploration: "Proceed to Chapter 5 to unlock 180° antipodal BPSK and quadrature-multiplexed QPSK doubling spectral efficiency for free.",
  },
  {
    id: "ch-05-bpsk-and-qpsk",
    number: 5,
    title: "BPSK and QPSK",
    readingMinutes: 16,
    badgeTitle: "QUADRATURE I/Q ARCHITECT",
    introduction: {
      overview:
        "Binary Phase-Shift Keying (BPSK) flips carrier phase cleanly between 0° (+1) and 180° (−1) for peak binary energy efficiency. Quadrature PSK (QPSK) packs TWO independent BPSK streams simultaneously onto orthogonal cosine (In-Phase I) and sine (Quadrature Q) carriers at the exact same frequency—doubling throughput with zero extra bandwidth or power penalty per bit!",
      whyItMatters:
        "Gray-coded QPSK achieves the exact same bit-error-rate performance (vs. E_b/N_0) as BPSK while cutting required RF bandwidth in half—making QPSK the baseline modulation across 4G/5G control channels, GPS, and deep-space satellites.",
      realWorldConnection:
        "Every smartphone modem synthesizes signals in complex I/Q baseband and mixes them up with 90°-phased LO signals cos(ω_c t) and −sin(ω_c t).",
      prerequisites: "Chapter 1 bit/baud rates and orthogonal sine/cosine inner products.",
    },
    prerequisiteBridge:
      "Transitions from Chapter 3/4 unipolar/orthogonal modulation to antipodal 180° BPSK and 2D orthogonal I/Q Quadrature PSK with Gray bit labeling.",
    equationIds: ["COMM-PSK-001"],
    labPredictionPrompt:
      "Prove geometrically why placing two independent BPSK channels on orthogonal I and Q carriers doubles raw bit rate without weakening minimum distance per bit (E_b)!",
    learningObjectives: [
      "Show that antipodal BPSK (±√E_b) maximizes Euclidean distance d_min = 2 √E_b among all binary equal-energy schemes.",
      "Prove mathematical orthogonality between cos(2π f_c t) and sin(2π f_c t) over integer/high-frequency symbol intervals.",
      "Map Gray-coded QPSK 2-bit symbols (00, 01, 11, 10) onto (±√E_b, ±√E_b) along 45°, 135°, 225°, 315° (E_s = 2 E_b).",
      "Explain Differential PSK (DBPSK) and Offset-QPSK (OQPSK) mitigation against phase ambiguity and 180° zero-crossings.",
    ],
    foundationalConcepts: [
      "Antipodal BPSK Efficiency: placing signals at +180° opposite phases (±√E_b) maximizes separation d_min = 2 √E_b → d_min² = 4 E_b.",
      "I/Q Carrier Orthogonality: ∫ cos(ω_c t) sin(ω_c t) dt = 0 lets two independent bit streams coexist in the EXACT same Hz passband without crosstalk!",
      "Gray Bit Mapping: adjacent QPSK corners differ by ONLY 1 bit (00 ↔ 01 ↔ 11 ↔ 10), ensuring a single nearest-neighbor noise jump causes 1 bit error rather than 2.",
    ],
    detailedTheory: [
      {
        heading: "Quadrature Multiplexing: Free 2× Bandwidth Gain",
        body: "Modulating I(t) onto cos(ω_c t) and Q(t) onto −sin(ω_c t) produces s(t) = A_I cos(ω_c t) − A_Q sin(ω_c t). At the coherent receiver, multiplying by cos(ω_c t) + integrating recovers I cleanly while sine cross-terms integrate to zero—and multiplying by −sin(ω_c t) isolates Q identically! Therefore QPSK behaves simply as two completely decoupled BPSK streams running side-by-side at half symbol rate (T_s = 2 T_b). With symbol energy E_s = 2 E_b, each symbol sits at (±√E_b, ±√E_b), preserving exact BPSK bit distance d_min = 2 √E_b while doubling bits/s/Hz!",
        assumptions: "Coherent phase-locked local oscillator at receiver with zero I/Q phase imbalance.",
      },
      {
        heading: "180° Carrier Ambiguity, OQPSK, and π/4-DQPSK",
        body: "Because squaring/Costas-loop carrier recovery locks equally well to +cos(ω_c t) or −cos(ω_c t) (180° phase flip!), raw BPSK can invert every decoded bit unless resolved by a known preamble sync header or Differential encoding (DBPSK: encode bit '1' as a 180° phase flip relative to the previous bit!). Meanwhile, standard QPSK can flip both I and Q together across origin (180° jump), dipping RF envelope momentarily to 0 V and causing spectral regrowth in nonlinear PAs. Delaying Q by half a symbol T_s/2 = T_b forms Offset-QPSK (OQPSK), restricting jumps to ±90° so the envelope never touches zero!",
      },
    ],
    diagram: {
      kind: "comm-iq",
      caption: "Figure 5.1 — Antipodal BPSK vs. Gray-coded QPSK 2D I/Q constellation showing E_s = 2 E_b and constant d_min = 2√E_b.",
    },
    equations: [
      {
        label: "QPSK Complex Passband Signal, Energy & Gray Distance",
        latex: "s(t) = I_n\\cos(\\omega_c t) - Q_n\\sin(\\omega_c t), \\qquad E_s = 2 E_b, \\qquad d_{\\min,\\text{QPSK}} = \\sqrt{2 E_s} = 2\\sqrt{E_b}",
        variables: [
          { symbol: "I_n, Q_n", meaning: "In-phase and Quadrature bipolar symbol amplitudes (±√E_b)", unit: "√J" },
          { symbol: "E_s, E_b", meaning: "Symbol energy and per-bit energy", unit: "J" },
          { symbol: "d_{\\min}", meaning: "Minimum distance between adjacent constellation points", unit: "√J" },
        ],
      },
    ],
    derivationSteps: [
      "Compute QPSK symbol rate R_s = R_b / 2 = 50.0 Mbps / 2 = 25.0 Mbaud.",
      "Verify symbol energy E_s = (±√E_b)² + (±√E_b)² = 2 E_b.",
      "Evaluate distance between adjacent corners (+√E_b, +√E_b) and (−√E_b, +√E_b): d_min = 2√E_b (matching BPSK!).",
    ],
    workedExample: {
      title: "50 Mbps QPSK Baud Rate, Constellation Geometry & Distance Check",
      given: "Transmit R_b = 50.0 Mbps over Gray-coded QPSK with average bit energy E_b = 1.00 pJ (10⁻¹² J) using RRC pulse shaping α = 0.25.",
      required: "Symbol baud rate R_s (Mbaud), symbol energy E_s (pJ), adjacent point spacing d_min, and passband RF bandwidth BW_RF (MHz).",
      formulaLatex: "R_s = \\frac{50.0}{2}, \\qquad E_s = 2 E_b, \\qquad d_{\\min} = 2\\sqrt{E_b}, \\qquad BW_{\\text{RF}} = R_s(1 + 0.25)",
      substitution: "R_s = 25.0 Mbaud;  E_s = 2(1.00 pJ);  d_min = 2 √(1.00×10⁻¹²);  BW_RF = 25.0 × 1.25",
      calculation: "R_s = 25.0 Mbaud;  E_s = 2.00 pJ;  d_min = 2.00×10⁻⁶ √J;  BW_RF = 31.25 MHz (vs. 62.5 MHz for BPSK!)",
      finalAnswer: "R_s = 25.0 Mbaud,  E_s = 2.00 pJ,  BW_RF = 31.25 MHz (2× spectral gain at identical BER/bit)",
      interpretation:
        "QPSK halves required spectrum cleanly from 62.5 MHz down to 31.25 MHz while preserving BPSK's optimal per-bit noise margin (requiring zero extra transmitter Watts at fixed bit rate!).",
    },
    applications: [
      "ZigBee / IEEE 802.15.4 2.4 GHz IoT radios use OQPSK with half-sine pulses (mathematically identical to MSK!) for constant-envelope low-cost transmitters.",
      "Why stop at QPSK? Packing >2 bits/sym forces points closer together or off the constant-amplitude circle—entering QAM in Chapter 6!",
    ],
    commonMistakes: [
      "Confusing Symbol Error Rate (SER) with Bit Error Rate (BER): at fixed E_b/N_0, QPSK has ~2× higher SYMBOL error probability than BPSK (two orthogonal axes can fail!) yet IDENTICAL BIT error probability per bit thanks to Gray coding!",
      "Mapping QPSK bits sequentially around the circle (`00, 01, 10, 11` instead of Gray `00, 01, 11, 10`), causing 2 bit flips whenever noise crosses between `01` and `10`!",
    ],
    summary: [
      "BPSK uses antipodal 180° phase flips for peak binary noise immunity; QPSK places two orthogonal BPSK channels on cos/sin to double bandwidth efficiency free of E_b/N_0 penalty.",
      "Gray coding restricts nearest-neighbor errors to single bit flips, while OQPSK avoids 180° envelope-zero dips.",
    ],
    knowledgeCheck: [
      {
        id: "comm-ch5-q1",
        type: "conceptual",
        prompt: "At identical E_b/N_0 in AWGN, how does Gray-coded QPSK Bit Error Rate (BER) compare to BPSK BER?",
        options: [
          "Identical! (Each I/Q bit stream sees exact BPSK SNR per bit)",
          "QPSK needs +3 dB more power per bit than BPSK",
          "QPSK is 3 dB better than BPSK",
        ],
        correctIndex: 0,
        explanation: "Because I and Q orthogonal carriers don't interfere, QPSK achieves exact BPSK BER per bit in half the RF bandwidth.",
        wrongReason: "Symbol Error Rate (SER) doubles (~2×), while Bit Error Rate (BER) per bit stays identical!",
        chapterRef: "ch-05-bpsk-and-qpsk",
      },
      {
        id: "comm-ch5-q2",
        type: "mcq",
        prompt: "Which 2-bit ordering stepping counter-clockwise around the four QPSK quadrants implements proper GRAY CODING?",
        options: ["00 → 01 → 11 → 10", "00 → 01 → 10 → 11", "00 → 11 → 01 → 10"],
        correctIndex: 0,
        explanation: "Every adjacent neighbor step (including wrap-around 10 → 00) changes strictly ONE bit.",
        wrongReason: "Look at 01 → 10 in straight binary: BOTH bits flip at once!",
        chapterRef: "ch-05-bpsk-and-qpsk",
      },
      {
        id: "comm-ch5-q3",
        type: "conceptual",
        prompt: "How does Offset-QPSK (OQPSK) reduce nonlinear amplifier distortion compared to standard QPSK?",
        options: [
          "Staggers Q stream transitions by T_s/2 (1 bit) so I and Q never invert simultaneously—limiting phase jumps to ±90° and keeping envelope > 0",
          "Drops Q channel completely",
          "Doubles carrier frequency",
        ],
        correctIndex: 0,
        explanation: "Preventing simultaneous (±1, ±1) → (∓1, ∓1) diagonals avoids zero-crossing amplitude dips.",
        wrongReason: "180° transitions drop amplitude momentarily right through zero, slamming PAs across their entire dynamic range.",
        chapterRef: "ch-05-bpsk-and-qpsk",
      },
      {
        id: "comm-ch5-q4",
        type: "numerical",
        prompt: "If a QPSK symbol carries total energy E_s = 12 pJ, what is the energy per transmitted bit E_b?",
        options: ["6.0 pJ", "12.0 pJ", "24.0 pJ"],
        correctIndex: 0,
        explanation: "E_b = E_s / log2(4) = 12 pJ / 2 = 6.0 pJ.",
        wrongReason: "Each QPSK symbol carries 2 bits.",
        chapterRef: "ch-05-bpsk-and-qpsk",
      },
      {
        id: "comm-ch5-q5",
        type: "application",
        prompt: "What simple coding trick resolves 180° carrier lock ambiguity in BPSK receivers without transmitting a continuous pilot tone?",
        options: [
          "Differential encoding (DBPSK: represent bit '1' as a 180° phase flip relative to previous symbol, '0' as no flip)",
          "Increasing amplitude 10×",
          "Adding DC offset",
        ],
        correctIndex: 0,
        explanation: "If the receiver locks inverted by 180°, subtracting consecutive phases cancels the global inversion cleanly (at ~0.5–1 dB SNR cost).",
        wrongReason: "Differential encoding detects phase DIFFERENCES rather than absolute phase polarity.",
        chapterRef: "ch-05-bpsk-and-qpsk",
      },
    ],
    references: [
      "Proakis, J. G., & Salehi, M. Digital Communications.",
      "Sklar, B. Digital Communications: Fundamentals and Applications.",
    ],
    furtherExploration: "Proceed to Chapter 6 to expand 2-D I/Q grids into dense 16-QAM, 64-QAM, and 1024-QAM constellations.",
  },
];
