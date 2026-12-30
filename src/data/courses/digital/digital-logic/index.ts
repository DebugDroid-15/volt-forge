import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { DIGITAL_LOGIC_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { DIGITAL_LOGIC_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...DIGITAL_LOGIC_CHAPTERS_1_TO_5,
  ...DIGITAL_LOGIC_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `digital-logic-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_03_DIGITAL_LOGIC: CourseCurriculum = {
  id: "digital-logic",
  code: "LAB-03",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "Digital Logic Design",
  subtitle: "Boolean Algebra, Combinational & Sequential Logic",
  description:
    "Binary arithmetic, two's complement, switching algebra, universal NAND/NOR gates, Karnaugh minimization, combinational hazards, Carry-Lookahead adders, decoders, synchronous timing, FSMs, and metastability MTBF.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: [],
  badgeTitle: "DIGITAL LOGIC ARCHITECT",
  chapters,
  finalAssessment,
};
