"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Circle, HelpCircle, Sparkles, Trophy } from "lucide-react";
import { MISSIONS } from "@/data/missions";
import { LabId } from "@/types/progression";
import { useVoltForgeStore } from "@/store/useVoltForgeStore";

interface MissionPanelProps {
  labId: LabId;
  objectiveStatus: Record<string, boolean>;
}

export function MissionPanel({ labId, objectiveStatus }: MissionPanelProps) {
  const labMissions = MISSIONS.filter((m) => m.labId === labId);
  const { completedMissions, completeMission } = useVoltForgeStore();
  const [openHintId, setOpenHintId] = useState<string | null>(null);
  const [justCompleted, setJustCompleted] = useState<string | null>(null);

  useEffect(() => {
    for (const mission of labMissions) {
      if (completedMissions.includes(mission.id)) continue;
      const allDone = mission.objectives.every((obj) => Boolean(objectiveStatus[obj.id]));
      if (allDone) {
        const awarded = completeMission(mission.id);
        if (awarded) {
          const showTimer = setTimeout(() => setJustCompleted(mission.title), 0);
          const hideTimer = setTimeout(() => setJustCompleted(null), 4000);
          return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
          };
        }
      }
    }
  }, [labMissions, objectiveStatus, completedMissions, completeMission]);

  return (
    <div className="vf-panel rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-sky-600" />
          <h3 className="text-xs font-mono-tech uppercase tracking-wider text-sky-800 font-semibold">
            Lab Assignments
          </h3>
        </div>
        <span className="text-[11px] font-mono-tech text-slate-500">
          {labMissions.filter((m) => completedMissions.includes(m.id)).length}/{labMissions.length} DONE
        </span>
      </div>

      {justCompleted && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-300 px-3 py-2 text-xs text-emerald-800 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Assignment Completed: {justCompleted}! XP & Credits awarded.</span>
        </div>
      )}

      <div className="space-y-2.5">
        {labMissions.map((mission) => {
          const isCompleted = completedMissions.includes(mission.id);
          return (
            <div
              key={mission.id}
              className={`rounded-lg border p-3 transition ${
                isCompleted
                  ? "bg-emerald-50/70 border-emerald-300"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                    {mission.title}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    {mission.brief}
                  </p>
                </div>
                <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 shrink-0">
                  +{mission.xpReward} XP
                </span>
              </div>

              <div className="mt-2.5 space-y-1.5">
                {mission.objectives.map((obj) => {
                  const met = isCompleted || Boolean(objectiveStatus[obj.id]);
                  const hintOpen = openHintId === obj.id;
                  return (
                    <div key={obj.id} className="text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {met ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          )}
                          <span className={met ? "text-emerald-800 line-through decoration-emerald-500/60" : "text-slate-700"}>
                            {obj.description}
                          </span>
                        </div>
                        {!met && (
                          <button
                            type="button"
                            onClick={() => setOpenHintId(hintOpen ? null : obj.id)}
                            className="text-slate-500 hover:text-sky-700 flex items-center gap-0.5 shrink-0"
                            title="Show contextual hint"
                          >
                            <HelpCircle className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      {hintOpen && !met && (
                        <div className="mt-1 ml-5 px-2.5 py-1.5 rounded bg-sky-50 border border-sky-200 text-sky-900 text-[11px]">
                          Hint: {obj.hint}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
