/**
 * @portfolio-os/ui — GenerativeBackground
 * Animated canvas background with 6 distinct modes (one per theme).
 * Import the component from here rather than directly from the file
 * to allow the implementation to be swapped without changing imports.
 */
export type { GenerativeBackgroundProps } from "./GenerativeBackground.types";
export { THEME_COLORS, PARTICLE_COUNT, DECODE_TIMING } from "./GenerativeBackground.constants";
// The component itself is Next.js-specific (uses "use client" + React hooks)
// and is imported directly from apps/web. Re-exported here for documentation
// completeness and to indicate where the canonical types and constants live.
