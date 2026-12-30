import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { ICTEST_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { ICTEST_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...ICTEST_CHAPTERS_1_TO_5,
  ...ICTEST_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `ic-testing-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_20_IC_TESTING: CourseCurriculum = {
  id: "ic-testing",
  code: "LAB-20",
  school: "A",
  schoolName: "Semiconductor & Microelectronics",
  category: "Semiconductor & Microelectronics",
  title: "IC Testing & Reliability",
  subtitle: "Wafer Probing, IDDQ, Yield & Electromigration",
  description:
    "Post-silicon test and reliability engineering covering Williams-Brown DPPM & test economics, 4-wire Kelvin wafer probing, TLM/parametric I-V characterization, ΔIDDQ defect screening, ATPG stuck-at/scan DFT, F_max/I_off binning & guardbands, Arrhenius Burn-In/HTOL, Black's electromigration law, FIT/Weibull reliability statistics, and TDDB/BTI/HCI/Coffin-Manson wear-out.",
  difficulty: "Advanced",
  estimatedHours: 6,
  prerequisites: ["silicon-foundry", "device-physics"],
  badgeTitle: "RELIABILITY & TEST ARCHITECT",
  chapters,
  finalAssessment,
};
