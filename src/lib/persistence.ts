import { PersistenceAdapter, PlayerProfile } from "@/types/progression";

const STORAGE_KEY = "volt-forge-profile-v1";
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function safeJsonParse(raw: string): unknown {
  return JSON.parse(raw, (key, value) => {
    if (FORBIDDEN_KEYS.has(key)) return undefined;
    return value;
  });
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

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
      if (!raw || raw.length > 512_000) return null;
      const parsed = safeJsonParse(raw);
      if (!isPlainObject(parsed) || !isPlainObject(parsed.state)) return null;
      return parsed.state as unknown as PlayerProfile;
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
