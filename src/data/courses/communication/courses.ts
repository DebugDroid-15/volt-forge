import { buildCourseCurriculum, ChapterBlueprint } from "../courseBuilder";
import { COURSE_06_SIGNALS_SYSTEMS } from "./signals-systems";
import { COURSE_09_RF_MICROWAVE } from "./rf-microwave";
import { COURSE_10_ANTENNA_ENGINEERING } from "./antenna-engineering";
import { COURSE_11_DIGITAL_COMM } from "./digital-comm";
import { COURSE_18_DSP_LAB } from "./dsp-lab";

function makeChapters(
  titles: string[],
  defaultEq: ChapterBlueprint["equation"],
  defaultEx: ChapterBlueprint["example"],
  domainFocus: string
): ChapterBlueprint[] {
  return titles.map((title) => ({
    title,
    focus: `${title} is essential in ${domainFocus}, governing spectral efficiency, impedance, radiation, or noise immunity.`,
    equation: defaultEq,
    example: { ...defaultEx, title: `${title} Calculation` },
    mistake: `Ignoring Nyquist bandwidth limits, dB/linear conversions, or impedance phase in ${title}.`,
    question: {
      prompt: `What role does ${title} play in ${domainFocus}?`,
      options: [
        `It characterizes signal spectra, wave propagation, or error performance in ${domainFocus}`,
        "It replaces the need for antennas and transmission lines",
        "It only applies to DC battery circuits",
      ],
      correctIndex: 0,
      explanation: `${title} is fundamental to analyzing and optimizing ${domainFocus}.`,
      wrongReason: `Review Sections 3 and 4 for the mathematical role of ${title}.`,
    },
  }));
}

export const COURSE_06 = buildCourseCurriculum({
  id: "signals-systems",
  code: "LAB-06",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Signals and Systems",
  subtitle: "LTI Systems, Fourier Analysis, Sampling & Modulation",
  description:
    "Signal classification, LTI convolution, Fourier series/transform, Nyquist sampling and aliasing, AM/FM modulation, and noise filtering.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: ["analog-circuit"],
  badgeTitle: "SIGNALS & FOURIER ANALYST",
  diagramKind: "signals-fft",
  chapters: makeChapters(
    [
      "Classification of Signals",
      "Continuous and Discrete-Time Systems",
      "Elementary Signals and Signal Operations",
      "Linear Time-Invariant Systems",
      "Convolution and Impulse Response",
      "Fourier Series",
      "Fourier Transform",
      "Sampling and Aliasing",
      "Amplitude and Frequency Modulation",
      "Noise, Filtering and Signal Recovery",
    ],
    {
      label: "Nyquist Sampling Theorem",
      latex: "f_s \\ge 2 f_{max}, \\quad f_{alias} = |f - k f_s|",
      variables: [
        { symbol: "f_s", meaning: "Sampling frequency", unit: "Hz" },
        { symbol: "f_max", meaning: "Highest baseband signal frequency", unit: "Hz" },
      ],
    },
    {
      title: "Nyquist Rate Check",
      given: "Baseband signal f_max = 14 Hz, sampling rate fs = 22 Hz.",
      required: "Determine if aliasing occurs and find alias frequency.",
      formulaLatex: "f_{Nyquist} = 2 \\times 14 = 28\\text{ Hz}",
      substitution: "f_alias = |14 - 1 × 22|",
      calculation: "8 Hz (since 22 Hz < 28 Hz)",
      finalAnswer: "Aliased at 8 Hz",
      interpretation: "Sampling below 28 Hz folds the 14 Hz tone down to an apparent 8 Hz signal.",
    },
    "signals, Fourier transforms, and modulation"
  ),
});

