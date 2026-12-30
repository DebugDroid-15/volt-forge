import { buildCourseCurriculum, ChapterBlueprint } from "../courseBuilder";
import { COURSE_01_SILICON_FOUNDRY } from "./silicon-foundry";
import { COURSE_02_DEVICE_PHYSICS } from "./device-physics";
import { COURSE_15_MEMS_ENGINEERING } from "./mems-engineering";
import { COURSE_16_PHOTONICS_OPTO } from "./photonics-opto";
import { COURSE_19_QUANTUM_ELECTRONICS } from "./quantum-electronics";
import { COURSE_20_IC_TESTING } from "./ic-testing";

function makeChapters(
  titles: string[],
  defaultEq: ChapterBlueprint["equation"],
  defaultEx: ChapterBlueprint["example"],
  domainFocus: string
): ChapterBlueprint[] {
  return titles.map((title, i) => ({
    title,
    focus: `${title} governs a critical stage of ${domainFocus}, linking atomic/microscale structure to macroscopic device metrics.`,
    equation: defaultEq,
    example: { ...defaultEx, title: `${title} Calculation` },
    mistake: `Neglecting temperature, process variation, or unit scaling when analyzing ${title}.`,
    question: {
      prompt: `Which physical principle is central to ${title}?`,
      options: [
        `${title} directly controls material/device boundary conditions in ${domainFocus}`,
        `${title} is purely cosmetic and has no electrical impact`,
        `${title} only occurs above 5000 K`,
      ],
      correctIndex: i % 1 === 0 ? 0 : 0,
      explanation: `${title} directly governs physical structure and electrical characteristics in ${domainFocus}.`,
      wrongReason: `Review the physical role of ${title} in Section 3 and 4.`,
    },
  }));
}

export const COURSE_01 = buildCourseCurriculum({
  id: "silicon-foundry",
  code: "LAB-01",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Silicon Foundry",
  subtitle: "Semiconductor Manufacturing & CMOS Process Flow",
  description:
    "Comprehensive planar CMOS fabrication textbook covering crystal growth, RCA cleaning, thermal oxidation, CVD/PVD, photolithography, RIE etching, ion implantation, and metallization.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: [],
  badgeTitle: "MASTER OF SILICON FABRICATION",
  diagramKind: "wafer-stack",
  chapters: makeChapters(
    [
      "Introduction to Semiconductor Manufacturing",
      "Silicon Crystal Structure and Wafer Preparation",
      "Wafer Cleaning and Surface Preparation",
      "Thermal Oxidation",
      "Thin Film Deposition",
      "Photoresist and Photolithography",
      "Etching Technologies",
      "Doping and Ion Implantation",
      "Metallization and Interconnects",
      "Complete Semiconductor Fabrication Flow",
    ],
    {
      label: "Simplified Deal-Grove Thermal Oxidation",
      latex: "t_{ox} \\approx 4.2 \\sqrt{t_{min}} \\cdot \\exp\\left(\\frac{T - 800}{140}\\right)",
      variables: [
        { symbol: "t_ox", meaning: "Grown silicon dioxide thickness", unit: "nm" },
        { symbol: "t_min", meaning: "Oxidation furnace duration", unit: "min" },
        { symbol: "T", meaning: "Furnace temperature", unit: "°C" },
      ],
    },
    {
      title: "Gate Oxide Growth",
      given: "Furnace T = 1000 °C, duration t_min = 25 min.",
      required: "Estimated thermal SiO2 thickness t_ox (nm).",
      formulaLatex: "t_{ox} = 4.2 \\sqrt{25} \\cdot \\exp((1000 - 800)/140)",
      substitution: "t_ox = 4.2 × 5 × exp(1.4286)",
      calculation: "21 × 4.173 = 87.6 nm",
      finalAnswer: "87.6 nm",
      interpretation: "Higher temperature exponentially accelerates oxidant diffusion through the growing SiO2 layer.",
    },
    "planar CMOS wafer fabrication"
  ),
});

