"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Circle, FlaskConical } from "lucide-react";
import { CourseCurriculum, SchoolId } from "@/types/learning";
import { computeCourseCompletionPct } from "@/engines/learning/progressEngine";

const STAGES: { school: SchoolId; stageCode: string; title: string }[] = [
  { school: "A", stageCode: "STAGE 01", title: "Semiconductor Foundation" },
  { school: "B", stageCode: "STAGE 02", title: "Digital & Integrated Systems" },
  { school: "C", stageCode: "STAGE 03", title: "Analog & Electronics" },
  { school: "D", stageCode: "STAGE 04", title: "Signals & Communication" },
  { school: "E", stageCode: "STAGE 05", title: "Electromagnetics & Automation" },
];

interface LearningTimelineProps {
  courses: CourseCurriculum[];
  readCompletedChapters: string[];
  passedChapters: string[];
  passedFinalCourses: string[];
  completedMissions: string[];
  missionLabMap: Record<string, boolean>;
}

export function LearningTimeline({
  courses,
  readCompletedChapters,
  passedChapters,
  passedFinalCourses,
  missionLabMap,
}: LearningTimelineProps) {
  return (
    <div className="space-y-6">
      {STAGES.map((stage) => {
        const stageCourses = courses.filter((c) => c.school === stage.school);
        const avgPct = Math.round(
          stageCourses.reduce(
            (acc, c) =>
              acc +
              computeCourseCompletionPct(
                c,
                readCompletedChapters,
                passedChapters,
                passedFinalCourses
              ),
            0
          ) / Math.max(1, stageCourses.length)
        );

        return (
          <div key={stage.school} className="vf-panel rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <div className="text-[11px] font-mono-tech text-sky-700 font-bold">
                  {stage.stageCode}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{stage.title}</h3>
              </div>
              <div className="text-xs font-mono-tech px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 font-semibold">
                Stage Progress: {avgPct}%
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {stageCourses.map((course) => {
                const pct = computeCourseCompletionPct(
                  course,
                  readCompletedChapters,
                  passedChapters,
                  passedFinalCourses
                );
                const labDone = Boolean(missionLabMap[course.id]);
                const courseDone = pct === 100 && labDone;

                return (
                  <div
                    key={course.id}
                    className={`rounded-xl border p-3.5 space-y-2 ${
                      courseDone
                        ? "bg-emerald-50/70 border-emerald-300"
                        : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono-tech font-bold text-sky-700">
                        {course.code}
                      </span>
                      {courseDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{course.title}</div>
                    <div className="text-[11px] font-mono-tech text-slate-600">
                      Theory: {pct}% · Lab Mission: {labDone ? "Verified" : "Pending"}
                    </div>
                    <div className="flex gap-2 pt-1">
                      <Link
                        href={`/learn/${course.id}`}
                        className="flex-1 py-1.5 rounded-lg bg-sky-600 text-white text-[11px] font-medium text-center"
                      >
                        Study Course
                      </Link>
                      <Link
                        href={`/labs/${course.id}`}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-[11px] flex items-center gap-1"
                        title="Open corresponding laboratory"
                      >
                        <FlaskConical className="w-3 h-3 text-sky-600" />
                        Lab
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