export const COURSE_09 = buildCourseCurriculum({
  id: "rf-microwave",
  code: "LAB-09",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "RF & Microwave Engineering",
  subtitle: "Transmission Lines, Smith Charts & S-Parameters",
  description:
    "Microwave wave propagation, transmission line theory, reflection coefficient, VSWR, Smith chart matching, quarter-wave transformers, S-parameters, and resonators.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: ["signals-systems"],
  badgeTitle: "RF & MICROWAVE ENGINEER",
  diagramKind: "rf-smith",
  chapters: makeChapters(
    [
      "RF and Microwave Fundamentals",
      "Electromagnetic Wave Propagation",
      "Transmission Line Theory",
      "Characteristic Impedance",
      "Reflection Coefficient and VSWR",
      "Smith Chart Construction and Applications",
      "Impedance Matching and Quarter-Wave Transformers",
      "S-Parameters and Network Analysis",
      "Waveguides and Microwave Resonators",
      "RF Measurement and Practical Applications",
    ],
    {
      label: "Reflection Coefficient & VSWR",
      latex: "\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\quad \\text{VSWR} = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|}",
      variables: [
        { symbol: "Γ", meaning: "Complex reflection coefficient", unit: "dimensionless" },
        { symbol: "Z_L, Z_0", meaning: "Load and characteristic impedance", unit: "Ω" },
      ],
    },
    {
      title: "Quarter-Wave Matching Line",
      given: "Z0 = 50 Ω, real load RL = 100 Ω.",
      required: "Required quarter-wave transformer impedance Z_match.",
      formulaLatex: "Z_{match} = \\sqrt{Z_0 \\cdot R_L}",
      substitution: "Z_match = √(50 × 100)",
      calculation: "√5000 = 70.71 Ω",
      finalAnswer: "70.71 Ω",
      interpretation: "A λ/4 line of 70.71 Ω transforms a 100 Ω load cleanly to 50 Ω at the design frequency.",
    },
    "RF and microwave transmission networks"
  ),
});

export const COURSE_10 = buildCourseCurriculum({
  id: "antenna-engineering",
  code: "LAB-10",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Antenna Engineering",
  subtitle: "Dipoles, Yagi-Uda Arrays, Patch Antennas & S11",
  description:
    "Radiation mechanisms, far-field patterns, polarization, half-wave dipoles, monopoles, Yagi-Uda arrays, microstrip patch antennas, gain, and S11 matching.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["rf-microwave"],
  badgeTitle: "ANTENNA & RADIATION ENGINEER",
  diagramKind: "antenna-lobe",
  chapters: makeChapters(
    [
      "Antenna Fundamentals",
      "Radiation Mechanisms and Electromagnetic Theory",
      "Radiation Patterns and Polarization",
      "Dipole Antennas",
      "Monopole Antennas",
      "Yagi-Uda Antennas",
      "Microstrip Patch Antennas",
      "Antenna Gain and Directivity",
      "Input Impedance and S11",
      "Antenna Arrays and Applications",
    ],
    {
      label: "Half-Wave Dipole Length & Gain",
      latex: "L = \\frac{\\lambda}{2} = \\frac{c}{2 f}, \\quad G_{dBi} = 10 \\log_{10}(\\eta_{rad} D)",
      variables: [
        { symbol: "L", meaning: "Resonant dipole physical length", unit: "m" },
        { symbol: "D, G_dBi", meaning: "Directivity and isotropic gain", unit: "ratio, dBi" },
      ],
    },
    {
      title: "2.4 GHz Half-Wave Dipole",
      given: "Frequency f = 2.4 GHz, c = 3 × 10^8 m/s.",
      required: "Free-space half-wavelength L.",
      formulaLatex: "L = \\frac{3\\times 10^8}{2 \\times 2.4\\times 10^9}",
      substitution: "L = 0.125 m / 2",
      calculation: "0.0625 m = 6.25 cm",
      finalAnswer: "6.25 cm",
      interpretation: "Resonant antenna dimensions scale inversely with operating frequency.",
    },
    "antenna radiation and array design"
  ),
});

