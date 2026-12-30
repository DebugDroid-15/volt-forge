"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LABS, ACHIEVEMENTS } from "@/data/labs";
import { MISSIONS } from "@/data/missions";
import { LabId, PlayerProfile, SavedExperiment } from "@/types/progression";

interface VoltForgeStore extends PlayerProfile {
  setCallsign: (callsign: string) => void;
  setLastActiveLab: (labId: LabId) => void;
  toggleSandboxUnlockAll: () => void;
  toggleClassroomMode: () => void;
  setTourDismissed: (dismissed: boolean) => void;
  unlockLab: (labId: LabId) => { ok: boolean; reason?: string };
  completeMission: (missionId: string) => boolean;
  unlockAchievement: (achievementId: string) => void;
  saveExperiment: (exp: Omit<SavedExperiment, "id" | "createdAt">) => void;
  deleteExperiment: (id: string) => void;
  awardAcademyXp: (amount: number) => void;
  resetProgress: () => void;
}

export function computeLevelFromXp(xp: number): number {
  return Math.floor(xp / 250) + 1;
}

export function computeRankFromLevel(level: number): string {
  if (level >= 6) return "Principal Silicon Architect";
  if (level >= 4) return "Senior VLSI Engineer";
  if (level >= 3) return "Device Physicist II";
  if (level >= 2) return "Cleanroom Specialist";
  return "Foundry Apprentice";
}

const INITIAL_PROFILE: PlayerProfile = {
  callsign: "Engineer-01",
  rank: "Foundry Apprentice",
  xp: 0,
  level: 1,
  researchCredits: 180,
  unlockedLabs: ["silicon-foundry", "device-physics", "digital-logic"],
  sandboxUnlockAll: false,
  classroomMode: false,
  tourDismissed: false,
  completedMissions: [],
  unlockedAchievements: [],
  savedExperiments: [],
  lastActiveLab: "silicon-foundry",
};

export const useVoltForgeStore = create<VoltForgeStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_PROFILE,

      setCallsign: (callsign) =>
        set({ callsign: callsign.trim() || "Engineer-01" }),

      setLastActiveLab: (labId) => set({ lastActiveLab: labId }),

      toggleSandboxUnlockAll: () =>
        set((s) => ({ sandboxUnlockAll: !s.sandboxUnlockAll })),

      toggleClassroomMode: () =>
        set((s) => ({ classroomMode: !s.classroomMode })),

      setTourDismissed: (dismissed) => set({ tourDismissed: dismissed }),

      unlockLab: (labId) => {
        const state = get();
        if (state.unlockedLabs.includes(labId)) return { ok: true };
        const lab = LABS.find((l) => l.id === labId);
        if (!lab) return { ok: false, reason: "Lab not found" };
        if (state.researchCredits < lab.unlockCost) {
          return {
            ok: false,
            reason: `Need ${lab.unlockCost} Research Credits (have ${state.researchCredits}).`,
          };
        }
        set({
          researchCredits: state.researchCredits - lab.unlockCost,
          unlockedLabs: [...state.unlockedLabs, labId],
        });
        return { ok: true };
      },

      completeMission: (missionId) => {
        const state = get();
        if (state.completedMissions.includes(missionId)) return false;
        const mission = MISSIONS.find((m) => m.id === missionId);
        if (!mission) return false;

        const nextXp = state.xp + mission.xpReward;
        const nextLevel = computeLevelFromXp(nextXp);
        const nextCompleted = [...state.completedMissions, missionId];

        set({
          xp: nextXp,
          level: nextLevel,
          rank: computeRankFromLevel(nextLevel),
          researchCredits: state.researchCredits + mission.creditReward,
          completedMissions: nextCompleted,
        });

        // Auto-grant milestone achievements
        if (mission.labId === "silicon-foundry") get().unlockAchievement("first-wafer");
        if (mission.labId === "chip-architect") get().unlockAchievement("soc-tapeout");
        if (missionId === "dig-m2-half-adder") get().unlockAchievement("logic-weaver");
        if (missionId === "dev-m1-cutoff-to-sat") get().unlockAchievement("mosfet-master");
        if (mission.labId === "rf-microwave" || mission.labId === "antenna-engineering") {
          get().unlockAchievement("rf-specialist");
        }
        if (mission.labId === "quantum-electronics" || mission.labId === "photonics-opto") {
          get().unlockAchievement("quantum-pioneer");
        }

        return true;
      },

      unlockAchievement: (achievementId) => {
        const state = get();
        if (state.unlockedAchievements.includes(achievementId)) return;
        const ach = ACHIEVEMENTS.find((a) => a.id === achievementId);
        if (!ach) return;
        const nextXp = state.xp + ach.xpBonus;
        const nextLevel = computeLevelFromXp(nextXp);
        set({
          unlockedAchievements: [...state.unlockedAchievements, achievementId],
          xp: nextXp,
          level: nextLevel,
          rank: computeRankFromLevel(nextLevel),
        });
      },

      saveExperiment: (exp) => {
        const item: SavedExperiment = {
          ...exp,
          id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          savedExperiments: [item, ...s.savedExperiments].slice(0, 30),
        }));
        get().unlockAchievement("experimenter");
      },

      deleteExperiment: (id) =>
        set((s) => ({
          savedExperiments: s.savedExperiments.filter((e) => e.id !== id),
        })),

      awardAcademyXp: (amount) => {
        if (amount <= 0) return;
        set((s) => {
          const nextXp = s.xp + amount;
          const nextLevel = computeLevelFromXp(nextXp);
          return {
            xp: nextXp,
            level: nextLevel,
            rank: computeRankFromLevel(nextLevel),
          };
        });
      },

      resetProgress: () => set({ ...INITIAL_PROFILE }),
    }),
    {
      name: "volt-forge-profile-v1",
    }
  )
);
