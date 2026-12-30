import { buildCourseCurriculum, ChapterBlueprint } from "../courseBuilder";
import { COURSE_05_ANALOG_CIRCUIT } from "./analog-circuit";
import { COURSE_13_POWER_ELECTRONICS } from "./power-electronics";
import { COURSE_17_PCB_PACKAGING } from "./pcb-packaging";

function makeChapters(
  titles: string[],
  defaultEq: ChapterBlueprint["equation"],
  defaultEx: ChapterBlueprint["example"],
  domainFocus: string
): ChapterBlueprint[] {
  return titles.map((title) => ({
    title,
    focus: `${title} underpins ${domainFocus}, connecting passive/active component physics to continuous-time circuit behavior.`,
    equation: defaultEq,
    example: { ...defaultEx, title: `${title} Problem` },
    mistake: `Confusing peak vs RMS values or neglecting reactive phase shifts in ${title}.`,
    question: {
      prompt: `What is the primary engineering purpose of ${title} in ${domainFocus}?`,
      options: [
        `To model and control energy storage, gain, or thermal behavior in ${domainFocus}`,
        "To eliminate all electrical resistance in room-temperature copper",
        "To convert digital bits directly into optical photons without circuits",
      ],
      correctIndex: 0,
      explanation: `${title} governs voltage, current, impedance, or thermal dynamics in ${domainFocus}.`,
      wrongReason: `Review Sections 3 and 4 for the role of ${title}.`,
    },
  }));
}

export const COURSE_05 = buildCourseCurriculum({
  id: "analog-circuit",
  code: "LAB-05",
  school: "C",
  schoolName: "Analog & Electronics",
  category: "Analog & Electronics",
  title: "Analog Circuit Engineering",
  subtitle: "RC/RLC Transients, Resonance & Op-Amps",
  description:
    "Passive R, L, C networks, first-order transients, RLC resonance, Bode magnitude/phase plots, operational amplifiers, and active filters.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: [],
  badgeTitle: "ANALOG CIRCUIT SPECIALIST",
  diagramKind: "analog-rc",
  chapters: makeChapters(
    [
      "Electrical Circuit Fundamentals",
      "Resistors, Capacitors and Inductors",
      "First-Order RC and RL Circuits",
      "Transient Response and Time Constants",
      "RLC Resonance and Damping",
      "Frequency Response and Bode Plots",
      "Operational Amplifier Fundamentals",
      "Inverting and Non-Inverting Amplifiers",
      "Active Filters and Oscillators",
      "Analog Circuit Performance and Applications",
    ],
    {
      label: "RC Cutoff & Series RLC Resonance",
      latex: "f_c = \\frac{1}{2\\pi R C}, \\quad f_0 = \\frac{1}{2\\pi \\sqrt{L C}}",
      variables: [
        { symbol: "f_c", meaning: "-3 dB cutoff frequency", unit: "Hz" },
        { symbol: "f_0", meaning: "Resonant frequency", unit: "Hz" },
        { symbol: "R, L, C", meaning: "Resistance, inductance, capacitance", unit: "Ω, H, F" },
      ],
    },
    {
      title: "RLC Resonant Frequency",
      given: "L = 10 mH, C = 1 µF.",
      required: "Series resonant frequency f0 (Hz).",
      formulaLatex: "f_0 = \\frac{1}{2\\pi \\sqrt{0.01 \\times 10^{-6}}}",
      substitution: "f0 = 1 / (2π × 10^-4)",
      calculation: "1591.5 Hz",
      finalAnswer: "1591.5 Hz",
      interpretation: "At f0, inductive and capacitive reactances cancel, maximizing current through R.",
    },
    "analog circuit analysis"
  ),
});

