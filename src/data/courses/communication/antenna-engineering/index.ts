import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { ANTENNA_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { ANTENNA_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...ANTENNA_CHAPTERS_1_TO_5,
  ...ANTENNA_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `antenna-engineering-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_10_ANTENNA_ENGINEERING: CourseCurriculum = {
  id: "antenna-engineering",
  code: "LAB-10",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Antenna Engineering",
  subtitle: "Dipoles, Yagi-Uda Arrays, Patch Antennas & S11",
  description:
    "Electromagnetic radiation from Friis link budgets and Fraunhofer far-field limits to polarization matching, half-wave dipoles, ground-plane monopoles, Yagi-Uda beams, inset microstrip patches, Kraus directivity/gain, Chu-Harrington bandwidth bounds, and phased-array beam steering.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["rf-microwave"],
  badgeTitle: "ANTENNA & RADIATION ENGINEER",
  chapters,
  finalAssessment,
};
