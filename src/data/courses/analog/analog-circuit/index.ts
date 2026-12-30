import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { ANALOG_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { ANALOG_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...ANALOG_CHAPTERS_1_TO_5,
  ...ANALOG_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `analog-circuit-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_05_ANALOG_CIRCUIT: CourseCurriculum = {
  id: "analog-circuit",
  code: "LAB-05",
  school: "C",
  schoolName: "Analog & Electronics",
  category: "Analog & Electronics",
  title: "Analog Circuit Engineering",
  subtitle: "RC/RLC Transients, Resonance & Op-Amps",
  description:
    "Nodal/Thevenin network theorems, capacitor/inductor energy laws, first-order RC/RL filtering, nonzero step transients, RLC resonance and Q factor, Bode plots, op-amp GBW/slew limits, inverting/non-inverting conditioning, Sallen-Key/Wien-bridge design, and thermal noise SNR.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: [],
  badgeTitle: "ANALOG CIRCUIT SPECIALIST",
  chapters,
  finalAssessment,
};
