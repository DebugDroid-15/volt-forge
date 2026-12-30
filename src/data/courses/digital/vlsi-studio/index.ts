import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { VLSI_CHAPTERS_1_TO_4 } from "./chapters-1-to-4";
import { VLSI_CHAPTERS_5_TO_8 } from "./chapters-5-to-8";
import { VLSI_CHAPTERS_9_TO_12 } from "./chapters-9-to-12";

const chapters = [
  ...VLSI_CHAPTERS_1_TO_4,
  ...VLSI_CHAPTERS_5_TO_8,
  ...VLSI_CHAPTERS_9_TO_12,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `vlsi-studio-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_04_VLSI_DESIGN: CourseCurriculum = {
  id: "vlsi-studio",
  code: "LAB-04",
  school: "B",
  schoolName: "Digital & Integrated Systems",
  category: "Digital & Integrated Systems",
  title: "VLSI Design",
  subtitle: "Verilog RTL, Synthesis, Floorplanning & STA",
  description:
    "End-to-end ASIC methodology covering Dennard/post-Dennard scaling, distributed wire delay, Logical Effort sizing, Verilog HDL bit-growth, pipelining, verification coverage, synthesis, floorplanning/IR drop, HPWL P&R, OCV STA, ICG PPA optimization, and DRC/LVS antenna signoff.",
  difficulty: "Intermediate",
  estimatedHours: 8,
  prerequisites: ["digital-logic"],
  badgeTitle: "VLSI PHYSICAL DESIGNER",
  chapters,
  finalAssessment,
};
