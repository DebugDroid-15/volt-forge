import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { RF_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { RF_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...RF_CHAPTERS_1_TO_5,
  ...RF_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `rf-microwave-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_09_RF_MICROWAVE: CourseCurriculum = {
  id: "rf-microwave",
  code: "LAB-09",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "RF & Microwave Engineering",
  subtitle: "Transmission Lines, Smith Charts & S-Parameters",
  description:
    "Distributed microwave transmission lines covering guided wavelength/dBm, skin depth, Telegrapher stub reactances, coaxial Z_0, reflection coefficient & VSWR, Smith Chart impedance/admittance mapping, quarter-wave transformers, 2-port S-parameters, TE10 rectangular waveguides, and Friis Noise Figure cascades.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: ["signals-systems"],
  badgeTitle: "RF & MICROWAVE ENGINEER",
  chapters,
  finalAssessment,
};
