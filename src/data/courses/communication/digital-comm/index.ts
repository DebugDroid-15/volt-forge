import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { COMM_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { COMM_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...COMM_CHAPTERS_1_TO_5,
  ...COMM_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `digital-comm-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_11_DIGITAL_COMM: CourseCurriculum = {
  id: "digital-comm",
  code: "LAB-11",
  school: "D",
  schoolName: "Signals & Communication",
  category: "Signals & Communication",
  title: "Digital Communication Systems",
  subtitle: "ASK, FSK, PSK, QAM, Constellations & AWGN BER",
  description:
    "Digital link architecture covering Shannon-Hartley capacity, Raised-Cosine Zero-ISI pulse shaping, unipolar OOK/ASK, coherent/non-coherent FSK & MSK, antipodal BPSK & Gray-coded QPSK, square M-QAM packing efficiency, EVM/MER constellation diagnostics, thermal AWGN E_b/N_0 link budgets, Q-function BER waterfalls, and soft-decision LDPC receiver margins.",
  difficulty: "Advanced",
  estimatedHours: 7,
  prerequisites: ["signals-systems"],
  badgeTitle: "DIGITAL COMM ARCHITECT",
  chapters,
  finalAssessment,
};
