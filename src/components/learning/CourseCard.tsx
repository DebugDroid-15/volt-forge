"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Clock } from "lucide-react";
import { CourseCurriculum } from "@/types/learning";

interface CourseCardProps {
  course: CourseCurriculum;
  completionPct: number;
  isCompleted: boolean;
  nextChapterId: string;
}

export function CourseCard({
  course,
  completionPct,
  isCompleted,
  nextChapterId,
}: CourseCardProps) {
  return (
    <div className="vf-panel rounded-xl p-5 flex flex-col justify-between hover:border-sky-400 transition">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 font-semibold">
            {course.code}
          </span>
          <span
            className={`text-[10px] font-mono-tech px-2 py-0.5 rounded border ${
              course.difficulty === "Foundational"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : course.difficulty === "Intermediate"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-violet-50 text-violet-800 border-violet-200"
            }`}
          >
            {course.difficulty}
          </span>
        </div>

        <h3 className="text-base font-bold text-slate-900">{course.title}</h3>
        <div className="text-xs text-sky-700 font-medium mb-2">{course.subtitle}</div>
        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
          {course.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono-tech text-slate-500">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-sky-600" />
            {course.chapters.length} Chapters
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-sky-600" />
            ~{course.estimatedHours}h
          </span>
        </div>

        <div>
          <div className="flex justify-between text-[10px] font-mono-tech text-slate-600 mb-1">
            <span>Progress</span>
            <span className="font-semibold text-sky-700">{completionPct}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                isCompleted ? "bg-emerald-600" : "bg-sky-600"
              }`}
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        {isCompleted && (
          <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-emerald-700 font-semibold">
            <Award className="w-3.5 h-3.5" />
            {course.badgeTitle}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/learn/${course.id}/chapter/${nextChapterId}`}
            className="py-1.5 px-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium text-center transition"
          >
            {completionPct > 0 ? "Continue" : "Start"}
          </Link>
          <Link
            href={`/learn/${course.id}`}
            className="py-1.5 px-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-medium flex items-center justify-center gap-1 transition"
          >
            Syllabus
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
