
import {
  DemoAccount,
  BusinessProfile,
  DemoSession,
} from "@/types/auth";

// Centralized localStorage keys.
export const STORAGE_KEYS = {
  ACCOUNT: "mdp-account",
  BUSINESS: "mdp-business",
  SESSION: "mdp-session",
  THEME: "mdp-theme",
};

// Read and parse saved information.
function readStorage<T>(key: string): T | null {
  if (typeof window === "undefined") return null;

  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : null;
  } catch {
    return null;
  }
}

// Save information.
function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getAccount: () =>
    readStorage<DemoAccount>(STORAGE_KEYS.ACCOUNT),

  saveAccount: (account: DemoAccount) =>
    writeStorage(STORAGE_KEYS.ACCOUNT, account),

  getBusiness: () =>
    readStorage<BusinessProfile>(STORAGE_KEYS.BUSINESS),

  saveBusiness: (business: BusinessProfile) =>
    writeStorage(STORAGE_KEYS.BUSINESS, business),

  getSession: () =>
    readStorage<DemoSession>(STORAGE_KEYS.SESSION),

  saveSession: (session: DemoSession) =>
    writeStorage(STORAGE_KEYS.SESSION, session),

  clearSession: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  },

  getTheme: () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(STORAGE_KEYS.THEME);
  },

  saveTheme: (theme: "light" | "dark") => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    }
  },
};
