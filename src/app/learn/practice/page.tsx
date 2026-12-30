"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Dices,
  Flame,
  GraduationCap,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import {
  buildSpacedRepetitionExam,
  generateParameterizedProblem,
  MixedExamQuestion,
  ParameterizedProblem,
} from "@/engines/learning/practiceEngine";
import { useLearningStore } from "@/stores/useLearningStore";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { SchoolId } from "@/types/learning";

export default function PracticeAndExamPage() {
  const { passedChapters } = useLearningStore();
  const { awardAcademyXp } = useVoltForgeStore();

  const [mode, setMode] = useState<"parameterized" | "exam">("parameterized");

  // Parameterized numerical generator state
  const [problem, setProblem] = useState<ParameterizedProblem>(() =>
    generateParameterizedProblem(0)
  );
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [solvedCount, setSolvedCount] = useState(0);

  // Mixed spaced-repetition exam state
  const [schoolFilter, setSchoolFilter] = useState<"ALL" | SchoolId>("ALL");
  const [examQuestions, setExamQuestions] = useState<MixedExamQuestion[]>(() =>
    buildSpacedRepetitionExam(passedChapters, 10)
  );
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);

  const handleNextParam = () => {
    setProblem(generateParameterizedProblem());
    setSelectedOpt(null);
  };

  const handleSelectParam = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === problem.correctIndex) {
      setSolvedCount((c) => c + 1);
      awardAcademyXp(20);
    }
  };

  const startNewExam = (school: "ALL" | SchoolId) => {
    setSchoolFilter(school);
    setExamQuestions(
      buildSpacedRepetitionExam(
        passedChapters,
        10,
        school === "ALL" ? undefined : school
      )
    );
    setExamAnswers({});
    setExamSubmitted(false);
  };

  const examScore = examQuestions.reduce(
    (acc, item) =>
      acc + (examAnswers[item.question.id] === item.question.correctIndex ? 1 : 0),
    0
  );

  const submitExam = () => {
    setExamSubmitted(true);
    if (examScore >= 7) {
      awardAcademyXp(80);
    } else if (examScore > 0) {
      awardAcademyXp(examScore * 5);
    }
  };

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/learn"
              className="text-xs font-mono-tech text-sky-700 hover:underline flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Engineering Academy
            </Link>
            <h1 className="text-2xl font-bold text-slate-900">
              Practice Drill &amp; Spaced-Repetition Mock Exam
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Randomized numerical problem templates (+20 XP each) and 10-question cross-course mastery exams prioritizing unpassed chapters.
            </p>
          </div>

          <div className="flex rounded-xl border border-slate-300 bg-white p-1 gap-1">
            <button
              type="button"
              onClick={() => setMode("parameterized")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                mode === "parameterized"
                  ? "bg-sky-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Dices className="w-3.5 h-3.5" />
              Randomized Numerical Drill
            </button>
            <button
              type="button"
              onClick={() => setMode("exam")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                mode === "exam"
                  ? "bg-sky-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              10-Q Mixed Mock Exam
            </button>
          </div>
        </div>

        {mode === "parameterized" ? (
          <div className="vf-panel rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 text-[11px] font-mono-tech font-bold">
                  {problem.courseCode}
                </span>
                <span className="text-sm font-bold text-slate-900">{problem.topic}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-tech text-emerald-700 font-semibold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  Solved: {solvedCount}
                </span>
                <button
                  type="button"
                  onClick={handleNextParam}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  New Random Problem
                </button>
              </div>
            </div>

            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              {problem.prompt}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {problem.options.map((opt, idx) => {
                const chosen = selectedOpt === idx;
                const isCorrect = idx === problem.correctIndex;
                let cls =
                  "border-slate-200 bg-slate-50 hover:border-sky-400 text-slate-800";
                if (selectedOpt !== null) {
                  if (isCorrect) {
                    cls = "border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold";
                  } else if (chosen) {
                    cls = "border-rose-400 bg-rose-50 text-rose-900";
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectParam(idx)}
                    disabled={selectedOpt !== null}
                    className={`p-3.5 rounded-xl border text-left text-xs transition flex items-center justify-between ${cls}`}
                  >
                    <span>{opt}</span>
                    {selectedOpt !== null && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {selectedOpt !== null && chosen && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-2">
                <div className="text-xs font-bold text-sky-900">
                  Formula: <code className="font-mono-tech">{problem.formula}</code>
                </div>
                <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                  {problem.solutionSteps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
                <div className="pt-1">
                  <Link
                    href={`/labs/${problem.courseId}`}
                    className="text-xs font-semibold text-sky-700 hover:underline"
                  >
                    Experiment interactively in {problem.courseCode} →
                  </Link>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="vf-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(["ALL", "A", "B", "C", "D", "E"] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => startNewExam(sc)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono-tech border transition ${
                      schoolFilter === sc
                        ? "bg-sky-600 border-sky-600 text-white font-semibold"
                        : "bg-white border-slate-300 text-slate-700 hover:border-sky-400"
                    }`}
                  >
                    {sc === "ALL" ? "ALL SCHOOLS" : `SCHOOL ${sc}`}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => startNewExam(schoolFilter)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:border-sky-400 flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Regenerate 10 Questions
              </button>
            </div>

            {examQuestions.map((item, qIdx) => {
              const chosen = examAnswers[item.question.id];
              return (
                <div key={item.question.id} className="vf-panel rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-slate-500">
                    <span>
                      Q{qIdx + 1} · {item.courseCode} · {item.chapterTitle}
                    </span>
                    <span className="uppercase">{item.question.type}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-900">{item.question.prompt}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.question.options.map((opt, optIdx) => {
                      const isChosen = chosen === optIdx;
                      const isRight = optIdx === item.question.correctIndex;
                      let cls = "border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400";
                      if (examSubmitted) {
                        if (isRight) cls = "border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold";
                        else if (isChosen) cls = "border-rose-400 bg-rose-50 text-rose-900";
                      } else if (isChosen) {
                        cls = "border-sky-500 bg-sky-50 text-sky-900 font-semibold";
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={examSubmitted}
                          onClick={() =>
                            setExamAnswers((prev) => ({
                              ...prev,
                              [item.question.id]: optIdx,
                            }))
                          }
                          className={`p-2.5 rounded-lg border text-left text-xs transition ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {examSubmitted && (
                    <p className="text-xs text-slate-600 bg-slate-100 rounded-lg p-2.5">
                      <strong className="text-slate-900">Explanation:</strong>{" "}
                      {item.question.explanation}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="vf-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              {!examSubmitted ? (
                <>
                  <span className="text-xs text-slate-600">
                    Answered {Object.keys(examAnswers).length} / {examQuestions.length}
                  </span>
                  <button
                    type="button"
                    onClick={submitExam}
                    className="px-5 py-2 rounded-lg bg-sky-600 text-white text-xs font-bold hover:bg-sky-700"
                  >
                    Submit Mock Exam
                  </button>
                </>
              ) : (
                <>
                  <div className="text-sm font-bold text-slate-900">
                    Score: {examScore} / {examQuestions.length} ({examScore * 10}%)
                    {examScore >= 7 ? " — Passed! (+80 XP)" : " — Review explanations above"}
                  </div>
                  <button
                    type="button"
                    onClick={() => startNewExam(schoolFilter)}
                    className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                  >
                    Take Another Exam
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
