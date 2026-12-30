import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { CHIP_ARCHITECT_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { CHIP_ARCHITECT_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...CHIP_ARCHITECT_CHAPTERS_1_TO_5,
  ...CHIP_ARCHITECT_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `chip-architect-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_08_CHIP_ARCHITECT: CourseCurriculum = {
  id: "chip-architect",
  code: "LAB-08",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "Chip Architecture",
  subtitle: "SoC Integration, NoC & PPA Optimization",
  description:
    "System-on-Chip composition covering Amdahl heterogeneous speedup, AXI split-transaction Little's Law buffers, systolic NPU GOPS/W, coherent MESI/SLC power filtering, 2D Mesh NoC wormhole latency, chiplet yield recovery, C4 flip-chip bump grids, thermal θ_JA limits, Roofline performance, and DVFS EDP optimization.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["vlsi-studio", "memory-architecture"],
  badgeTitle: "PRINCIPAL SOC ARCHITECT",
  chapters,
  finalAssessment,
};
