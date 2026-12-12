"use client";

import { useEffect, useRef } from "react";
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