export const COURSE_11 = buildCourseCurriculum({
  id: "digital-comm",
  code: "LAB-11",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Digital Communication Systems",
  subtitle: "ASK, FSK, PSK, QAM, Constellations & AWGN BER",
  description:
    "Baseband/passband modulation, ASK, FSK, BPSK, QPSK, 16-QAM constellation diagrams, AWGN noise channels, and bit-error-rate performance.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["signals-systems"],
  badgeTitle: "DIGITAL COMM ARCHITECT",
  diagramKind: "comm-iq",
  chapters: makeChapters(
    [
      "Digital Communication Fundamentals",
      "Baseband and Passband Transmission",
      "ASK Modulation",
      "FSK Modulation",
      "BPSK and QPSK",
      "Higher-Order QAM",
      "Constellation Diagrams",
      "Noise and AWGN Channels",
      "Probability of Error and BER",
      "Digital Receiver Architecture and Performance",
    ],
    {
      label: "BPSK / QPSK Bit Error Rate",
      latex: "P_b = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)",
      variables: [
        { symbol: "P_b", meaning: "Bit error probability (BER)", unit: "dimensionless" },
        { symbol: "E_b/N_0", meaning: "Bit energy to noise spectral density ratio", unit: "linear" },
      ],
    },
    {
      title: "16-QAM Spectral Efficiency",
      given: "Modulation order M = 16 (16-QAM), symbol rate Rs = 100 kbaud.",
      required: "Bits per symbol k and raw bit rate Rb.",
      formulaLatex: "k = \\log_2(16), \\quad R_b = k \\cdot R_s",
      substitution: "k = 4 bits/symbol, Rb = 4 × 100 kbps",
      calculation: "400 kbps",
      finalAnswer: "4 bits/sym, 400 kbps",
      interpretation: "Higher-order QAM quadruples throughput over BPSK at the cost of tighter noise margin.",
    },
    "digital modulation and AWGN link analysis"
  ),
});

export const COURSE_18 = buildCourseCurriculum({
  id: "dsp-lab",
  code: "LAB-18",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Digital Signal Processing",
  subtitle: "Convolution, Z-Transform, FIR/IIR Filters & SQNR",
  description:
    "Discrete-time LTI systems, convolution, Z-transform, FFT, windowed FIR and recursive IIR filter design, quantization noise, and SQNR.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["signals-systems"],
  badgeTitle: "DSP FILTER ENGINEER",
  diagramKind: "dsp-fir",
  chapters: makeChapters(
    [
      "Introduction to DSP",
      "Discrete-Time Signal Representation",
      "Discrete-Time LTI Systems",
      "Discrete Convolution",
      "Z-Transform Fundamentals",
      "DFT and FFT",
      "FIR Filter Design",
      "IIR Filter Design",
      "Windowing and Quantization",
      "Signal-to-Quantization-Noise Ratio and DSP Applications",
    ],
    {
      label: "FIR Convolution & ADC SQNR",
      latex: "y[n] = \\sum_{k=0}^{M-1} h[k] x[n-k], \\quad \\text{SQNR}_{dB} = 6.02 N + 1.76",
      variables: [
        { symbol: "h[k]", meaning: "FIR filter impulse response coefficients", unit: "dimensionless" },
        { symbol: "N", meaning: "ADC quantization bit depth", unit: "bits" },
      ],
    },
    {
      title: "10-Bit ADC SQNR",
      given: "Quantization resolution N = 10 bits.",
      required: "Theoretical full-scale sinusoidal SQNR (dB).",
      formulaLatex: "\\text{SQNR} = 6.02(10) + 1.76",
      substitution: "60.2 + 1.76",
      calculation: "61.96 dB",
      finalAnswer: "61.96 dB",
      interpretation: "Each additional quantization bit improves dynamic range by ~6 dB.",
    },
    "digital signal processing and filter design"
  ),
});

export const SCHOOL_D_COURSES = [
  COURSE_06_SIGNALS_SYSTEMS,
  COURSE_09_RF_MICROWAVE,
  COURSE_10_ANTENNA_ENGINEERING,
  COURSE_11_DIGITAL_COMM,
  COURSE_18_DSP_LAB,
];
