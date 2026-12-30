import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { DEVICE_PHYSICS_CHAPTERS_1_TO_4 } from "./chapters-1-to-4";
import { DEVICE_PHYSICS_CHAPTERS_5_TO_8 } from "./chapters-5-to-8";
import { DEVICE_PHYSICS_CHAPTERS_9_TO_12 } from "./chapters-9-to-12";

const chapters = [
  ...DEVICE_PHYSICS_CHAPTERS_1_TO_4,
  ...DEVICE_PHYSICS_CHAPTERS_5_TO_8,
  ...DEVICE_PHYSICS_CHAPTERS_9_TO_12,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `device-physics-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_02_DEVICE_PHYSICS: CourseCurriculum = {
  id: "device-physics",
  code: "LAB-02",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "Semiconductor Device Physics",
  subtitle: "Carrier Transport, PN Junctions & MOSFETs",
  description:
    "Rigorous treatment of energy bands, Fermi levels, drift-diffusion transport, PN junction depletion, Shockley diodes, MOS electrostatics, Square-Law NMOS/PMOS physics, short-channel effects, and CMOS switching.",
  difficulty: "Intermediate",
  estimatedHours: 8,
  prerequisites: ["silicon-foundry"],
  badgeTitle: "SEMICONDUCTOR DEVICE PHYSICIST",
  chapters,
  finalAssessment,
};
