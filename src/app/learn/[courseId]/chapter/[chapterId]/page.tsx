"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getCourseById } from "@/data/courses";
import { CourseReader } from "@/components/learning/CourseReader";

export default function ChapterReaderPage() {
  const params = useParams<{ courseId: string; chapterId: string }>();
  const course = getCourseById(params?.courseId ?? "");
  const chapter = course?.chapters.find((c) => c.id === params?.chapterId);

  if (!course || !chapter) {
    return (
      <AppShell>
        <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="text-xl font-bold text-slate-900">Chapter Not Found</h1>
          <Link
            href="/learn"
            className="inline-block px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold"
          >
            Back to Engineering Academy
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <CourseReader course={course} chapter={chapter} />
    </AppShell>
  );
}
