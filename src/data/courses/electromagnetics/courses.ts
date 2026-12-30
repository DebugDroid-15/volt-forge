import { buildCourseCurriculum, ChapterBlueprint } from "../courseBuilder";

function makeChapters(
  titles: string[],
  defaultEq: ChapterBlueprint["equation"],
  defaultEx: ChapterBlueprint["example"],
  domainFocus: string
): ChapterBlueprint[] {
  return titles.map((title) => ({
    title,
    focus: `${title} provides the mathematical and physical foundation for ${domainFocus}.`,
    equation: defaultEq,
    example: { ...defaultEx, title: `${title} Example` },
    mistake: `Dropping vector directions, sign conventions (e.g. Lenz's law), or feedback phase in ${title}.`,
    question: {
      prompt: `What does ${title} determine in ${domainFocus}?`,
      options: [
        `Field distributions, induced forces, or closed-loop stability in ${domainFocus}`,
        "Only static truth tables for 2-input NAND gates",
        "Photolithography photoresist spin speed",
      ],
      correctIndex: 0,
      explanation: `${title} is a core analytical pillar of ${domainFocus}.`,
      wrongReason: `Review Sections 3 and 4 for how ${title} governs physical behavior.`,
    },
  }));
}

export const COURSE_12 = buildCourseCurriculum({
  id: "electromagnetics",
  code: "LAB-12",
  school: "E",
  schoolName: "Electromagnetics & Automation",
  category: "Electromagnetics & Automation",
  title: "Electromagnetics",
  subtitle: "Coulomb, Gauss, Faraday & Maxwell Plane Waves",
  description:
    "Vector calculus, electrostatics, Gauss's law, dielectrics, magnetostatics, Faraday's law of induction, Maxwell's equations, and TEM plane-wave propagation.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: [],
  badgeTitle: "MAXWELL FIELD SPECIALIST",
  diagramKind: "em-wave",
  chapters: makeChapters(
    [
      "Vector Analysis for Electromagnetics",
      "Electrostatics and Coulomb's Law",
      "Electric Fields and Electric Potential",
      "Gauss's Law",
      "Dielectric Materials and Capacitance",
      "Magnetostatics and Magnetic Fields",
      "Faraday's Law and Electromagnetic Induction",
      "Maxwell's Equations",
      "Electromagnetic Wave Propagation",
      "Plane Waves, Poynting Vector and TEM Waves",
    ],
    {
      label: "Coulomb Field & Faraday Induction",
      latex: "E = \\frac{k Q}{r^2}, \\quad \\mathcal{E} = -N \\frac{d\\Phi_B}{dt}",
      variables: [
        { symbol: "E", meaning: "Electric field magnitude", unit: "V/m" },
        { symbol: "Q", meaning: "Point charge", unit: "C" },
        { symbol: "Φ_B", meaning: "Magnetic flux", unit: "Wb" },
      ],
    },
    {
      title: "Point Charge Electric Field",
      given: "Charge Q = 5 nC, distance r = 0.10 m, k = 8.988 × 10^9 N·m²/C².",
      required: "Electric field magnitude E (V/m).",
      formulaLatex: "E = \\frac{8.988\\times 10^9 \\times 5\\times 10^{-9}}{0.10^2}",
      substitution: "E = 44.94 / 0.01",
      calculation: "4494 V/m",
      finalAnswer: "4494 V/m",
      interpretation: "Electrostatic field strength falls off with the inverse square of distance.",
    },
    "electromagnetic field and wave theory"
  ),
});

export const COURSE_14 = buildCourseCurriculum({
  id: "control-systems",
  code: "LAB-14",
  school: "E",
  schoolName: "Electromagnetics & Automation",
  category: "Electromagnetics & Automation",
  title: "Control Systems",
  subtitle: "Transfer Functions, PID Tuning & Stability",
  description:
    "Dynamic system modeling, Laplace transfer functions, 1st/2nd-order step response, Routh-Hurwitz stability, Root Locus, Bode margins, and PID control.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: ["analog-circuit"],
  badgeTitle: "CONTROL & AUTOMATION ENGINEER",
  diagramKind: "control-pid",
  chapters: makeChapters(
    [
      "Introduction to Control Engineering",
      "Mathematical Modelling of Dynamic Systems",
      "Transfer Functions and Block Diagrams",
      "First- and Second-Order Systems",
      "Time-Domain Response and Transient Specifications",
      "Stability and Routh-Hurwitz Criterion",
      "Root Locus",
      "Frequency Response and Bode Plots",
      "PID Controllers and Tuning",
      "Phase Margin, Gain Margin and Closed-Loop Performance",
    ],
    {
      label: "PID Control Law & Damping Ratio",
      latex: "u(t) = K_p e(t) + K_i \\int_0^t e(\\tau)\\,d\\tau + K_d \\frac{de(t)}{dt}",
      variables: [
        { symbol: "e(t)", meaning: "Tracking error (setpoint - output)", unit: "unit" },
        { symbol: "K_p, K_i, K_d", meaning: "Proportional, integral, derivative gains", unit: "controller units" },
      ],
    },
    {
      title: "Second-Order Percent Overshoot",
      given: "Effective closed-loop damping ratio ζ = 0.59.",
      required: "Estimated step-response percent overshoot (%OS).",
      formulaLatex: "\\%OS = 100 \\exp\\left(\\frac{-\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}\\right)",
      substitution: "%OS = 100 × exp(-0.59π / 0.8074)",
      calculation: "100 × exp(-2.295) = 10.1%",
      finalAnswer: "10.1%",
      interpretation: "Increasing derivative gain Kd raises effective damping ζ and suppresses overshoot.",
    },
    "feedback control and stability analysis"
  ),
});

import { COURSE_12_ELECTROMAGNETICS } from "./electromagnetics";
import { COURSE_14_CONTROL_SYSTEMS } from "./control-systems";

export const SCHOOL_E_COURSES = [COURSE_12_ELECTROMAGNETICS, COURSE_14_CONTROL_SYSTEMS];
