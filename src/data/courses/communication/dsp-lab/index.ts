import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { DSP_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { DSP_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...DSP_CHAPTERS_1_TO_5,
  ...DSP_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `dsp-lab-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_18_DSP_LAB: CourseCurriculum = {
  id: "dsp-lab",
  code: "LAB-18",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Digital Signal Processing",
  subtitle: "Convolution, Z-Transform, FIR/IIR Filters & SQNR",
  description:
    "Discrete-time signal processing covering real-time MAC pipelines, normalized discrete frequency & periodicity, LCCDE stability, linear vs. circular convolution, Z-transform unit-circle pole-zero design, radix-2 FFTs, linear-phase FIR filters, bilinear pre-warped IIR biquads, spectral windowing, and ADC SQNR/oversampling.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["signals-systems"],
  badgeTitle: "DSP FILTER ENGINEER",
  chapters,
  finalAssessment,
};
