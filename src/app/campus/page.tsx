"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, Search, Sparkles, Unlock, Zap } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LABS } from "@/data/labs";
import { MISSIONS } from "@/data/missions";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { LabCategory } from "@/types/progression";

const CATEGORIES: ("All" | LabCategory)[] = [
  "All",
  "Semiconductor & Microelectronics",
  "Digital & Integrated Systems",
  "Analog & Electronics",
  "Signals & Communication",
  "Electromagnetics & Automation",
];

export default function CampusDashboardPage() {
  const {
    callsign,
    rank,
    level,
    xp,
    researchCredits,
    unlockedLabs,
    sandboxUnlockAll,
    toggleSandboxUnlockAll,
    unlockLab,
    completedMissions,
  } = useVoltForgeStore();

  const [unlockFeedback, setUnlockFeedback] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | LabCategory>("All");

  const filteredLabs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LABS.filter((lab) => {
      const catOk = activeCategory === "All" || lab.category === activeCategory;
      const searchOk =
        !q ||
        lab.code.toLowerCase().includes(q) ||
        lab.title.toLowerCase().includes(q) ||
        lab.subtitle.toLowerCase().includes(q) ||
        lab.description.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [searchQuery, activeCategory]);

  const handleUnlock = (labId: (typeof LABS)[number]["id"]) => {
    const res = unlockLab(labId);
    if (!res.ok && res.reason) {
      setUnlockFeedback(res.reason);
      setTimeout(() => setUnlockFeedback(null), 3500);
    }
  };

  return (
    <AppShell>
      <div className="max-w-[1400px] mx-auto px-4 py-8 space-y-6">
        {/* Campus Header Banner */}
        <div className="vf-panel rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono-tech text-sky-700 uppercase tracking-wider font-semibold">
              Engineering Campus · 20-Lab Directory
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Welcome back, {callsign}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Rank: <span className="text-sky-700 font-semibold">{rank}</span> · Level {level} ({xp} XP) ·{" "}
              <span className="text-amber-700 font-mono-tech font-semibold">{researchCredits} Research Credits</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleSandboxUnlockAll}
              className={`px-4 py-2 rounded-xl text-xs font-mono-tech border flex items-center gap-2 transition ${
                sandboxUnlockAll
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                  : "bg-slate-100 border-slate-300 text-slate-700 hover:border-sky-400"
              }`}
            >
              {sandboxUnlockAll ? <Unlock className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-sky-600" />}
              {sandboxUnlockAll ? "Sandbox Mode: All 20 Labs Open" : "Enable Sandbox (Unlock All 20 Labs)"}
            </button>
            <Link
              href="/profile"
              className="px-4 py-2 rounded-xl bg-sky-50 border border-sky-300 text-sky-800 text-xs font-medium hover:bg-sky-100 transition"
            >
              View Profile & Saved Vault
            </Link>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="vf-panel rounded-xl p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search laboratories (e.g. RF, Quantum, PID, FPGA, MOSFET)..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-sky-500"
              />
            </div>
            <div className="text-xs font-mono-tech text-slate-500">
              Showing {filteredLabs.length} of {LABS.length} Laboratories
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  activeCategory === cat
                    ? "bg-sky-600 border-sky-600 text-white"
                    : "bg-white border-slate-300 text-slate-700 hover:border-sky-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {unlockFeedback && (
          <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-2.5 text-xs text-amber-900">
            {unlockFeedback} (Tip: Complete assignments in unlocked labs to earn Credits, or toggle Sandbox Mode above.)
          </div>
        )}

        {/* Laboratories Grid */}
        {filteredLabs.length === 0 ? (
          <div className="vf-panel rounded-xl p-10 text-center text-sm text-slate-500">
            No laboratories match &quot;{searchQuery}&quot; in {activeCategory}.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {filteredLabs.map((lab) => {
              const isUnlocked = sandboxUnlockAll || unlockedLabs.includes(lab.id);
              const labMissions = MISSIONS.filter((m) => m.labId === lab.id);
              const doneCount = labMissions.filter((m) => completedMissions.includes(m.id)).length;

              return (
                <div
                  key={lab.id}
                  className={`vf-panel rounded-xl p-5 flex flex-col justify-between transition ${
                    isUnlocked ? "hover:border-sky-400" : "opacity-90 bg-slate-50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 font-semibold">
                        {lab.code}
                      </span>
                      {isUnlocked ? (
                        <span className="text-[11px] font-mono-tech text-emerald-700 flex items-center gap-1 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {doneCount}/{labMissions.length} DONE
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono-tech text-amber-700 flex items-center gap-1 font-medium">
                          <Lock className="w-3.5 h-3.5" />
                          {lab.unlockCost} CR
                        </span>
                      )}
                    </div>

                    <div className="text-[10px] font-mono-tech text-slate-500 mb-1">
                      {lab.category}
                    </div>
                    <h2 className="text-lg font-semibold text-slate-900">{lab.title}</h2>
                    <div className="text-xs text-sky-700 font-medium mb-2">{lab.subtitle}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{lab.description}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200">
                    {isUnlocked ? (
                      <Link
                        href={`/labs/${lab.id}`}
                        className="w-full py-2 px-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium flex items-center justify-center gap-2 transition"
                      >
                        Launch Laboratory
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleUnlock(lab.id)}
                        className="w-full py-2 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-medium flex items-center justify-center gap-2 transition"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        Unlock Lab ({lab.unlockCost} CR)
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
