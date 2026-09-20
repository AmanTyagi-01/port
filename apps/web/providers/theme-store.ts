import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ThemeId } from "@/types/api";

export interface ThemeConfig {
  id: ThemeId;
  label: string;
  sub: string;
  mode: "binary" | "aurora" | "matrix" | "ocean" | "gold" | "minimal";
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  cyberRed: { id: "cyberRed", label: "Cyber Red", sub: "Binary Hacker", mode: "binary" },
  auroraPurple: { id: "auroraPurple", label: "Aurora Purple", sub: "AI Theme", mode: "aurora" },
  emeraldMatrix: { id: "emeraldMatrix", label: "Emerald Matrix", sub: "Matrix", mode: "matrix" },
  oceanBlue: { id: "oceanBlue", label: "Ocean Blue", sub: "Calm Focus", mode: "ocean" },
  midnightGold: { id: "midnightGold", label: "Midnight Gold", sub: "Luxury", mode: "gold" },
  minimalWhite: { id: "minimalWhite", label: "Minimal White", sub: "Recruiter Friendly", mode: "minimal" },
};

interface ThemeState {
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
}

/**
 * Persisted to localStorage so a returning visitor's theme choice
 * survives a reload. The `data-theme` attribute on <html> (set by
 * ThemeProvider, see providers/theme-provider.tsx) is what actually
 * drives the CSS variables in styles/theme.css — this store is just
 * the source of truth React reads from.
 */
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      themeId: "emeraldMatrix",
      setThemeId: (id) => set({ themeId: id }),
    }),
    { name: "portfolio-os-theme" }
  )
);
