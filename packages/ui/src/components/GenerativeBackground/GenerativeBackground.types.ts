import type { ThemeId } from "@portfolio-os/types";

export interface GenerativeBackgroundProps {
  /** The theme controls which canvas animation mode is used.
   *  Changing this prop swaps the entire animation system without a reload. */
  themeId: ThemeId;
  /** If true, reduces all animation to a single static frame — respects
   *  the OS prefers-reduced-motion setting. */
  reducedMotion?: boolean;
  /** Canvas opacity. Defaults to 0.85 (0.6 for minimal/light theme). */
  opacity?: number;
}

/** Internal particle types — not exposed outside this component */
export type BinaryParticle = {
  x: number;
  y: number;
  speed: number;
  char: "0" | "1";
  size: number;
  opacity: number;
  flipTimer: number;
};

export type MatrixColumn = {
  x: number;
  y: number;
  speed: number;
  len: number;
  chars: ("0" | "1")[];
};

export type AuroraParticle = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  opacity: number;
};

export type OceanWave = {
  offset: number;
  amp: number;
  speed: number;
  opacity: number;
};

export type GoldParticle = {
  x: number;
  y: number;
  r: number;
  speed: number;
  twinkle: number;
  opacity: number;
};

export type DecodeCell = {
  x: number;
  y: number;
  char: "0" | "1";
  flipTimer: number;
  size: number;
};
