import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { PHOTONICS_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { PHOTONICS_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...PHOTONICS_CHAPTERS_1_TO_5,
  ...PHOTONICS_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `photonics-opto-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_16_PHOTONICS_OPTO: CourseCurriculum = {
  id: "photonics-opto",
  code: "LAB-16",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Photonics & Optoelectronics",
  subtitle: "Bandgaps, LEDs, Lasers, PIN/APD Photodiodes & Waveguides",
  description:
    "Optoelectronic device physics covering photon quantization & Fresnel reflection, direct/indirect E-k bandgaps, Einstein rates & Beer-Lambert absorption, double-heterojunction LEDs & TIR escape cones, Fabry-Pérot/DFB/VCSEL lasers, Bernard-Duraffourg population inversion, photodiode responsivity, PIN/APD bandwidth & excess noise, single-mode V-number waveguides, and dBm DWDM optical links.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["device-physics"],
  badgeTitle: "PHOTONICS & OPTO SPECIALIST",
  chapters,
  finalAssessment,
};
