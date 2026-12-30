"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, Bookmark, BookOpen, RotateCcw, Shield, Trash2, User } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ACHIEVEMENTS, LABS } from "@/data/labs";
import { MISSIONS } from "@/data/missions";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";
import { useLearningStore } from "@/stores/useLearningStore";

export default function ProfilePage() {
  const {
    callsign,
    setCallsign,
    rank,
    level,
    xp,
    researchCredits,
    completedMissions,
    unlockedAchievements,
    savedExperiments,
    deleteExperiment,
    resetProgress,
  } = useVoltForgeStore();

  const {
    earnedBadges,
    issuedCertificate,
    resetLearningProgress,
  } = useLearningStore();

  const [draftName, setDraftName] = useState(callsign);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <AppShell>
      <div className="max-w-[1200px] mx-auto px-4 py-8 space-y-6">
        {/* Profile Header */}
        <div className="vf-panel rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 border border-sky-300 flex items-center justify-center">
              <User className="w-7 h-7 text-sky-700" />
            </div>
            <div>
              <div className="text-xs font-mono-tech text-sky-700 uppercase font-semibold">{rank}</div>
              <h1 className="text-2xl font-bold text-slate-900">{callsign}</h1>
              <div className="text-xs text-slate-600 font-mono-tech mt-0.5">
                LEVEL {level} · {xp} XP · {researchCredits} CREDITS · {completedMissions.length}/{MISSIONS.length} ASSIGNMENTS
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Engineer Callsign"
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              onClick={() => setCallsign(draftName)}
              className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium"
            >
              Update Callsign
            </button>
          </div>
        </div>

        {/* Achievements */}
        <div className="vf-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-sky-600" />
            <h2 className="text-sm font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
              Achievements ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-xl border p-3.5 ${
                    unlocked
                      ? "bg-emerald-50 border-emerald-300"
                      : "bg-slate-50 border-slate-200 opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900">{ach.title}</span>
                    <span className="text-[10px] font-mono-tech text-sky-700 font-semibold">
                      +{ach.xpBonus} XP
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">{ach.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Academy Badges & Certificates */}
        <div className="vf-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-600" />
              <h2 className="text-sm font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
                Engineering Academy Badges ({earnedBadges.length})
              </h2>
            </div>
            <Link href="/learn/certificates" className="text-xs font-mono-tech text-sky-700 hover:underline font-semibold">
              {issuedCertificate ? `Certificate: ${issuedCertificate.certificateId}` : "View Certificate Status →"}
            </Link>
          </div>
          {earnedBadges.length === 0 ? (
            <div className="text-xs text-slate-500">
              Complete textbook chapters and pass knowledge checks (≥ 70%) in Learn to earn Academy badges.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {earnedBadges.slice(0, 12).map((b) => (
                <div key={b.id} className="rounded-xl bg-sky-50 border border-sky-200 p-3">
                  <div className="text-[10px] font-mono-tech text-sky-700 font-bold">{b.subtitle}</div>
                  <div className="text-xs font-semibold text-slate-900">{b.title}</div>
                  <div className="text-[10px] font-mono-tech text-emerald-700 mt-1">
                    Score {b.scorePct}% · +{b.xpAwarded} XP
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Saved Experiments Vault */}
        <div className="vf-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-sky-600" />
              <h2 className="text-sm font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
                Saved Lab Notebooks ({savedExperiments.length})
              </h2>
            </div>
          </div>

          {savedExperiments.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
              No saved experiments yet. Open any laboratory and click &quot;Save Experiment&quot; to archive a snapshot here.
            </div>
          ) : (
            <div className="space-y-2.5">
              {savedExperiments.map((exp) => {
                const lab = LABS.find((l) => l.id === exp.labId);
                return (
                  <div
                    key={exp.id}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 font-semibold">
                          {lab?.code ?? exp.labId}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">{exp.name}</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{exp.summary}</p>
                      <div className="text-[10px] font-mono-tech text-slate-500 mt-1">
                        Saved {new Date(exp.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/labs/${exp.labId}`}
                        className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs"
                      >
                        Open Lab
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteExperiment(exp.id)}
                        className="p-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100"
                        aria-label="Delete saved experiment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Persistence Info & Reset */}
        <div className="vf-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-xs text-slate-600">
            <Shield className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-900 font-semibold">Local Persistence Active:</span> All
              progress is stored in browser localStorage with a modular adapter ready for future
              Supabase auth & multiplayer sync.
            </div>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs hover:border-rose-400 hover:text-rose-700 flex items-center gap-1.5 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Local Progress
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  resetLearningProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-medium"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-800 text-xs"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