export const COURSE_02 = buildCourseCurriculum({
  id: "device-physics",
  code: "LAB-02",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Semiconductor Device Physics",
  subtitle: "Carrier Transport, PN Junctions & MOSFETs",
  description:
    "Rigorous treatment of energy bands, Fermi levels, drift-diffusion transport, PN junction depletion, MOS capacitors, and Square-Law NMOS/PMOS transistor physics.",
  difficulty: "Intermediate",
  estimatedHours: 8,
  prerequisites: ["silicon-foundry"],
  badgeTitle: "SEMICONDUCTOR DEVICE PHYSICIST",
  diagramKind: "mosfet-band",
  chapters: makeChapters(
    [
      "Semiconductor Fundamentals",
      "Energy Bands and Charge Carriers",
      "Intrinsic and Extrinsic Semiconductors",
      "Carrier Concentration and Fermi Level",
      "Drift, Diffusion and Carrier Transport",
      "PN Junction Formation and Depletion Region",
      "Diode Characteristics and Applications",
      "MOS Capacitors and Threshold Voltage",
      "NMOS and PMOS Transistor Physics",
      "MOSFET Current-Voltage Characteristics",
      "Channel Length Modulation and Short-Channel Effects",
      "CMOS Technology and Device Applications",
    ],
    {
      label: "MOSFET Saturation Drain Current",
      latex: "I_D = \\frac{1}{2} \\mu_n C_{ox} \\frac{W}{L} (V_{GS} - V_{th})^2 (1 + \\lambda V_{DS})",
      variables: [
        { symbol: "I_D", meaning: "Drain current", unit: "A" },
        { symbol: "C_ox", meaning: "Gate oxide capacitance per unit area", unit: "F/m²" },
        { symbol: "W/L", meaning: "Channel width-to-length aspect ratio", unit: "dimensionless" },
        { symbol: "V_GS, V_th", meaning: "Gate-source and threshold voltages", unit: "V" },
      ],
    },
    {
      title: "NMOS Saturation Current",
      given: "μn·Cox = 200 µA/V², W/L = 10, VGS = 2.5 V, Vth = 0.7 V, λ = 0.",
      required: "Drain current ID in saturation.",
      formulaLatex: "I_D = 0.5 \\times 200\\,\\mu\\text{A/V}^2 \\times 10 \\times (2.5 - 0.7)^2",
      substitution: "ID = 1000 µA × (1.8)²",
      calculation: "1000 µA × 3.24 = 3240 µA = 3.24 mA",
      finalAnswer: "3.24 mA",
      interpretation: "Overdrive voltage (VGS - Vth) quadratically controls saturation drain current.",
    },
    "semiconductor carrier and MOSFET physics"
  ),
});

export const COURSE_15 = buildCourseCurriculum({
  id: "mems-engineering",
  code: "LAB-15",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "MEMS Engineering",
  subtitle: "Microcantilevers, Electrostatic Actuation & Sensors",
  description:
    "Surface and bulk micromachining, microscale mechanics, Euler-Bernoulli cantilever resonance, electrostatic pull-in, and capacitive inertial sensors.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["silicon-foundry"],
  badgeTitle: "MEMS MICROSYSTEMS ENGINEER",
  diagramKind: "mems-beam",
  chapters: makeChapters(
    [
      "Introduction to MEMS and Microsystems",
      "Microfabrication Technologies",
      "Bulk and Surface Micromachining",
      "Mechanical Properties at Microscale",
      "Microcantilever Mechanics",
      "Resonant Frequency and Damping",
      "Electrostatic Actuation and Pull-In Voltage",
      "Capacitive Accelerometer Architecture",
      "MEMS Gyroscopes and Inertial Sensing",
      "MEMS Packaging, Calibration and Applications",
    ],
    {
      label: "Cantilever First-Mode Resonant Frequency",
      latex: "f_0 = \\frac{1.875^2}{2\\pi} \\frac{t}{L^2} \\sqrt{\\frac{E}{12\\rho}}",
      variables: [
        { symbol: "f_0", meaning: "Fundamental resonant frequency", unit: "Hz" },
        { symbol: "t, L", meaning: "Beam thickness and length", unit: "m" },
        { symbol: "E, ρ", meaning: "Silicon Young's modulus and density", unit: "Pa, kg/m³" },
      ],
    },
    {
      title: "Silicon Microcantilever Resonance",
      given: "L = 100 µm, t = 2 µm, E = 169 GPa, ρ = 2329 kg/m³.",
      required: "First-mode resonant frequency f0.",
      formulaLatex: "f_0 = 0.5596 \\times \\frac{2\\times 10^{-6}}{(10^{-4})^2} \\sqrt{\\frac{169\\times 10^9}{12\\times 2329}}",
      substitution: "f0 = 111.92 × 2459 Hz",
      calculation: "≈ 275.2 kHz",
      finalAnswer: "275.2 kHz",
      interpretation: "Resonant frequency scales inversely with L², making microscale beams naturally fast.",
    },
    "MEMS microscale mechanics and sensing"
  ),
});

