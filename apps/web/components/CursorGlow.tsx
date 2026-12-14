"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useThemeStore, THEMES } from "@/providers/theme-store";

const THEME_GLOW: Record<string, string> = {
  cyberRed: "rgba(201, 123, 106,0.32)",
  auroraPurple: "rgba(157, 179, 168,0.32)",
  emeraldMatrix: "rgba(52,192,141,0.32)",
  oceanBlue: "rgba(154, 168, 184,0.32)",
  midnightGold: "rgba(126, 211, 172,0.3)",
  minimalWhite: "rgba(154, 168, 184,0.14)",
};

/**
 * PERF rewrite: was a 400px mix-blend-mode:screen layer with velocity
 * + stretch springs — blend mode forces the whole page beneath to
 * re-composite on every mouse move. Now a plain 300px radial-gradient
 * div, transform-only via one spring pair (compositor-friendly).
 */
export function CursorGlow() {
  const themeId = useThemeStore((s) => s.themeId);
  const isLight = THEMES[themeId].mode === "minimal";
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.9 });
  const y = useSpring(my, { stiffness: 55, damping: 18, mass: 0.9 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => { mx.set(e.clientX - 150); my.set(e.clientY - 150); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  if (isLight) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 z-[1] hidden h-[300px] w-[300px] rounded-full pointer-events-none md:block"
      style={{
        x, y,
        background: `radial-gradient(circle, ${THEME_GLOW[themeId]} 0%, transparent 70%)`,
      }}
    />
  );
}
