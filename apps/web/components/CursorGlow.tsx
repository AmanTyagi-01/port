"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { useThemeStore, THEMES } from "@/providers/theme-store";

const THEME_GLOW: Record<string, string> = {
  cyberRed: "rgba(201, 123, 106,0.45)",
  auroraPurple: "rgba(182, 169, 154,0.45)",
  emeraldMatrix: "rgba(198,167,121,0.45)",
  oceanBlue: "rgba(154, 168, 184,0.45)",
  midnightGold: "rgba(216, 190, 150,0.4)",
  minimalWhite: "rgba(154, 168, 184,0.18)",
};

export function CursorGlow() {
  const themeId = useThemeStore((s) => s.themeId);
  const isLight = THEMES[themeId].mode === "minimal";
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  // Soft spring lag = glow trails the cursor like silk, never snaps.
  const x = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.9 });
  const y = useSpring(my, { stiffness: 55, damping: 18, mass: 0.9 });
  const vx = useVelocity(x);
  const stretch = useTransform(vx, [-900, 0, 900], [1.25, 1, 1.25]);
  const scaleX = useSpring(stretch, { stiffness: 90, damping: 20 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => { mx.set(e.clientX - 200); my.set(e.clientY - 200); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  if (isLight) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 z-[1] hidden h-[400px] w-[400px] rounded-full pointer-events-none will-change-transform md:block"
      style={{
        x, y, scaleX,
        background: `radial-gradient(circle, ${THEME_GLOW[themeId]} 0%, transparent 70%)`,
        mixBlendMode: "screen",
      }}
    />
  );
}
