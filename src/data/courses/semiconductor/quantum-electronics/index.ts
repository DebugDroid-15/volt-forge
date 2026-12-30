import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { QUANTUM_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { QUANTUM_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...QUANTUM_CHAPTERS_1_TO_5,
  ...QUANTUM_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `quantum-electronics-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_19_QUANTUM_ELECTRONICS: CourseCurriculum = {
  id: "quantum-electronics",
  code: "LAB-19",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Quantum Electronics",
  subtitle: "Quantum Wells, Tunneling & Nanoscale Transport",
  description:
    "Nanoscale quantum electronics covering de Broglie length scales, 1D Schrödinger wavefunctions, infinite/finite potential wells, quantum-well blueshifts & 2DEGs, harmonic & triangular MOS subbands, rectangular barrier tunneling, WKB Fowler-Nordheim flash physics, 3D/2D/1D/0D density of states, Landauer ballistic conductance, and RTD/TFET/SET devices.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["device-physics"],
  badgeTitle: "QUANTUM ELECTRONICS SCHOLAR",
  chapters,
  finalAssessment,
};
