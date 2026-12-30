"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Flame,
  GraduationCap,
  Map,
  Search,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ALL_COURSES } from "@/data/courses";
import { MISSIONS } from "@/data/missions";
import { useLearningStore } from "@/stores/useLearningStore";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import {
  computeCourseCompletionPct,
  computeOverallAcademyProgress,
  getRecommendedNextLesson,
  isChapterCompleted,
} from "@/engines/learning/progressEngine";
import { checkCertificateEligibility } from "@/engines/learning/certificateEngine";
import { CourseCard } from "@/components/learning/CourseCard";
import { DifficultyLevel, SchoolId } from "@/types/learning";

const SCHOOLS: { id: SchoolId; label: string }[] = [
  { id: "A", label: "School A — Semiconductor & Microelectronics" },
  { id: "B", label: "School B — Digital & Integrated Systems" },
  { id: "C", label: "School C — Analog & Electronics" },
  { id: "D", label: "School D — Signals & Communication" },
  { id: "E", label: "School E — Electromagnetics & Automation" },
];

export default function LearnAcademyDashboardPage() {
  const {
    readCompletedChapters,
    passedChapters,
    passedFinalCourses,
    earnedBadges,
    studyMinutes,
    streakDays,
    recentChapters,
  } = useLearningStore();
  const { callsign, completedMissions } = useVoltForgeStore();

  const [search, setSearch] = useState("");
  const [schoolFilter, setSchoolFilter] = useState<"ALL" | SchoolId>("ALL");
  const [difficultyFilter, setDifficultyFilter] = useState<"ALL" | DifficultyLevel>("ALL");
  const [progressFilter, setProgressFilter] = useState<"ALL" | "IN_PROGRESS" | "COMPLETED">("ALL");

  const overall = useMemo(
    () =>
      computeOverallAcademyProgress(
        ALL_COURSES,
        readCompletedChapters,
        passedChapters,
        passedFinalCourses
      ),
    [readCompletedChapters, passedChapters, passedFinalCourses]
  );

  const recommended = useMemo(
    () => getRecommendedNextLesson(ALL_COURSES, readCompletedChapters, passedChapters),
    [readCompletedChapters, passedChapters]
  );

  const certEligibility = useMemo(
    () =>
      checkCertificateEligibility({
        courses: ALL_COURSES,
        readCompletedChapters,
        passedChapters,
        passedFinalCourses,
        completedLabMissions: completedMissions,
      }),
    [readCompletedChapters, passedChapters, passedFinalCourses, completedMissions]
  );

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_COURSES.filter((c) => {
      if (schoolFilter !== "ALL" && c.school !== schoolFilter) return false;
      if (difficultyFilter !== "ALL" && c.difficulty !== difficultyFilter) return false;
      const pct = computeCourseCompletionPct(
        c,
        readCompletedChapters,
        passedChapters,
        passedFinalCourses
      );
      if (progressFilter === "COMPLETED" && pct < 100) return false;
      if (progressFilter === "IN_PROGRESS" && (pct === 0 || pct === 100)) return false;
      if (
        q &&
        !c.code.toLowerCase().includes(q) &&
        !c.title.toLowerCase().includes(q) &&
        !c.subtitle.toLowerCase().includes(q) &&
        !c.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [
    search,
    schoolFilter,
    difficultyFilter,
    progressFilter,
    readCompletedChapters,
    passedChapters,
    passedFinalCourses,
  ]);

  return (
    <AppShell>
      <div className="max-w-[1400px] mx-auto px-4 py-8 space-y-6">
        {/* Hero Welcome Banner */}
        <div className="vf-panel rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-mono-tech text-sky-700 uppercase tracking-wider font-semibold flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" />
              LEARN — VOLT FORGE ENGINEERING ACADEMY
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Understand the Science. Master the Engineering.
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Welcome, {callsign}. Study 20 textbook-grade ECE & semiconductor courses across five
              engineering schools, pass chapter assessments, and apply theory inside the 20 laboratories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/learn/practice"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              Practice &amp; Exam Drill
            </Link>
            <Link
              href="/learn/progress"
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:border-sky-400 text-slate-800 text-xs font-medium flex items-center gap-1.5"
            >
              <Map className="w-4 h-4 text-sky-600" />
              Learning Timeline
            </Link>
            <Link
              href="/learn/certificates"
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium flex items-center gap-1.5"
            >
              <Award className="w-4 h-4" />
              Certificates ({certEligibility.eligible ? "Eligible!" : `${certEligibility.coursesCompleted}/20`})
            </Link>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="vf-panel rounded-xl p-3.5">
            <div className="text-[10px] font-mono-tech text-slate-500">OVERALL PROGRESS</div>
            <div className="text-xl font-bold font-mono-tech text-sky-700">{overall.overallPct}%</div>
          </div>
          <div className="vf-panel rounded-xl p-3.5">
            <div className="text-[10px] font-mono-tech text-slate-500">COURSES COMPLETED</div>
            <div className="text-xl font-bold font-mono-tech text-emerald-700">
              {overall.completedCoursesCount}/20
            </div>
          </div>
          <div className="vf-panel rounded-xl p-3.5">
            <div className="text-[10px] font-mono-tech text-slate-500">CHAPTERS PASSED</div>
            <div className="text-xl font-bold font-mono-tech text-slate-900">
              {overall.completedChaptersCount}/{overall.totalChaptersCount}
            </div>
          </div>
          <div className="vf-panel rounded-xl p-3.5">
            <div className="text-[10px] font-mono-tech text-slate-500">STUDY TIME</div>
            <div className="text-xl font-bold font-mono-tech text-slate-900 flex items-center gap-1">
              <Clock className="w-4 h-4 text-sky-600" />
              {studyMinutes}m
            </div>
          </div>
          <div className="vf-panel rounded-xl p-3.5">
            <div className="text-[10px] font-mono-tech text-slate-500">LEARNING STREAK</div>
            <div className="text-xl font-bold font-mono-tech text-amber-700 flex items-center gap-1">
              <Flame className="w-4 h-4 text-amber-600" />
              {streakDays}d
            </div>
          </div>
          <div className="vf-panel rounded-xl p-3.5">
            <div className="text-[10px] font-mono-tech text-slate-500">BADGES / LABS</div>
            <div className="text-xl font-bold font-mono-tech text-violet-700">
              {earnedBadges.length} · {certEligibility.labsWithMissionCompleted}/20
            </div>
          </div>
        </div>

        {/* Recommended Next Lesson & Recently Studied */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {recommended && (
            <div className="lg:col-span-7 vf-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-sky-50/70 to-white">
              <div className="space-y-1">
                <div className="text-[10px] font-mono-tech uppercase text-sky-700 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Recommended Next Lesson
                </div>
                <div className="text-base font-bold text-slate-900">
                  {recommended.course.code}: {recommended.course.title}
                </div>
                <div className="text-xs text-slate-600">{recommended.chapterTitle}</div>
              </div>
              <Link
                href={`/learn/${recommended.course.id}/chapter/${recommended.chapterId}`}
                className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                Open Chapter
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          <div className="lg:col-span-5 vf-panel rounded-2xl p-5 space-y-2">
            <div className="text-[10px] font-mono-tech uppercase text-slate-500 font-bold">
              Recently Studied
            </div>
            {recentChapters.length === 0 ? (
              <div className="text-xs text-slate-500">
                Open any chapter below to start your engineering textbook history.
              </div>
            ) : (
              <div className="space-y-1">
                {recentChapters.slice(0, 3).map((r) => (
                  <Link
                    key={`${r.courseId}-${r.chapterId}`}
                    href={`/learn/${r.courseId}/chapter/${r.chapterId}`}
                    className="block text-xs text-sky-700 hover:underline truncate"
                  >
                    → {r.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search 20 courses (e.g. MOSFET, Quantum, RF, Power, PID)..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-sky-500"
              />
            </div>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as "ALL" | DifficultyLevel)}
              className="px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-800"
            >
              <option value="ALL">All Difficulties</option>
              <option value="Foundational">Foundational</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <select
              value={progressFilter}
              onChange={(e) =>
                setProgressFilter(e.target.value as "ALL" | "IN_PROGRESS" | "COMPLETED")
              }
              className="px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-800"
            >
              <option value="ALL">All Progress</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSchoolFilter("ALL")}
              className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                schoolFilter === "ALL"
                  ? "bg-sky-600 border-sky-600 text-white"
                  : "bg-white border-slate-300 text-slate-700"
              }`}
            >
              All 5 Schools ({ALL_COURSES.length})
            </button>
            {SCHOOLS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSchoolFilter(s.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                  schoolFilter === s.id
                    ? "bg-sky-600 border-sky-600 text-white"
                    : "bg-white border-slate-300 text-slate-700"
                }`}
              >
                School {s.id}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grouped by 5 Schools */}
        {SCHOOLS.map((school) => {
          const courses = filteredCourses.filter((c) => c.school === school.id);
          if (courses.length === 0) return null;

          return (
            <section key={school.id} className="space-y-3">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-1.5">
                {school.label}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {courses.map((course) => {
                  const pct = computeCourseCompletionPct(
                    course,
                    readCompletedChapters,
                    passedChapters,
                    passedFinalCourses
                  );
                  const labMissions = MISSIONS.filter((m) => m.labId === course.id);
                  const labDone =
                    labMissions.length === 0 ||
                    labMissions.some((m) => completedMissions.includes(m.id));
                  const nextCh =
                    course.chapters.find(
                      (ch) =>
                        !isChapterCompleted(
                          course.id,
                          ch.id,
                          readCompletedChapters,
                          passedChapters
                        )
                    ) ?? course.chapters[0];

                  return (
                    <CourseCard
                      key={course.id}
                      course={course}
                      completionPct={pct}
                      isCompleted={pct === 100 && labDone}
                      nextChapterId={nextCh.id}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
