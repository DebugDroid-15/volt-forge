import { AssessmentQuestion } from "@/types/learning";

export const PASSING_SCORE_PCT = 70;

export interface QuestionEvaluation {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  feedback: string;
  chapterRef: string;
}

export interface AssessmentEvaluationResult {
  totalQuestions: number;
  correctCount: number;
  scorePct: number;
  passed: boolean;
  details: QuestionEvaluation[];
}

/**
 * Evaluates a submitted set of answers against an assessment's questions.
 * Never exposes answers prior to submission.
 */
export function evaluateAssessment(
  questions: AssessmentQuestion[],
  selectedAnswers: Record<string, number>
): AssessmentEvaluationResult {
  const details: QuestionEvaluation[] = questions.map((q) => {
    const selectedIndex = selectedAnswers[q.id] ?? -1;
    const isCorrect = selectedIndex === q.correctIndex;
    return {
      questionId: q.id,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      feedback: isCorrect ? q.explanation : `${q.wrongReason} — ${q.explanation}`,
      chapterRef: q.chapterRef,
    };
  });

  const correctCount = details.filter((d) => d.isCorrect).length;
  const totalQuestions = questions.length;
  const scorePct =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  return {
    totalQuestions,
    correctCount,
    scorePct,
    passed: scorePct >= PASSING_SCORE_PCT,
    details,
  };
}
