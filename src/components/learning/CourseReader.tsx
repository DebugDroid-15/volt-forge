"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
} from "lucide-react";
import { ChapterContent, CourseCurriculum, LearningBadge } from "@/types/learning";
import { useLearningStore } from "@/stores/useLearningStore";
import { isChapterCompleted, makeChapterKey } from "@/engines/learning/progressEngine";
import { MathFormula } from "./MathFormula";
import { TechnicalDiagram } from "./TechnicalDiagram";
import { KnowledgeCheck } from "./KnowledgeCheck";
import { CompletionBadge } from "./CompletionBadge";

interface CourseReaderProps {
  course: CourseCurriculum;
  chapter: ChapterContent;
}

const TOC_SECTIONS = [
  { id: "sec-intro", label: "1. Introduction" },
  { id: "sec-objectives", label: "2. Learning Objectives" },
  { id: "sec-foundations", label: "3. Foundational Concepts" },
  { id: "sec-theory", label: "4. Detailed Theory" },
  { id: "sec-diagram", label: "5. Engineering Diagram" },
  { id: "sec-derivations", label: "6. Mathematical Derivations" },
  { id: "sec-example", label: "7. Worked Numerical Example" },
  { id: "sec-applications", label: "8. Applications" },
  { id: "sec-mistakes", label: "9. Common Mistakes" },
  { id: "sec-summary", label: "10. Chapter Summary" },
  { id: "sec-quiz", label: "11. Knowledge Check" },
];

