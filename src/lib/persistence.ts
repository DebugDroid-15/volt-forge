import { PersistenceAdapter, PlayerProfile } from "@/types/progression";

const STORAGE_KEY = "volt-forge-profile-v1";

/**
 * LocalStorage persistence adapter (works offline with zero API keys).
 * Swap with a SupabasePersistenceAdapter when authentication/multiplayer is enabled.
 */
export const localPersistenceAdapter: PersistenceAdapter = {
  mode: "local",
  async loadProfile(): Promise<PlayerProfile | null> {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed?.state ?? null;
    } catch {
      return null;
    }
  },
  async saveProfile(profile: PlayerProfile): Promise<void> {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ state: profile, version: 0 })
    );
  },
  async resetProfile(): Promise<void> {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(STORAGE_KEY);
  },
};
