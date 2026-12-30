import {
  AssessmentQuestion,
  ChapterContent,
  CourseCurriculum,
  DiagramKind,
  DifficultyLevel,
  SchoolId,
  TextbookEquation,
  WorkedExample,
} from "@/types/learning";
import { LabCategory, LabId } from "@/types/progression";

export interface ChapterBlueprint {
  title: string;
  focus: string;
  equation: TextbookEquation;
  example: WorkedExample;
  mistake: string;
  question: {
    prompt: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
    explanation: string;
    wrongReason: string;
  };
}

export interface CourseBlueprint {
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
  diagramKind: DiagramKind;
  chapters: ChapterBlueprint[];
}

function slugify(idx: number, title: string): string {
  const clean = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `ch-${String(idx + 1).padStart(2, "0")}-${clean.slice(0, 32)}`;
}

function buildChapter(
  course: CourseBlueprint,
  bp: ChapterBlueprint,
  index: number
): ChapterContent {
  const num = index + 1;
  const id = slugify(index, bp.title);
  const nextTitle = course.chapters[index + 1]?.title ?? "Final Course Assessment";

  const knowledgeCheck: AssessmentQuestion[] = [
    {
      id: `${course.id}-${id}-q1`,
      type: "conceptual",
      prompt: bp.question.prompt,
      options: bp.question.options,
      correctIndex: bp.question.correctIndex,
      explanation: bp.question.explanation,
      wrongReason: bp.question.wrongReason,
      chapterRef: `${course.code} Ch.${num}`,
    },
    {
      id: `${course.id}-${id}-q2`,
      type: "numerical",
      prompt: `In the worked example "${bp.example.title}", what is the computed result?`,
      options: [
        bp.example.finalAnswer,
        "Zero (ideal open-circuit limit)",
        "Undefined under standard SI units",
      ],
      correctIndex: 0,
      explanation: `${bp.example.calculation} yields ${bp.example.finalAnswer}.`,
      wrongReason: "Re-check the substitution and SI unit conversion in the worked example.",
      chapterRef: `${course.code} Ch.${num}`,
    },
    {
      id: `${course.id}-${id}-q3`,
      type: "mcq",
      prompt: `Which engineering pitfall is specifically highlighted in Chapter ${num} (${bp.title})?`,
      options: [
        "Ignoring SI unit consistency or boundary assumptions",
        bp.mistake,
        "Using deterministic models instead of random guessing",
      ],
      correctIndex: 1,
      explanation: `Common mistake: ${bp.mistake}`,
      wrongReason: "Review Section 9 (Common Mistakes to Avoid) for the chapter-specific pitfall.",
      chapterRef: `${course.code} Ch.${num}`,
    },
    {
      id: `${course.id}-${id}-q4`,
      type: "application",
      prompt: `How does ${bp.title} connect directly to ${course.code} (${course.title})?`,
      options: [
        bp.focus,
        "It only applies to mechanical hydraulics and never to electronics",
        "It bypasses physical governing equations completely",
      ],
      correctIndex: 0,
      explanation: `${bp.title} governs ${bp.focus.toLowerCase()}`,
      wrongReason: "Each chapter directly underpins the mathematical model used in the corresponding laboratory.",
      chapterRef: `${course.code} Ch.${num}`,
    },
    {
      id: `${course.id}-${id}-q5`,
      type: "conceptual",
      prompt: `In the governing equation "${bp.equation.label}", why must every variable use consistent SI units?`,
      options: [
        "To avoid orders-of-magnitude scaling errors (e.g., nm vs m, mA vs A)",
        "Because KaTeX only renders meters and seconds",
        "SI units are optional for numerical engineering design",
      ],
      correctIndex: 0,
      explanation: "Consistent SI base units ensure dimensional homogeneity across every physical derivation.",
      wrongReason: "Mixing nm, µm, and m without conversion causes 10^3 to 10^9 calculation errors.",
      chapterRef: `${course.code} Ch.${num}`,
    },
  ];

  return {
    id,
    number: num,
    title: bp.title,
    readingMinutes: 12 + (num % 4) * 3,
    badgeTitle: `${bp.title.split(" ").slice(0, 3).join(" ").toUpperCase()} SPECIALIST`,
    introduction: {
      overview: `This chapter examines ${bp.title} within ${course.title}. ${bp.focus}`,
      whyItMatters: `Mastering ${bp.title} enables engineers to predict physical behavior quantitatively before running experiments in ${course.code}.`,
      realWorldConnection: `Used directly in modern integrated circuits, semiconductor manufacturing, and hardware verification.`,
      prerequisites:
        num === 1
          ? `Foundational algebra, physics, and ${course.prerequisites.length ? course.prerequisites.join(", ") : "introductory engineering"}.`
          : `Completion of Chapter ${num - 1} (${course.chapters[index - 1].title}).`,
    },
    learningObjectives: [
      `Define the core physical quantities and SI units governing ${bp.title}.`,
      `Apply ${bp.equation.label} to solve quantitative engineering design problems.`,
      `Connect theoretical predictions from ${bp.title} to live observations in ${course.code}.`,
    ],
    foundationalConcepts: [
      `${bp.focus}`,
      `Dimensional consistency: every term in ${bp.equation.label} must reduce to matching SI units.`,
      `Educational simulation models in VOLT FORGE capture first-order physical trends rather than full industrial TCAD/SPICE signoff.`,
    ],
    detailedTheory: [
      {
        heading: `Physical Formulation of ${bp.title}`,
        body: `${bp.focus} By isolating the dominant physical mechanism, engineers express system behavior through ${bp.equation.label}. This formulation reveals how geometry, material constants, and external bias govern measurable performance.`,
        assumptions: `Assumes idealized first-order operating conditions matching the ${course.code} educational simulator.`,
      },
      {
        heading: `Engineering Trade-Offs & Design Space`,
        body: `In practical hardware, improving one figure of merit (such as speed, gain, or density) often stresses another (such as power, thermal rise, or noise margin). Evaluating sensitivity around nominal operating points prevents margin violations.`,
      },
    ],
    diagram: {
      kind: course.diagramKind,
      caption: `Figure ${num}.1 — Conceptual engineering schematic for ${bp.title} (${course.code}).`,
    },
    equations: [bp.equation],
    derivationSteps: [
      `Start from the fundamental conservation or constitutive law governing ${bp.title}.`,
      `Substitute the material/geometric parameters (${bp.equation.variables.map((v) => v.symbol).join(", ")}).`,
      `Apply steady-state or boundary assumptions to obtain ${bp.equation.label}.`,
      `Verify dimensional homogeneity across both sides of the equation.`,
    ],
    workedExample: bp.example,
    applications: [
      `Direct parameter validation inside VOLT FORGE ${course.code}.`,
      `Industrial design-space exploration, margin analysis, and hardware debugging.`,
    ],
    commonMistakes: [
      bp.mistake,
      `Forgetting to convert prefixed units (nm, µm, mA, kHz, GHz) into base SI units before substituting.`,
    ],
    summary: [
      `${bp.title} establishes the quantitative link between design parameters and ${course.title} behavior.`,
      `Key relation: ${bp.equation.label}.`,
      `Next step: apply this model in ${course.code} or advance to ${nextTitle}.`,
    ],
    knowledgeCheck,
    furtherExploration: `Continue to ${nextTitle} or launch ${course.code} to test these parameters interactively.`,
  };
}

export function buildCourseCurriculum(bp: CourseBlueprint): CourseCurriculum {
  const chapters = bp.chapters.map((ch, idx) => buildChapter(bp, ch, idx));

  // Build comprehensive 8-question Final Course Assessment sampling across chapters
  const finalAssessment: AssessmentQuestion[] = chapters.slice(0, 8).map((ch, idx) => {
    const q = ch.knowledgeCheck[0];
    return {
      ...q,
      id: `${bp.id}-final-q${idx + 1}`,
      prompt: `[Ch.${ch.number}] ${q.prompt}`,
    };
  });

  return {
    id: bp.id,
    code: bp.code,
    school: bp.school,
    schoolName: bp.schoolName,
    category: bp.category,
    title: bp.title,
    subtitle: bp.subtitle,
    description: bp.description,
    difficulty: bp.difficulty,
    estimatedHours: bp.estimatedHours,
    prerequisites: bp.prerequisites,
    badgeTitle: bp.badgeTitle,
    chapters,
    finalAssessment,
  };
}
