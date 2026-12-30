import { AssessmentQuestion, CourseCurriculum } from "@/types/learning";
import { PCB_CHAPTERS_1_TO_5 } from "./chapters-1-to-5";
import { PCB_CHAPTERS_6_TO_10 } from "./chapters-6-to-10";

const chapters = [
  ...PCB_CHAPTERS_1_TO_5,
  ...PCB_CHAPTERS_6_TO_10,
];

const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => ({
  ...ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1],
  id: `pcb-packaging-final-q${idx + 1}`,
  prompt: `[Ch.${ch.number}] ${ch.knowledgeCheck[idx % 2 === 0 ? 0 : 1].prompt}`,
}));

export const COURSE_17_PCB_PACKAGING: CourseCurriculum = {
  id: "pcb-packaging",
  code: "LAB-17",
  school: "C",
  schoolName: "Analog & Electronics",
  category: "Analog & Electronics",
  title: "PCB & Electronic Packaging",
  subtitle: "Multilayer Stackups, Microstrip Z0 & Thermal Vias",
  description:
    "Printed circuit board and electronic packaging engineering covering copper ampacity, FR-4 dielectric loss & fiber-weave skew, symmetric stackups & PDN capacitance, via inductance & stub backdrilling, microstrip Z_0, NEXT/FEXT crosstalk, thermal via arrays, flip-chip BGA parasitics, junction thermal networks, and DFM/DFA signoff.",
  difficulty: "Intermediate",
  estimatedHours: 6,
  prerequisites: ["analog-circuit"],
  badgeTitle: "PCB & PACKAGING ENGINEER",
  chapters,
  finalAssessment,
};
