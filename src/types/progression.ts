export type LabId =
  | "silicon-foundry"
  | "device-physics"
  | "digital-logic"
  | "vlsi-studio"
  | "analog-circuit"
  | "signals-systems"
  | "memory-architecture"
  | "chip-architect"
  | "rf-microwave"
  | "antenna-engineering"
  | "digital-comm"
  | "electromagnetics"
  | "power-electronics"
  | "control-systems"
  | "mems-engineering"
  | "photonics-opto"
  | "pcb-packaging"
  | "dsp-lab"
  | "quantum-electronics"
  | "ic-testing";

export type LabCategory =
  | "Semiconductor & Microelectronics"
  | "Digital & Integrated Systems"
  | "Analog & Electronics"
  | "Signals & Communication"
  | "Electromagnetics & Automation";

export interface LabMetadata {
  id: LabId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  category: LabCategory;
  unlockLevel: number;
  unlockCost: number;
  accentColor: string;
  estimatedMinutes: number;
  modelNote: string;
}

export interface MissionObjective {
  id: string;
  description: string;
  hint: string;
}

export interface Mission {
  id: string;
  labId: LabId;
  order: number;
  title: string;
  brief: string;
  xpReward: number;
  creditReward: number;
  objectives: MissionObjective[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpBonus: number;
}

export interface SavedExperiment {
  id: string;
  labId: LabId;
  name: string;
  summary: string;
  createdAt: string;
  payload: Record<string, unknown>;
}

export interface PlayerProfile {
  callsign: string;
  rank: string;
  xp: number;
  level: number;
  researchCredits: number;
  unlockedLabs: LabId[];
  sandboxUnlockAll: boolean;
  classroomMode?: boolean;
  tourDismissed?: boolean;
  completedMissions: string[];
  unlockedAchievements: string[];
  savedExperiments: SavedExperiment[];
  lastActiveLab: LabId;
}

/**
 * Future-ready abstraction for authentication & cloud persistence (e.g., Supabase).
 * Currently backed by localStorage with zero external API dependencies.
 */
export interface PersistenceAdapter {
  mode: "local" | "supabase";
  loadProfile: () => Promise<PlayerProfile | null>;
  saveProfile: (profile: PlayerProfile) => Promise<void>;
  resetProfile: () => Promise<void>;
}
