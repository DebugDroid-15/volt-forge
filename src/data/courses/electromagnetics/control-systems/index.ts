import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { CONTROL_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { CONTROL_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...CONTROL_CHAPTERS_1_TO_5,
  ...CONTROL_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `control-systems-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_14_CONTROL_SYSTEMS: CourseCurriculum = {
  id: "control-systems",
  code: "LAB-14",
  school: "E",
  schoolName: "Electromagnetics & Automation",
  category: "Electromagnetics & Automation",
  title: "Control Systems",
  subtitle: "Transfer Functions, Root Locus, Bode, PID & Nyquist Stability",
  description:
    "Feedback control engineering from sensitivity S(s) and dynamic linearization through Mason's gain rule, s-plane transient geometry, Routh-Hurwitz bounds, Root Locus shaping, Bode delay analysis, practical anti-windup PID tuning, and Nyquist gain/phase margins.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: ["analog-circuit"],
  badgeTitle: "CONTROL & AUTOMATION ENGINEER",
  chapters,
  finalAssessment,
};
