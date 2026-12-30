import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { EM_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { EM_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...EM_CHAPTERS_1_TO_5,
  ...EM_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `electromagnetics-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_12_ELECTROMAGNETICS: CourseCurriculum = {
  id: "electromagnetics",
  code: "LAB-12",
  school: "E",
  schoolName: "Electromagnetics & Automation",
  category: "Electromagnetics & Automation",
  title: "Electromagnetics",
  subtitle: "Coulomb, Gauss, Faraday & Maxwell Plane Waves",
  description:
    "Vector calculus and classical electrodynamics covering grad/div/curl theorems, Coulomb superposition, electrostatic potential, Gauss's Law symmetries, dielectric polarization & boundaries, Ampere/toroidal magnetostatics, Faraday induction, Maxwell's displacement current, Helmholtz Fresnel reflections, and TEM Poynting power flux.",
  difficulty: "Intermediate",
  estimatedHours: 7,
  prerequisites: [],
  badgeTitle: "MAXWELL FIELD SPECIALIST",
  chapters,
  finalAssessment,
};
