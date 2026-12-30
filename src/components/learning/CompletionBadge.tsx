"use client";

import React from "react";
import { Award } from "lucide-react";
import { LearningBadge } from "@/types/learning";

export function CompletionBadge({ badge }: { badge: LearningBadge }) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-sky-50 to-emerald-50 border border-sky-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
          <Award className="w-6 h-6" />
        </div>
        <div>
          <div className="text-[10px] font-mono-tech uppercase tracking-wider text-sky-800 font-bold">
            {badge.kind === "chapter" ? "CHAPTER COMPLETED" : "COURSE COMPLETED"}
          </div>
          <div className="text-sm font-bold text-slate-900">{badge.title}</div>
          <div className="text-xs text-slate-600">{badge.subtitle}</div>
        </div>
      </div>

      <div className="text-left sm:text-right font-mono-tech text-[11px] text-slate-700">
        <div className="font-semibold text-emerald-700">
          Score: {badge.scorePct}% · +{badge.xpAwarded} XP
        </div>
        <div className="text-slate-500">
          {new Date(badge.earnedAt).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}
