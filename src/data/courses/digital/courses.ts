import { buildCourseCurriculum, ChapterBlueprint } from "../courseBuilder";
import { COURSE_03_DIGITAL_LOGIC } from "./digital-logic";
import { COURSE_04_VLSI_DESIGN } from "./vlsi-studio";
import { COURSE_07_MEMORY_ARCHITECTURE } from "./memory-architecture";
import { COURSE_08_CHIP_ARCHITECT } from "./chip-architect";

function makeChapters(
  titles: string[],
  defaultEq: ChapterBlueprint["equation"],
  defaultEx: ChapterBlueprint["example"],
  domainFocus: string
): ChapterBlueprint[] {
  return titles.map((title) => ({
    title,
    focus: `${title} is a core pillar of ${domainFocus}, bridging Boolean/RTL abstractions to physical silicon.`,
    equation: defaultEq,
    example: { ...defaultEx, title: `${title} Example` },
    mistake: `Overlooking timing constraints, fanout loading, or bit-width alignment in ${title}.`,
    question: {
      prompt: `Why is ${title} essential in ${domainFocus}?`,
      options: [
        `It ensures deterministic logic/timing behavior in ${domainFocus}`,
        "It eliminates the need for power supplies",
        "It only applies to analog audio amplifiers",
      ],
      correctIndex: 0,
      explanation: `${title} directly governs correctness, timing, or PPA in ${domainFocus}.`,
      wrongReason: `Review Sections 3 and 4 for the role of ${title}.`,
    },
  }));
}

export const COURSE_03 = buildCourseCurriculum({
  id: "digital-logic",
  code: "LAB-03",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "Digital Logic Design",
  subtitle: "Boolean Algebra, Combinational & Sequential Logic",
  description:
    "Binary number systems, Boolean simplification, K-maps, adders, multiplexers, encoders, flip-flops, counters, and finite state machines.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: [],
  badgeTitle: "DIGITAL LOGIC ARCHITECT",
  diagramKind: "logic-gates",
  chapters: makeChapters(
    [
      "Digital Number Systems",
      "Boolean Algebra and Logic Fundamentals",
      "Logic Gates and Truth Tables",
      "Boolean Simplification and Karnaugh Maps",
      "Combinational Logic Circuits",
      "Adders, Subtractors and Multiplexers",
      "Encoders and Decoders",
      "Sequential Logic and Flip-Flops",
      "Counters, Registers and State Machines",
      "Digital Timing and Logic Implementation",
    ],
    {
      label: "Half Adder & De Morgan Identities",
      latex: "S = A \\oplus B, \\quad C = A \\cdot B, \\quad \\overline{A \\cdot B} = \\bar{A} + \\bar{B}",
      variables: [
        { symbol: "A, B", meaning: "Binary input bits", unit: "logic {0,1}" },
        { symbol: "S, C", meaning: "Sum and Carry outputs", unit: "logic {0,1}" },
      ],
    },
    {
      title: "Binary Half Adder Evaluation",
      given: "Inputs A = 1, B = 1.",
      required: "SUM (S) and CARRY (C).",
      formulaLatex: "S = 1 \\oplus 1, \\quad C = 1 \\cdot 1",
      substitution: "S = 0, C = 1",
      calculation: "Binary 1 + 1 = 10₂",
      finalAnswer: "SUM = 0, CARRY = 1",
      interpretation: "XOR computes modulo-2 sum while AND detects arithmetic overflow into the carry bit.",
    },
    "digital logic design"
  ),
});

export const COURSE_04 = buildCourseCurriculum({
  id: "vlsi-studio",
  code: "LAB-04",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "VLSI Design",
  subtitle: "Verilog RTL, Synthesis, Floorplanning & STA",
  description:
    "CMOS standard cells, Verilog HDL, functional verification, logic synthesis, floorplanning, placement, routing, static timing analysis, and PPA optimization.",
  difficulty: "Intermediate",
  estimatedHours: 8,
  prerequisites: ["digital-logic"],
  badgeTitle: "VLSI PHYSICAL DESIGNER",
  diagramKind: "vlsi-flow",
  chapters: makeChapters(
    [
      "Introduction to VLSI Technology",
      "CMOS Fabrication and Device Fundamentals",
      "CMOS Logic Design",
      "Verilog HDL Fundamentals",
      "RTL Design and Coding Practices",
      "Functional Verification and Testbenches",
      "Logic Synthesis and Technology Mapping",
      "Floorplanning and Power Planning",
      "Standard Cell Placement and Routing",
      "Static Timing Analysis and Setup/Hold",
      "Power, Performance and Area Optimization",
      "Design Rule Checking and Physical Verification",
    ],
    {
      label: "Static Timing Maximum Frequency",
      latex: "T_{clk} \\ge t_{clk\\to q} + t_{comb} + t_{setup}, \\quad F_{max} = \\frac{1}{T_{crit}}",
      variables: [
        { symbol: "T_crit", meaning: "Critical path delay", unit: "ns" },
        { symbol: "F_max", meaning: "Maximum clock frequency", unit: "MHz / GHz" },
      ],
    },
    {
      title: "Critical Path Frequency",
      given: "Critical path delay T_crit = 2.5 ns.",
      required: "Maximum synchronous clock frequency F_max.",
      formulaLatex: "F_{max} = 1 / (2.5 \\times 10^{-9})",
      substitution: "F_max = 1000 / 2.5 MHz",
      calculation: "400 MHz",
      finalAnswer: "400 MHz",
      interpretation: "Pipelining breaks long combinational paths to raise F_max.",
    },
    "VLSI RTL-to-GDSII physical design"
  ),
});

