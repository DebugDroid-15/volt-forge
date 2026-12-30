import { LabCategory, LabId } from "./progression";

export type SchoolId = "A" | "B" | "C" | "D" | "E";
export type DifficultyLevel = "Foundational" | "Intermediate" | "Advanced";

export interface EquationVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface TextbookEquation {
  label: string;
  latex: string;
  variables: EquationVariable[];
}

export interface WorkedExample {
  title: string;
  given: string;
  required: string;
  formulaLatex: string;
  substitution: string;
  calculation: string;
  finalAnswer: string;
  interpretation: string;
}

export interface AssessmentQuestion {
  id: string;
  type: "mcq" | "numerical" | "conceptual" | "application";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  wrongReason: string;
  chapterRef: string;
}

export type DiagramKind =
  | "wafer-stack"
  | "mosfet-band"
  | "logic-gates"
  | "vlsi-flow"
  | "analog-rc"
  | "signals-fft"
  | "memory-cell"
  | "soc-ppa"
  | "rf-smith"
  | "antenna-lobe"
  | "comm-iq"
  | "em-wave"
  | "power-buck"
  | "control-pid"
  | "mems-beam"
  | "photonics-wg"
  | "pcb-stack"
  | "dsp-fir"
  | "quantum-well"
  | "ic-yield";

export interface ChapterContent {
  id: string;
  number: number;
  title: string;
  readingMinutes: number;
  badgeTitle: string;
  introduction: {
    overview: string;
    whyItMatters: string;
    realWorldConnection: string;
    prerequisites: string;
  };
  prerequisiteBridge?: string;
  equationIds?: string[];
  labPredictionPrompt?: string;
  references?: string[];
  learningObjectives: string[];
  foundationalConcepts: string[];
  detailedTheory: {
    heading: string;
    body: string;
    assumptions?: string;
  }[];
  diagram: {
    kind: DiagramKind;
    caption: string;
  };
  equations: TextbookEquation[];
  derivationSteps: string[];
  workedExample: WorkedExample;
  applications: string[];
  commonMistakes: string[];
  summary: string[];
  knowledgeCheck: AssessmentQuestion[];
  furtherExploration: string;
}

export interface CourseCurriculum {
  id: LabId;
  code: string;
  school: SchoolId;
  schoolName: string;
  category: LabCategory;
  title: string;
  subtitle: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  prerequisites: LabId[];
  badgeTitle: string;
  chapters: ChapterContent[];
  finalAssessment: AssessmentQuestion[];
}

export interface AssessmentAttempt {
  targetId: string; // chapterKey or courseId
  scorePct: number;
  passed: boolean;
  submittedAt: string;
}

export interface LearningBadge {
  id: string;
  kind: "chapter" | "course";
  courseId: LabId;
  chapterId?: string;
  title: string;
  subtitle: string;
  scorePct: number;
  xpAwarded: number;
  earnedAt: string;
}

export interface IssuedCertificate {
  certificateId: string;
  studentName: string;
  issuedAt: string;
  coursesCompleted: number;
  totalChaptersPassed: number;
  verificationMode: "local";
}
