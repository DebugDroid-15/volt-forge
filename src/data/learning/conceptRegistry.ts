import { LabId } from "@/types/progression";

export interface ConceptOwnershipRecord {
  conceptId: string;
  concept: string;
  primaryCourse: LabId;
  primaryChapter: number;
  primaryChapterTitle: string;
  downstreamUsers: LabId[];
  ruleNote: string;
}

export const CONCEPT_REGISTRY: ConceptOwnershipRecord[] = [
  {
    conceptId: "CON-FAB-CRYSTAL",
    concept: "Silicon Diamond Cubic Crystal Structure & Miller Indices",
    primaryCourse: "silicon-foundry",
    primaryChapter: 2,
    primaryChapterTitle: "Silicon Crystal Structure and Wafer Preparation",
    downstreamUsers: ["device-physics", "mems-engineering"],
    ruleNote: "Downstream courses reference wafer orientation (100)/(111) without re-deriving diamond-cubic unit cells.",
  },
  {
    conceptId: "CON-FAB-OXIDE",
    concept: "Deal-Grove Thermal Oxidation Kinetics",
    primaryCourse: "silicon-foundry",
    primaryChapter: 4,
    primaryChapterTitle: "Thermal Oxidation",
    downstreamUsers: ["device-physics", "vlsi-studio"],
    ruleNote: "Device Physics uses oxide thickness tox for Cox; full reaction/diffusion kinetics live in LAB-01 Ch.4.",
  },
  {
    conceptId: "CON-FAB-LITHO",
    concept: "Optical Photolithography, Rayleigh Resolution & Depth of Focus",
    primaryCourse: "silicon-foundry",
    primaryChapter: 6,
    primaryChapterTitle: "Photoresist and Photolithography",
    downstreamUsers: ["mems-engineering", "vlsi-studio"],
    ruleNote: "MEMS and VLSI reference minimum feature resolution rather than repeating resist chemistry.",
  },
  {
    conceptId: "CON-SEMI-BANDS",
    concept: "Semiconductor Energy Bands, Fermi-Dirac & Carrier Concentration",
    primaryCourse: "device-physics",
    primaryChapter: 4,
    primaryChapterTitle: "Carrier Concentration and Fermi Level",
    downstreamUsers: ["photonics-opto", "quantum-electronics", "vlsi-studio"],
    ruleNote: "Photonics extends this to optical radiative transitions; Quantum extends to subband confinement.",
  },
  {
    conceptId: "CON-SEMI-TRANSPORT",
    concept: "Drift, Diffusion, Mobility & Einstein Relation",
    primaryCourse: "device-physics",
    primaryChapter: 5,
    primaryChapterTitle: "Drift, Diffusion and Carrier Transport",
    downstreamUsers: ["photonics-opto", "ic-testing"],
    ruleNote: "Canonical drift-diffusion derivation lives exclusively in LAB-02 Ch.5.",
  },
  {
    conceptId: "CON-SEMI-PN",
    concept: "PN Junction Space-Charge Depletion & Built-In Potential",
    primaryCourse: "device-physics",
    primaryChapter: 6,
    primaryChapterTitle: "PN Junction Formation and Depletion Region",
    downstreamUsers: ["photonics-opto", "power-electronics", "memory-architecture"],
    ruleNote: "Later chapters link to LAB-02 Ch.6 for abrupt depletion width derivations.",
  },
  {
    conceptId: "CON-SEMI-VTH",
    concept: "MOS Capacitor Electrostatics & Threshold Voltage",
    primaryCourse: "device-physics",
    primaryChapter: 8,
    primaryChapterTitle: "MOS Capacitors and Threshold Voltage",
    downstreamUsers: ["vlsi-studio", "memory-architecture"],
    ruleNote: "MOSFET I-V (Ch.10) and CMOS Logic (Ch.12) apply Vth without re-deriving surface band bending.",
  },
  {
    conceptId: "CON-DIG-BOOL",
    concept: "Boolean Algebra, De Morgan Laws & Karnaugh Minimization",
    primaryCourse: "digital-logic",
    primaryChapter: 2,
    primaryChapterTitle: "Boolean Algebra and Logic Fundamentals",
    downstreamUsers: ["vlsi-studio", "chip-architect"],
    ruleNote: "VLSI Design focuses on CMOS pull-up/pull-down sizing and STA, not introductory Boolean proofs.",
  },
  {
    conceptId: "CON-ANA-BODE",
    concept: "Transfer Functions, Poles/Zeros & Bode Plots",
    primaryCourse: "analog-circuit",
    primaryChapter: 6,
    primaryChapterTitle: "Frequency Response and Bode Plots",
    downstreamUsers: ["control-systems", "dsp-lab"],
    ruleNote: "Control Systems focuses on loop gain, phase margin, and closed-loop stability.",
  },
  {
    conceptId: "CON-SIG-FOURIER",
    concept: "Fourier Transform & Nyquist Sampling Criterion",
    primaryCourse: "signals-systems",
    primaryChapter: 8,
    primaryChapterTitle: "Sampling and Aliasing",
    downstreamUsers: ["dsp-lab", "digital-comm"],
    ruleNote: "DSP builds on sampling with discrete convolution, Z-transform, and FIR/IIR filter design.",
  },
  {
    conceptId: "CON-EM-MAXWELL",
    concept: "Maxwell Equations & Plane-Wave Propagation",
    primaryCourse: "electromagnetics",
    primaryChapter: 8,
    primaryChapterTitle: "Maxwell's Equations",
    downstreamUsers: ["rf-microwave", "antenna-engineering", "pcb-packaging"],
    ruleNote: "RF and Antenna courses apply Maxwell wave solutions to guided lines and radiating apertures.",
  },
  {
    conceptId: "CON-RF-GAMMA",
    concept: "Transmission-Line Reflection Coefficient, VSWR & Smith Chart",
    primaryCourse: "rf-microwave",
    primaryChapter: 5,
    primaryChapterTitle: "Reflection Coefficient and VSWR",
    downstreamUsers: ["antenna-engineering", "pcb-packaging"],
    ruleNote: "Antenna S11 and PCB microstrip matching apply Gamma and Z0 from LAB-09.",
  },
  {
    conceptId: "CON-CTRL-PID",
    concept: "Closed-Loop PID Control & Stability Margins",
    primaryCourse: "control-systems",
    primaryChapter: 9,
    primaryChapterTitle: "PID Controllers and Tuning",
    downstreamUsers: ["power-electronics", "mems-engineering"],
    ruleNote: "Canonical PID tuning law resides in LAB-14 Ch.9.",
  },
  {
    conceptId: "CON-REL-BLACK",
    concept: "Electromigration & Black's Lifetime Equation",
    primaryCourse: "ic-testing",
    primaryChapter: 8,
    primaryChapterTitle: "Electromigration and Black's Equation",
    downstreamUsers: ["silicon-foundry", "chip-architect"],
    ruleNote: "LAB-01 Ch.9 introduces electromigration qualitatively; quantitative Black's law lives in LAB-20 Ch.8.",
  },
];
