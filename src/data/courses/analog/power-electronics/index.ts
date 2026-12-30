import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { POWER_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { POWER_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...POWER_CHAPTERS_1_TO_5,
  ...POWER_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `power-electronics-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_13_POWER_ELECTRONICS: CourseCurriculum = {
  id: "power-electronics",
  code: "LAB-13",
  school: "C",
  schoolName: "Analog & Electronics",
  category: "Analog & Electronics",
  title: "Power Electronics",
  subtitle: "Buck/Boost Converters, PWM & Efficiency",
  description:
    "Switch-mode energy conversion covering LDO vs. SMPS limits, MOSFET/IGBT/SiC/GaN switching losses, diode & SCR rectifiers, Volt-Second Balance, Buck, Boost, and Buck-Boost/Flyback converters, SPWM DC-AC inverters, capacitor/ESR ripple budgets, and thermal R_θJA design.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: ["analog-circuit"],
  badgeTitle: "POWER SYSTEMS ENGINEER",
  chapters,
  finalAssessment,
};
