import type { ThemeId } from "@portfolio-os/types";
import { BINARY_DECODE_INTERVAL_MS, BINARY_DECODE_HOLD_MS, BINARY_DECODE_FORM_MS, BINARY_DECODE_DISSOLVE_MS } from "@portfolio-os/constants";

/** Per-theme accent colors in RGB space for canvas compositing. */
export const THEME_COLORS: Record<ThemeId, { accent: string; accent2: string }> = {
  cyberRed:     { accent: "#FF3B3B", accent2: "#FF6B6B" },
  auroraPurple: { accent: "#8B5CF6", accent2: "#06B6D4" },
  emeraldMatrix:{ accent: "#22C55E", accent2: "#4ADE80" },
  oceanBlue:    { accent: "#3B82F6", accent2: "#06B6D4" },
  midnightGold: { accent: "#FACC15", accent2: "#F97316" },
  minimalWhite: { accent: "#3B82F6", accent2: "#8B5CF6" },
} as const;

/** Particle counts per background mode. */
export const PARTICLE_COUNT: Record<string, number> = {
  binary:   60,
  matrix:   80,
  aurora:   60,
  ocean:     5,
  gold:     60,
  minimal:  26,
} as const;

/** Timing for the binary-decode hidden feature (spec section 135). */
export const DECODE_TIMING = {
  delayMs:    BINARY_DECODE_INTERVAL_MS,
  holdMs:     BINARY_DECODE_HOLD_MS,
  formMs:     BINARY_DECODE_FORM_MS,
  dissolveMs: BINARY_DECODE_DISSOLVE_MS,
} as const;
