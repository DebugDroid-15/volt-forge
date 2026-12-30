import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { SIGNALS_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { SIGNALS_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...SIGNALS_CHAPTERS_1_TO_5,
  ...SIGNALS_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `signals-systems-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_06_SIGNALS_SYSTEMS: CourseCurriculum = {
  id: "signals-systems",
  code: "LAB-06",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Signals and Systems",
  subtitle: "LTI Systems, Fourier Analysis, Sampling & Modulation",
  description:
    "Energy/power signal taxonomy, causality and BIBO stability, Dirac sifting and affine transforms, LTI sinusoidal eigenfunctions, continuous/discrete convolution, Fourier Series Parseval spectra, Fourier Transform duality, Nyquist sampling and aliasing, AM/FM modulation, and optimal matched filtering.",
  difficulty: "Foundational",
  estimatedHours: 6,
  prerequisites: ["analog-circuit"],
  badgeTitle: "SIGNALS & FOURIER ANALYST",
  chapters,
  finalAssessment,
};
