import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { MEMS_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { MEMS_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...MEMS_CHAPTERS_1_TO_5,
  ...MEMS_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `mems-engineering-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_15_MEMS_ENGINEERING: CourseCurriculum = {
  id: "mems-engineering",
  code: "LAB-15",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "MEMS Engineering",
  subtitle: "Micromachining, Cantilevers, Pull-In, Accelerometers & Gyros",
  description:
    "Micro-Electro-Mechanical Systems covering isometric scaling laws, Bosch DRIE & stiction-free release, KOH (100) bulk & SOI micromachining, anisotropic silicon & piezoresistivity, Euler-Bernoulli cantilevers, squeeze-film resonance Q, 1/3-gap pull-in & comb drives, differential accelerometers, Coriolis gyroscopes, and wafer-level vacuum packaging.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["silicon-foundry"],
  badgeTitle: "MEMS MICROSYSTEMS ENGINEER",
  chapters,
  finalAssessment,
};