export const COURSE_16 = buildCourseCurriculum({
  id: "photonics-opto",
  code: "LAB-16",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Photonics & Optoelectronics",
  subtitle: "LEDs, Laser Diodes, Photodetectors & Waveguides",
  description:
    "Optical transitions in direct-bandgap semiconductors, electroluminescence, laser population inversion, PIN/APD photodetectors, and dielectric waveguides.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["device-physics"],
  badgeTitle: "PHOTONICS & OPTO SPECIALIST",
  diagramKind: "photonics-wg",
  chapters: makeChapters(
    [
      "Fundamentals of Optoelectronics",
      "Semiconductor Energy Bands and Optical Transitions",
      "Photon Emission and Absorption",
      "LEDs and Electroluminescence",
      "Laser Diode Physics",
      "Optical Gain and Population Inversion",
      "Photodiodes and Photodetection",
      "PIN and Avalanche Photodiodes",
      "Optical Waveguides and Light Confinement",
      "Optical Communication Components and Applications",
    ],
    {
      label: "Bandgap-Wavelength & Numerical Aperture",
      latex: "\\lambda\\,(\\text{nm}) \\approx \\frac{1240}{E_g\\,(\\text{eV})}, \\quad \\text{NA} = \\sqrt{n_1^2 - n_2^2}",
      variables: [
        { symbol: "λ", meaning: "Peak emission wavelength", unit: "nm" },
        { symbol: "E_g", meaning: "Semiconductor bandgap energy", unit: "eV" },
        { symbol: "n_1, n_2", meaning: "Core and cladding refractive indices", unit: "dimensionless" },
      ],
    },
    {
      title: "LED Emission Wavelength",
      given: "GaN-based LED bandgap Eg = 2.60 eV.",
      required: "Peak emission wavelength λ (nm).",
      formulaLatex: "\\lambda = 1240 / 2.60",
      substitution: "λ = 1240 / 2.60",
      calculation: "476.9 nm",
      finalAnswer: "476.9 nm (Blue)",
      interpretation: "Wider direct bandgaps produce higher-energy, shorter-wavelength blue/UV photons.",
    },
    "semiconductor optoelectronics and waveguides"
  ),
});