export function CourseReader({ course, chapter }: CourseReaderProps) {
  const {
    readCompletedChapters,
    passedChapters,
    bestScores,
    bookmarks,
    earnedBadges,
    markChapterStarted,
    markChapterRead,
    addStudyMinutes,
    toggleBookmark,
    recordChapterAssessment,
  } = useLearningStore();

  const [newBadge, setNewBadge] = useState<LearningBadge | null>(null);
  const [mobileChaptersOpen, setMobileChaptersOpen] = useState(false);

  const chapterKey = makeChapterKey(course.id, chapter.id);
  const isBookmarked = bookmarks.includes(chapterKey);
  const isRead = readCompletedChapters.includes(chapterKey);
  const isCompleted = isChapterCompleted(
    course.id,
    chapter.id,
    readCompletedChapters,
    passedChapters
  );
  const existingBadge = earnedBadges.find(
    (b) => b.kind === "chapter" && b.courseId === course.id && b.chapterId === chapter.id
  );

  useEffect(() => {
    markChapterStarted(course.id, chapter.id, `${course.code} Ch.${chapter.number}: ${chapter.title}`);
    const timer = setInterval(() => {
      addStudyMinutes(1);
    }, 60000);
    return () => clearInterval(timer);
  }, [course.id, course.code, chapter.id, chapter.number, chapter.title, markChapterStarted, addStudyMinutes]);

  const idx = course.chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = idx > 0 ? course.chapters[idx - 1] : null;
  const nextChapter = idx < course.chapters.length - 1 ? course.chapters[idx + 1] : null;

  return (
    <div className="max-w-[1550px] mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Chapter Navigation */}
      <aside className="lg:col-span-3 space-y-3">
        <div className="vf-panel rounded-xl p-4 space-y-3 sticky top-20">
          <Link
            href={`/learn/${course.id}`}
            className="text-xs font-mono-tech text-sky-700 hover:underline flex items-center gap-1 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {course.code} Syllabus
          </Link>
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-bold text-slate-900">{course.title}</div>
            <button
              type="button"
              onClick={() => setMobileChaptersOpen((v) => !v)}
              className="lg:hidden px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-50 text-[11px] font-mono-tech font-semibold text-slate-700 flex items-center gap-1 shrink-0"
            >
              Ch.{chapter.number}/{course.chapters.length}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  mobileChaptersOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
          <div
            className={`space-y-1 max-h-[60vh] overflow-y-auto pr-1 ${
              mobileChaptersOpen ? "block" : "hidden lg:block"
            }`}
          >
            {course.chapters.map((ch) => {
              const active = ch.id === chapter.id;
              const done = isChapterCompleted(
                course.id,
                ch.id,
                readCompletedChapters,
                passedChapters
              );
              return (
                <Link
                  key={ch.id}
                  href={`/learn/${course.id}/chapter/${ch.id}`}
                  className={`px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 border transition ${
                    active
                      ? "bg-sky-600 border-sky-600 text-white font-medium"
                      : done
                      ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300"
                  }`}
                >
                  <span className="truncate">
                    {String(ch.number).padStart(2, "0")}. {ch.title}
                  </span>
                  {done && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? "text-white" : "text-emerald-600"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Center: Textbook Body */}
      <article className="lg:col-span-7 space-y-6">
        <div className="vf-panel rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Chapter Header */}
          <div className="border-b border-slate-200 pb-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono-tech text-sky-700 font-bold uppercase">
                {course.code} · Chapter {String(chapter.number).padStart(2, "0")} · ~{chapter.readingMinutes} min read
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmark(course.id, chapter.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs border flex items-center gap-1 ${
                    isBookmarked
                      ? "bg-amber-50 border-amber-300 text-amber-800"
                      : "bg-white border-slate-300 text-slate-700"
                  }`}
                >
                  {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  {isBookmarked ? "Bookmarked" : "Bookmark"}
                </button>
                <Link
                  href={`/labs/${course.id}?preset=ch-${chapter.number}`}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-sky-600 text-white hover:bg-sky-700 flex items-center gap-1"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  Test in {course.code}
                </Link>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{chapter.title}</h1>
          </div>

          {/* 1. Introduction */}
          <section id="sec-intro" className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Chapter Introduction</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{chapter.introduction.overview}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-3">
                <div className="font-semibold text-sky-900 mb-1">Why This Matters</div>
                <p className="text-slate-700">{chapter.introduction.whyItMatters}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="font-semibold text-slate-900 mb-1">Prerequisites</div>
                <p className="text-slate-700">{chapter.introduction.prerequisites}</p>
              </div>
            </div>
            {chapter.prerequisiteBridge && (
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs text-indigo-950">
                <span className="font-semibold">Prerequisite Bridge:</span> {chapter.prerequisiteBridge}
              </div>
            )}
          </section>

          {/* 2. Learning Objectives */}
          <section id="sec-objectives" className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Learning Objectives</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              {chapter.learningObjectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ul>
          </section>

          {/* 3. Foundational Concepts */}
          <section id="sec-foundations" className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Foundational Concepts</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {chapter.foundationalConcepts.map((c, i) => (
                <li key={i} className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5">
                  {c}
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Detailed Theory */}
          <section id="sec-theory" className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">4. Detailed Theory</h2>
            {chapter.detailedTheory.map((sec, i) => (
              <div key={i} className="space-y-1.5">
                <h3 className="text-base font-semibold text-sky-900">{sec.heading}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
                {sec.assumptions && (
                  <div className="text-xs font-mono-tech text-slate-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                    Model Scope & Assumptions: {sec.assumptions}
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* 5. Technical Diagram */}
          <section id="sec-diagram" className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">5. Engineering Diagram</h2>
            <TechnicalDiagram kind={chapter.diagram.kind} caption={chapter.diagram.caption} />
          </section>

          {/* 6. Governing Equations & Derivations */}
          <section id="sec-derivations" className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">6. Mathematical Formulations & Derivations</h2>
            <div className="space-y-3">
              {chapter.equations.map((eq, i) => (
                <div key={i} className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <div className="text-xs font-mono-tech font-semibold text-sky-800">{eq.label}</div>
                  <div className="py-1 overflow-x-auto">
                    <MathFormula latex={eq.latex} displayMode />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 border-t border-slate-200 text-xs text-slate-600">
                    {eq.variables.map((v, vi) => (
                      <div key={vi}>
                        <span className="font-mono-tech font-semibold text-slate-900">{v.symbol}</span>:{" "}
                        {v.meaning} ({v.unit})
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="text-xs font-mono-tech uppercase text-slate-500 font-semibold">
                Step-by-Step Derivation
              </div>
              <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700">
                {chapter.derivationSteps.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ol>
            </div>
          </section>

          {/* 7. Worked Numerical Example */}
          <section id="sec-example" className="rounded-2xl bg-sky-50/70 border border-sky-200 p-5 space-y-2.5">
            <h2 className="text-base font-bold text-sky-950">
              7. Worked Numerical Example: {chapter.workedExample.title}
            </h2>
            <div className="text-xs space-y-1.5 text-slate-800">
              <div><span className="font-semibold">Given:</span> {chapter.workedExample.given}</div>
              <div><span className="font-semibold">Required:</span> {chapter.workedExample.required}</div>
              <div className="py-1">
                <MathFormula latex={chapter.workedExample.formulaLatex} displayMode />
              </div>
              <div><span className="font-semibold">Substitution:</span> {chapter.workedExample.substitution}</div>
              <div><span className="font-semibold">Calculation:</span> {chapter.workedExample.calculation}</div>
              <div className="font-mono-tech font-bold text-sky-900 pt-1">
                Final Answer: {chapter.workedExample.finalAnswer}
              </div>
              <div className="text-slate-700 italic">
                Engineering Interpretation: {chapter.workedExample.interpretation}
              </div>
            </div>
          </section>

          {/* 8. Engineering Applications & 9. Common Mistakes */}
          <section id="sec-applications" className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">8. Engineering Applications</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              {chapter.applications.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </section>

          <section id="sec-mistakes" className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">9. Common Mistakes to Avoid</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-rose-900 bg-rose-50 border border-rose-200 rounded-xl p-4">
              {chapter.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </section>

          {/* 10. Summary & Mark Read */}
          <section id="sec-summary" className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">10. Chapter Summary</h2>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              {chapter.summary.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => markChapterRead(course.id, chapter.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
                  isRead
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : "bg-sky-600 border-sky-600 text-white hover:bg-sky-700"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isRead ? "Lesson Reading Completed" : "Mark Lesson as Read"}
              </button>

              <Link
                href={`/labs/${course.id}`}
                className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 hover:border-sky-400 text-xs font-medium flex items-center gap-1.5"
              >
                <FlaskConical className="w-3.5 h-3.5 text-sky-600" />
                Launch {course.code} Laboratory
              </Link>
            </div>
            {chapter.labPredictionPrompt && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                <span className="font-semibold">Pre-Lab Prediction Challenge:</span>{" "}
                {chapter.labPredictionPrompt}
              </div>
            )}
            {chapter.references && chapter.references.length > 0 && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 space-y-1">
                <div className="font-mono-tech text-[10px] uppercase font-bold text-slate-500">
                  Textbook References & Further Reading
                </div>
                <ul className="list-disc pl-4 space-y-0.5">
                  {chapter.references.map((ref, ri) => (
                    <li key={ri}>{ref}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>

        {/* 11. Knowledge Check */}
        <section id="sec-quiz">
          <KnowledgeCheck
            title={`11. Chapter ${chapter.number} Knowledge Check`}
            questions={chapter.knowledgeCheck}
            bestScorePct={bestScores[chapterKey]}
            onEvaluated={(res) => {
              const { newlyAwardedBadge } = recordChapterAssessment({
                courseId: course.id,
                courseCode: course.code,
                chapterId: chapter.id,
                chapterNumber: chapter.number,
                badgeTitle: chapter.badgeTitle,
                scorePct: res.scorePct,
                passed: res.passed,
              });
              if (newlyAwardedBadge) setNewBadge(newlyAwardedBadge);
            }}
          />
        </section>

        {(newBadge || (isCompleted && existingBadge)) && (
          <CompletionBadge badge={(newBadge ?? existingBadge)!} />
        )}

        {/* Prev / Next Navigation */}
        <div className="flex items-center justify-between gap-3 pt-2">
          {prevChapter ? (
            <Link
              href={`/learn/${course.id}/chapter/${prevChapter.id}`}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 hover:border-sky-400 text-xs font-medium flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Ch.{prevChapter.number}: {prevChapter.title}
            </Link>
          ) : (
            <div />
          )}
          {nextChapter ? (
            <Link
              href={`/learn/${course.id}/chapter/${nextChapter.id}`}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium flex items-center gap-1.5"
            >
              Next: Ch.{nextChapter.number}: {nextChapter.title}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <Link
              href={`/learn/${course.id}`}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium flex items-center gap-1.5"
            >
              Take Final Course Assessment
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </article>

      {/* Right: Table of Contents */}
      <aside className="hidden lg:block lg:col-span-2">
        <div className="vf-panel rounded-xl p-4 space-y-2 sticky top-20">
          <div className="text-[10px] font-mono-tech uppercase tracking-wider text-sky-800 font-bold">
            On This Page
          </div>
          <nav className="space-y-1 text-xs">
            {TOC_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block py-1 text-slate-600 hover:text-sky-700 truncate"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </div>
  );
}
