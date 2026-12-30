"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Award, Map } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ALL_COURSES } from "@/data/courses";
import { MISSIONS } from "@/data/missions";
import { useLearningStore } from "@/stores/useLearningStore";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { LearningTimeline } from "@/components/learning/LearningTimeline";

export default function LearningProgressPage() {
  const {
    readCompletedChapters,
    passedChapters,
    passedFinalCourses,
    earnedBadges,
  } = useLearningStore();
  const completedMissions = useVoltForgeStore((s) => s.completedMissions);

  const missionLabMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const c of ALL_COURSES) {
      const labMissions = MISSIONS.filter((m) => m.labId === c.id);
      map[c.id] =
        labMissions.length === 0 ||
        labMissions.some((m) => completedMissions.includes(m.id));
    }
    return map;
  }, [completedMissions]);

  return (
    <AppShell>
      <div className="max-w-[1300px] mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/learn" className="text-xs font-mono-tech text-sky-700 hover:underline flex items-center gap-1 font-semibold mb-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Engineering Academy
            </Link>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Map className="w-6 h-6 text-sky-600" />
              5-Stage Academic Learning Timeline
            </h1>
          </div>
          <Link
            href="/learn/certificates"
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <Award className="w-4 h-4" />
            Certificate Eligibility ({earnedBadges.length} Badges)
          </Link>
        </div>

        <LearningTimeline
          courses={ALL_COURSES}
          readCompletedChapters={readCompletedChapters}
          passedChapters={passedChapters}
          passedFinalCourses={passedFinalCourses}
          completedMissions={completedMissions}
          missionLabMap={missionLabMap}
        />
      </div>
    </AppShell>
  );
}