export const COURSE_19 = buildCourseCurriculum({
  id: "quantum-electronics",
  code: "LAB-19",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Quantum Electronics",
  subtitle: "Quantum Wells, Tunneling & Nanoscale Transport",
  description:
    "Wave-particle duality, Schrödinger equation, quantum confinement in 1D/2D/3D, WKB barrier tunneling, density of states, and resonant tunneling devices.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["device-physics"],
  badgeTitle: "QUANTUM ELECTRONICS SCHOLAR",
  diagramKind: "quantum-well",
  chapters: makeChapters(
    [
      "Introduction to Quantum Electronics",
      "Wave-Particle Duality and Schrödinger Equation",
      "Quantum States and Potential Wells",
      "Quantum Confinement and Quantum Wells",
      "Energy Quantization",
      "Quantum Tunnelling",
      "WKB Approximation",
      "Density of States in Different Dimensions",
      "Quantum Transport and Nanoscale Devices",
      "Quantum Electronic Device Applications",
    ],
    {
      label: "1D Quantum Well Eigenvalues & WKB Tunneling",
      latex: "E_n = \\frac{h^2 n^2}{8 m^* L^2}, \\quad T(E) \\approx \\exp\\left(-2 b \\frac{\\sqrt{2 m^* (V_0 - E)}}{\\hbar}\\right)",
      variables: [
        { symbol: "E_n", meaning: "nth quantized subband energy", unit: "J (or eV)" },
        { symbol: "L", meaning: "Quantum well width", unit: "m (or nm)" },
        { symbol: "T(E)", meaning: "Barrier tunneling probability", unit: "dimensionless" },
      ],
    },
    {
      title: "Quantum Well Ground State",
      given: "GaAs well L = 3.0 nm (educational coefficient 5.61 eV·nm²).",
      required: "Ground-state confinement energy E1 (eV).",
      formulaLatex: "E_1 = 5.61 / 3.0^2",
      substitution: "E1 = 5.61 / 9.0",
      calculation: "0.623 eV",
      finalAnswer: "0.623 eV",
      interpretation: "Strong nanoscale confinement (< 5 nm) significantly elevates subband energies.",
    },
    "quantum confinement and barrier tunneling"
  ),
});

export const COURSE_20 = buildCourseCurriculum({
  id: "ic-testing",
  code: "LAB-20",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "IC Testing & Reliability",
  subtitle: "Wafer Probing, IDDQ, Yield & Electromigration",
  description:
    "Wafer-level probe testing, I-V & IDDQ leakage screening, speed binning, burn-in accelerated testing, and Black's equation electromigration lifetime modeling.",
  difficulty: "Advanced",
  estimatedHours: 6,
  prerequisites: ["silicon-foundry", "device-physics"],
  badgeTitle: "RELIABILITY & TEST ARCHITECT",
  diagramKind: "ic-yield",
  chapters: makeChapters(
    [
      "Introduction to Semiconductor Testing",
      "Wafer-Level Testing and Probe Stations",
      "Electrical Characterization and I-V Testing",
      "Quiescent Current Testing and IDDQ",
      "Fault Models and Defect Detection",
      "Production Testing and Binning",
      "Burn-In and Accelerated Life Testing",
      "Electromigration and Black's Equation",
      "Mean Time to Failure and Reliability Models",
      "Thermal Stress, Failure Mechanisms and Quality Assurance",
    ],
    {
      label: "Poisson Yield & Black's Electromigration Law",
      latex: "Y = \\exp(-D_0 A), \\quad \\text{MTTF} = A_{em} J^{-n} \\exp\\left(\\frac{E_a}{k_B T}\\right)",
      variables: [
        { symbol: "Y", meaning: "Wafer die yield fraction", unit: "dimensionless" },
        { symbol: "D_0, A", meaning: "Defect density and die area", unit: "cm⁻², cm²" },
        { symbol: "J, T", meaning: "Current density and temperature", unit: "A/cm², K" },
      ],
    },
    {
      title: "Wafer Die Yield Estimate",
      given: "Defect density D0 = 0.15 /cm², die area A = 1.0 cm².",
      required: "Estimated Poisson wafer yield Y (%).",
      formulaLatex: "Y = \\exp(-0.15 \\times 1.0)",
      substitution: "Y = exp(-0.15)",
      calculation: "0.8607 = 86.1%",
      finalAnswer: "86.1%",
      interpretation: "Reducing defect density or splitting large dies into chiplets dramatically boosts yield.",
    },
    "post-silicon testing and reliability engineering"
  ),
});

export const SCHOOL_A_COURSES = [
  COURSE_01_SILICON_FOUNDRY,
  COURSE_02_DEVICE_PHYSICS,
  COURSE_15_MEMS_ENGINEERING,
  COURSE_16_PHOTONICS_OPTO,
  COURSE_19_QUANTUM_ELECTRONICS,
  COURSE_20_IC_TESTING,
];
