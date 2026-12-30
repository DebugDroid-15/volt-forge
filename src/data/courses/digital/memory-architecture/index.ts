import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { MEMORY_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { MEMORY_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...MEMORY_CHAPTERS_1_TO_5,
  ...MEMORY_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `memory-architecture-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_07_MEMORY_ARCHITECTURE: CourseCurriculum = {
  id: "memory-architecture",
  code: "LAB-07",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "Memory Architecture",
  subtitle: "6T SRAM, 1T1C DRAM & Sense Amplifiers",
  description:
    "2D folded array decoders, multi-level cache AMAT, SRAM butterfly SNM & standby leakage, 6T Read/Write ratio sizing, 3D high-k DRAM capacitors, 1T1C charge sharing & V_PP boosting, latch sense amplifiers, DDR row/column timing, thermal retention/refresh, and SECDED ECC.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["digital-logic", "device-physics"],
  badgeTitle: "MEMORY ARRAY ARCHITECT",
  chapters,
  finalAssessment,
};
