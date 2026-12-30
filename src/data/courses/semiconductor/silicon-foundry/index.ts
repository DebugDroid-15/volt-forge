import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { SILICON_FOUNDRY_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { SILICON_FOUNDRY_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...SILICON_FOUNDRY_CHAPTERS_1_TO_5,
  ...SILICON_FOUNDRY_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `silicon-foundry-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_01_SILICON_FOUNDRY: CourseCurriculum = {
  id: "silicon-foundry",
  code: "LAB-01",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Silicon Foundry",
  subtitle: "Semiconductor Manufacturing & CMOS Process Flow",
  description:
    "Comprehensive planar CMOS fabrication textbook covering crystal growth, RCA cleaning, Deal-Grove thermal oxidation, CVD/PVD deposition, Rayleigh photolithography, RIE etching, ion implantation, metallization, and yield integration.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: [],
  badgeTitle: "MASTER OF SILICON FABRICATION",
  chapters,
  finalAssessment,
};
