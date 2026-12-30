"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Send, XCircle } from "lucide-react";
import { AssessmentQuestion } from "@/types/learning";
import {
  AssessmentEvaluationResult,
  evaluateAssessment,
  PASSING_SCORE_PCT,
} from "@/engines/learning/assessmentEngine";

interface KnowledgeCheckProps {
  title: string;
  questions: AssessmentQuestion[];
  bestScorePct?: number;
  onEvaluated: (result: AssessmentEvaluationResult) => void;
}

export function KnowledgeCheck({
  title,
  questions,
  bestScorePct,
  onEvaluated,
}: KnowledgeCheckProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentEvaluationResult | null>(null);

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  const handleSubmit = () => {
    const evalRes = evaluateAssessment(questions, answers);
    setResult(evalRes);
    onEvaluated(evalRes);
  };

  const handleRetry = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="vf-panel rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-600">
            Passing score: {PASSING_SCORE_PCT}% ({questions.length} questions · answers evaluated upon submission)
          </p>
        </div>
        {bestScorePct !== undefined && bestScorePct > 0 && (
          <span className="text-xs font-mono-tech px-2.5 py-1 rounded-lg bg-sky-100 text-sky-800 border border-sky-200 font-semibold">
            Best Score: {bestScorePct}%
          </span>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, idx) => {
          const detail = result?.details.find((d) => d.questionId === q.id);
          return (
            <div key={q.id} className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="text-sm font-semibold text-slate-900">
                  {idx + 1}. {q.prompt}
                </div>
                <span className="text-[10px] font-mono-tech uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                  {q.type}
                </span>
              </div>

              <div className="space-y-1.5">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  const showRight = result && optIdx === q.correctIndex;
                  const showWrong = result && selected && !detail?.isCorrect;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={Boolean(result)}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`w-full text-left px-3.5 py-2 rounded-lg text-xs border transition flex items-center justify-between ${
                        showRight
                          ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-medium"
                          : showWrong
                          ? "bg-rose-50 border-rose-300 text-rose-800"
                          : selected
                          ? "bg-sky-50 border-sky-500 text-sky-900 font-medium"
                          : "bg-white border-slate-300 text-slate-700 hover:border-sky-400"
                      }`}
                    >
                      <span>{opt}</span>
                      {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {showWrong && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {detail && (
                <div
                  className={`rounded-lg px-3 py-2 text-xs ${
                    detail.isCorrect
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-900"
                      : "bg-amber-50 border border-amber-200 text-amber-900"
                  }`}
                >
                  <span className="font-semibold">
                    {detail.isCorrect ? "Correct: " : "Review: "}
                  </span>
                  {detail.feedback}{" "}
                  <span className="font-mono-tech text-[10px] opacity-75">
                    ({detail.chapterRef})
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        {!result ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-2 transition"
          >
            <Send className="w-3.5 h-3.5" />
            Submit Assessment ({Object.keys(answers).length}/{questions.length} answered)
          </button>
        ) : (
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <div
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                result.passed
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-rose-50 border-rose-300 text-rose-900"
              }`}
            >
              Score: {result.scorePct}% ({result.correctCount}/{result.totalQuestions}) —{" "}
              {result.passed ? "PASSED" : `Need ${PASSING_SCORE_PCT}% to pass`}
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:border-sky-400 text-xs font-medium flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry Assessment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
