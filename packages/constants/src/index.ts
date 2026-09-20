import type { ThemeId } from "@portfolio-os/types";

/* ── Design Tokens — section 153 ────────────────────────────── */
export const BORDER_RADIUS = {
  sm: "6px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  "2xl": "24px",
  full: "9999px",
} as const;

export const SHADOWS = {
  soft: "0 2px 8px rgba(0,0,0,0.12)",
  medium: "0 4px 20px rgba(0,0,0,0.2)",
  strong: "0 8px 40px rgba(0,0,0,0.4)",
  neon: "0 0 20px var(--theme-glow)",
  glass: "0 8px 32px rgba(0,0,0,0.3)",
  floating: "0 16px 60px rgba(0,0,0,0.5)",
} as const;

export const BLUR = {
  sm: "4px",
  md: "8px",
  lg: "16px",
  xl: "24px",
  "2xl": "40px",
} as const;

/** Animation durations in milliseconds — section 153 */
export const DURATION = {
  instant: 100,
  fast: 200,
  normal: 400,
  slow: 600,
  slower: 800,
  crawl: 1200,
} as const;

/** Easing curves used throughout the animation engine — section 126 */
export const EASING = {
  /** Snappy, feels physical */
  spring: "cubic-bezier(0.16, 1, 0.3, 1)",
  /** Standard ease out */
  smooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  /** Dramatic enter */
  enter: "cubic-bezier(0, 0, 0.2, 1)",
  /** Gentle exit */
  exit: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

/* ── Responsive Breakpoints — section 154 ────────────────────── */
export const BREAKPOINTS = {
  xs: 320,
  sm: 375,
  md: 425,
  lg: 640,
  xl: 768,
  "2xl": 1024,
  "3xl": 1280,
  "4xl": 1440,
  "5xl": 1600,
  "6xl": 1920,
  "7xl": 2560,
  uhd: 3840,
} as const;

/* ── Layout — spec section 10 ────────────────────────────────── */
export const LAYOUT = {
  maxWidth: "1600px",
  contentWidth: "1400px",
  cardSpacing: "24px",
  sectionSpacing: "160px",
} as const;

/* ── Theme Configs — spec section 8/127 ─────────────────────── */
export interface ThemeConfig {
  id: ThemeId;
  label: string;
  sub: string;
  mode: "binary" | "aurora" | "matrix" | "ocean" | "gold" | "minimal";
  accent: string;
  accent2: string;
  glow: string;
  bg: string;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  cyberRed: {
    id: "cyberRed", label: "Cyber Red", sub: "Binary Hacker", mode: "binary",
    accent: "#FF3B3B", accent2: "#FF6B6B", glow: "rgba(255,59,59,0.45)", bg: "#050505",
  },
  auroraPurple: {
    id: "auroraPurple", label: "Aurora Purple", sub: "AI Theme", mode: "aurora",
    accent: "#8B5CF6", accent2: "#06B6D4", glow: "rgba(139,92,246,0.45)", bg: "#050505",
  },
  emeraldMatrix: {
    id: "emeraldMatrix", label: "Emerald Matrix", sub: "Matrix", mode: "matrix",
    accent: "#22C55E", accent2: "#4ADE80", glow: "rgba(34,197,94,0.45)", bg: "#050505",
  },
  oceanBlue: {
    id: "oceanBlue", label: "Ocean Blue", sub: "Calm Focus", mode: "ocean",
    accent: "#3B82F6", accent2: "#06B6D4", glow: "rgba(59,130,246,0.45)", bg: "#050608",
  },
  midnightGold: {
    id: "midnightGold", label: "Midnight Gold", sub: "Luxury", mode: "gold",
    accent: "#FACC15", accent2: "#F97316", glow: "rgba(250,204,21,0.4)", bg: "#070604",
  },
  minimalWhite: {
    id: "minimalWhite", label: "Minimal White", sub: "Recruiter Friendly", mode: "minimal",
    accent: "#3B82F6", accent2: "#8B5CF6", glow: "rgba(59,130,246,0.18)", bg: "#FAFAFA",
  },
} as const;

/* ── Navigation — spec section 12/98 ────────────────────────── */
export const NAV_ITEMS = [
  { href: "/", label: "Home", icon: "Home" },
  { href: "/about", label: "About", icon: "User" },
  { href: "/projects", label: "Projects", icon: "Layers" },
  { href: "/certificates", label: "Certificates", icon: "Award" },
  { href: "/blog", label: "Blog", icon: "FileText" },
  { href: "/gallery", label: "Gallery", icon: "Image" },
  { href: "/github", label: "GitHub", icon: "Github" },
  { href: "/resume", label: "Resume", icon: "Download" },
  { href: "/contact", label: "Contact", icon: "Mail" },
] as const;

/* ── Section Order — spec section 156 ───────────────────────── */
export const SECTION_ORDER = [
  "Loading",
  "Hero",
  "About",
  "Education",
  "Skills",
  "Projects",
  "Experience",
  "Certificates",
  "Achievements",
  "Resume",
  "GitHub",
  "CodingProfiles",
  "Analytics",
  "Journey",
  "Gallery",
  "Blog",
  "Testimonials",
  "Contact",
  "Footer",
] as const;

/* ── GitHub ─────────────────────────────────────────────────── */
export const GITHUB_USERNAME = "AmanTyagi-01";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const GITHUB_API_BASE = "https://api.github.com";

/* ── Binary Decode — spec section 135 ──────────────────────── */
export const BINARY_DECODE_WORD = "AMAN TYAGI";
export const BINARY_DECODE_INTERVAL_MS = 25_000;
export const BINARY_DECODE_HOLD_MS = 2_000;
export const BINARY_DECODE_FORM_MS = 900;
export const BINARY_DECODE_DISSOLVE_MS = 1_100;