export const COURSE_07 = buildCourseCurriculum({
  id: "memory-architecture",
  code: "LAB-07",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "Memory Architecture",
  subtitle: "6T SRAM, 1T1C DRAM & Sense Amplifiers",
  description:
    "Memory hierarchies, 6T SRAM cross-coupled latches, 1T1C DRAM trench/stacked capacitors, wordlines, bitlines, sense margins, and refresh cycles.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["digital-logic", "device-physics"],
  badgeTitle: "MEMORY ARRAY ARCHITECT",
  diagramKind: "memory-cell",
  chapters: makeChapters(
    [
      "Introduction to Computer Memory",
      "Memory Hierarchy and Architecture",
      "SRAM Cell Fundamentals",
      "Six-Transistor SRAM Operation",
      "DRAM Cell Fundamentals",
      "One-Transistor One-Capacitor DRAM",
      "Wordlines, Bitlines and Sense Amplifiers",
      "Read and Write Operations",
      "Leakage, Refresh and Retention",
      "Memory Arrays and Design Trade-Offs",
    ],
    {
      label: "DRAM Charge Sharing Voltage Swing",
      latex: "\\Delta V_{BL} = V_{DD} \\frac{C_{cell}}{C_{cell} + C_{BL}} \\cdot \\frac{1}{2}",
      variables: [
        { symbol: "C_cell", meaning: "Storage cell capacitance", unit: "fF" },
        { symbol: "C_BL", meaning: "Bitline parasitic capacitance", unit: "fF" },
        { symbol: "ΔV_BL", meaning: "Sense amplifier input swing", unit: "V" },
      ],
    },
    {
      title: "DRAM Bitline Swing",
      given: "VDD = 1.2 V, C_cell = 30 fF, C_BL = 150 fF.",
      required: "Sense amplifier voltage swing ΔV_BL.",
      formulaLatex: "\\Delta V_{BL} = 1.2 \\times \\frac{30}{30 + 150} \\times 0.5",
      substitution: "1.2 × (30/180) × 0.5",
      calculation: "0.10 V = 100 mV",
      finalAnswer: "100 mV",
      interpretation: "Small bitline swings require sensitive differential sense amplifiers and periodic refresh.",
    },
    "semiconductor memory array design"
  ),
});

export const COURSE_08 = buildCourseCurriculum({
  id: "chip-architect",
  code: "LAB-08",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "Chip Architecture",
  subtitle: "SoC Integration, NoC & PPA Optimization",
  description:
    "System-on-Chip functional block composition, CPU/NPU accelerators, cache coherence, NoC interconnects, power delivery, thermal density, and PPA trade-offs.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["vlsi-studio", "memory-architecture"],
  badgeTitle: "PRINCIPAL SOC ARCHITECT",
  diagramKind: "soc-ppa",
  chapters: makeChapters(
    [
      "Introduction to Integrated System Architecture",
      "Functional Block Design",
      "Processor and Accelerator Architecture",
      "Memory Subsystems and Cache",
      "On-Chip Interconnects and Communication",
      "SoC Integration",
      "Physical Floorplanning",
      "Power Distribution and Thermal Design",
      "Performance and Throughput Analysis",
      "Area, Power and Performance Optimization",
    ],
    {
      label: "SoC Power Density & Compute Efficiency",
      latex: "\\rho_P = \\frac{P_{total}}{A_{die}}, \\quad \\eta_{comp} = \\frac{\\text{Throughput (GOPS)}}{P_{total}\\,(\\text{W})}",
      variables: [
        { symbol: "ρ_P", meaning: "Thermal power density", unit: "W/mm²" },
        { symbol: "A_die", meaning: "Total silicon die area", unit: "mm²" },
        { symbol: "η_comp", meaning: "Energy efficiency", unit: "GOPS/W" },
      ],
    },
    {
      title: "SoC Thermal Power Density",
      given: "Total power = 2.4 W, Die area = 12.0 mm².",
      required: "Power density ρ_P (W/mm²).",
      formulaLatex: "\\rho_P = 2.4 / 12.0",
      substitution: "2.4 / 12.0",
      calculation: "0.20 W/mm²",
      finalAnswer: "0.20 W/mm²",
      interpretation: "Keeping power density below 0.35 W/mm² avoids localized thermal hotspots.",
    },
    "SoC system architecture and PPA optimization"
  ),
});

export const SCHOOL_B_COURSES = [
  COURSE_03_DIGITAL_LOGIC,
  COURSE_04_VLSI_DESIGN,
  COURSE_07_MEMORY_ARCHITECTURE,
  COURSE_08_CHIP_ARCHITECT,
];