export const COURSE_13 = buildCourseCurriculum({
  id: "power-electronics",
  code: "LAB-13",
  school: "C",
  schoolName: "Analog & Electronics",
  category: "Analog & Electronics",
  title: "Power Electronics",
  subtitle: "Buck/Boost Converters, PWM & Efficiency",
  description:
    "Power MOSFETs, rectifiers, PWM switching, Buck, Boost, and Buck-Boost DC-DC converters, DC-AC inverters, ripple, switching losses, and thermal design.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: ["analog-circuit"],
  badgeTitle: "POWER SYSTEMS ENGINEER",
  diagramKind: "power-buck",
  chapters: makeChapters(
    [
      "Introduction to Power Electronics",
      "Semiconductor Power Switching Devices",
      "Diode and Controlled Rectifiers",
      "PWM and Switching Fundamentals",
      "Buck Converter Operation",
      "Boost Converter Operation",
      "Buck-Boost Converter",
      "DC-AC Inverters",
      "Ripple, Losses and Efficiency",
      "Thermal Management and Power Converter Design",
    ],
    {
      label: "CCM Buck & Boost Conversion Ratios",
      latex: "V_{out,buck} = D \\cdot V_{in}, \\quad V_{out,boost} = \\frac{V_{in}}{1 - D}",
      variables: [
        { symbol: "D", meaning: "PWM duty cycle (0 < D < 1)", unit: "dimensionless" },
        { symbol: "V_in, V_out", meaning: "Input and regulated output voltages", unit: "V" },
      ],
    },
    {
      title: "Buck Converter Output",
      given: "Vin = 24 V, Duty Cycle D = 0.50 (CCM).",
      required: "Ideal output voltage Vout (V).",
      formulaLatex: "V_{out} = 0.50 \\times 24",
      substitution: "Vout = 0.50 × 24",
      calculation: "12.0 V",
      finalAnswer: "12.0 V",
      interpretation: "The LC output filter averages the switched PWM waveform to produce smooth DC.",
    },
    "switch-mode power conversion"
  ),
});

export const COURSE_17 = buildCourseCurriculum({
  id: "pcb-packaging",
  code: "LAB-17",
  school: "C",
  schoolName: "Analog & Electronics",
  category: "Analog & Electronics",
  title: "PCB & Electronic Packaging",
  subtitle: "Multilayer Stackups, Microstrip Z0 & Thermal Vias",
  description:
    "FR-4 laminate properties, 4/6-layer PCB stackups, vias, microstrip characteristic impedance, signal integrity, thermal vias, and IC package junction temperature.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["analog-circuit"],
  badgeTitle: "PCB & PACKAGING ENGINEER",
  diagramKind: "pcb-stack",
  chapters: makeChapters(
    [
      "PCB Engineering Fundamentals",
      "PCB Materials and FR-4 Properties",
      "Multilayer PCB Stackup",
      "Copper Layers, Vias and Routing",
      "Transmission Lines and Microstrip Impedance",
      "Signal Integrity and Crosstalk",
      "Thermal Vias and Heat Dissipation",
      "Component Packaging and Interconnects",
      "Junction Temperature and Thermal Resistance",
      "PCB Design Verification and Manufacturing",
    ],
    {
      label: "Microstrip Impedance & Thermal Rise",
      latex: "Z_0 \\approx \\frac{87}{\\sqrt{\\varepsilon_r + 1.41}} \\ln\\left(\\frac{5.98 h}{0.8 w + t}\\right), \\quad T_j = T_a + P \\cdot R_{th}",
      variables: [
        { symbol: "Z_0", meaning: "Characteristic trace impedance", unit: "Ω" },
        { symbol: "w, h", meaning: "Trace width and dielectric height", unit: "mm" },
        { symbol: "T_j", meaning: "Package junction temperature", unit: "°C" },
      ],
    },
    {
      title: "Package Junction Temperature",
      given: "Ta = 25 °C, Power P = 2.5 W, Rth = 18 °C/W (with thermal vias).",
      required: "Junction temperature Tj (°C).",
      formulaLatex: "T_j = 25 + 2.5 \\times 18",
      substitution: "Tj = 25 + 45",
      calculation: "70.0 °C",
      finalAnswer: "70.0 °C",
      interpretation: "Adding thermal vias lowers Rth so the package remains safely below thermal limits.",
    },
    "multilayer PCB and electronic packaging"
  ),
});

export const SCHOOL_C_COURSES = [COURSE_05_ANALOG_CIRCUIT, COURSE_13_POWER_ELECTRONICS, COURSE_17_PCB_PACKAGING];
