"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Circle, FlaskConical } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { getCourseById } from "@/data/courses";
import { MISSIONS } from "@/data/missions";
import { useLearningStore } from "@/stores/useLearningStore";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { computeCourseCompletionPct, isChapterCompleted } from "@/engines/learning/progressEngine";
import { KnowledgeCheck } from "@/components/learning/KnowledgeCheck";
import { CompletionBadge } from "@/components/learning/CompletionBadge";
import { LearningBadge } from "@/types/learning";

export default function CourseOverviewPage() {
  const params = useParams<{ courseId: string }>();
  const course = getCourseById(params?.courseId ?? "");
  const {
    readCompletedChapters,
    passedChapters,
    passedFinalCourses,
    bestScores,
    earnedBadges,
    recordFinalAssessment,
  } = useLearningStore();
  const completedMissions = useVoltForgeStore((s) => s.completedMissions);
  const [newCourseBadge, setNewCourseBadge] = useState<LearningBadge | null>(null);

  if (!course) {
    return (
      <AppShell>
        <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="text-xl font-bold text-slate-900">Course Not Found</h1>
          <Link href="/learn" className="inline-block px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">
            Back to Engineering Academy
          </Link>
        </div>
      </AppShell>
    );
  }

  const pct = computeCourseCompletionPct(
    course,
    readCompletedChapters,
    passedChapters,
    passedFinalCourses
  );
  const labMissions = MISSIONS.filter((m) => m.labId === course.id);
  const labSatisfied =
    labMissions.length === 0 || labMissions.some((m) => completedMissions.includes(m.id));
  const existingBadge = earnedBadges.find(
    (b) => b.kind === "course" && b.courseId === course.id
  );

  return (
    <AppShell>
      <div className="max-w-[1200px] mx-auto px-4 py-8 space-y-6">
        <Link href="/learn" className="text-xs font-mono-tech text-sky-700 hover:underline flex items-center gap-1 font-semibold">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Engineering Academy
        </Link>

        {/* Course Header */}
        <div className="vf-panel rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono-tech px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 font-semibold">
                {course.code}
              </span>
              <span className="text-xs font-mono-tech text-slate-500">
                School {course.school} · {course.schoolName}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{course.title}</h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">{course.description}</p>
            <div className="text-xs font-mono-tech text-slate-700 pt-1">
              Course Progress: <span className="text-sky-700 font-bold">{pct}%</span> · Practical Lab:{" "}
              <span className={labSatisfied ? "text-emerald-700 font-bold" : "text-amber-700 font-bold"}>
                {labSatisfied ? "Verified" : "Pending Lab Mission"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href={`/learn/${course.id}/chapter/${course.chapters[0].id}`}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              Start Chapter 1
            </Link>
            <Link
              href={`/labs/${course.id}`}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-sky-400 text-slate-800 text-xs font-semibold flex items-center gap-1.5"
            >
              <FlaskConical className="w-4 h-4 text-sky-600" />
              Launch Corresponding Laboratory
            </Link>
          </div>
        </div>

        {/* Chapters List */}
        <div className="vf-panel rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Textbook Syllabus ({course.chapters.length} Chapters)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {course.chapters.map((ch) => {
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
                  className={`rounded-xl border p-4 flex items-center justify-between gap-3 transition ${
                    done
                      ? "bg-emerald-50/70 border-emerald-300 hover:border-emerald-400"
                      : "bg-slate-50 border-slate-200 hover:border-sky-400"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-xs font-mono-tech text-sky-700 font-semibold">
                        Chapter {String(ch.number).padStart(2, "0")} · ~{ch.readingMinutes} min
                      </div>
                      <div className="text-sm font-semibold text-slate-900">{ch.title}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Final Course Assessment */}
        <KnowledgeCheck
          title={`Final Course Assessment — ${course.title}`}
          questions={course.finalAssessment}
          bestScorePct={bestScores[course.id]}
          onEvaluated={(res) => {
            const { newlyAwardedBadge } = recordFinalAssessment({
              courseId: course.id,
              courseCode: course.code,
              courseTitle: course.title,
              badgeTitle: course.badgeTitle,
              scorePct: res.scorePct,
              passed: res.passed,
            });
            if (newlyAwardedBadge) setNewCourseBadge(newlyAwardedBadge);
          }}
        />

        {(newCourseBadge || existingBadge) && (
          <CompletionBadge badge={(newCourseBadge ?? existingBadge)!} />
        )}
      </div>
    </AppShell>
  );
}
