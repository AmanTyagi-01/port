"use client";

import { useEffect, useRef } from "react";
import { useThemeStore, THEMES } from "@/providers/theme-store";

const THEME_GLOW: Record<string, string> = {
  cyberRed: "rgba(255,59,59,0.45)",
  auroraPurple: "rgba(139,92,246,0.45)",
  emeraldMatrix: "rgba(34,197,94,0.45)",
  oceanBlue: "rgba(59,130,246,0.45)",
  midnightGold: "rgba(250,204,21,0.4)",
  minimalWhite: "rgba(59,130,246,0.18)",
};

export function CursorGlow() {
  const themeId = useThemeStore((s) => s.themeId);
  const isLight = THEMES[themeId].mode === "minimal";
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      el.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  if (isLight) return null;

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 z-[1] hidden h-[400px] w-[400px] rounded-full pointer-events-none md:block"
      style={{
        background: `radial-gradient(circle, ${THEME_GLOW[themeId]} 0%, transparent 70%)`,
        transition: "transform 0.15s ease-out",
        mixBlendMode: "screen",
      }}
    />
  );
}
