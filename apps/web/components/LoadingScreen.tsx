"use client";

import { useEffect, useState } from "react";
import { useThemeStore } from "@/providers/theme-store";

const THEME_ACCENTS: Record<string, { accent: string; accent2: string }> = {
  cyberRed: { accent: "#FF3B3B", accent2: "#FF6B6B" },
  auroraPurple: { accent: "#8B5CF6", accent2: "#06B6D4" },
  emeraldMatrix: { accent: "#22C55E", accent2: "#4ADE80" },
  oceanBlue: { accent: "#3B82F6", accent2: "#06B6D4" },
  midnightGold: { accent: "#FACC15", accent2: "#F97316" },
  minimalWhite: { accent: "#3B82F6", accent2: "#8B5CF6" },
};

const BOOT_STEPS = [
  "Loading components...",
  "Connecting GitHub...",
  "Initializing AI...",
  "Loading projects...",
  "Rendering UI...",
  "Portfolio ready.",
];

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const themeId = useThemeStore((s) => s.themeId);
  const colors = THEME_ACCENTS[themeId];

  const [stepIdx, setStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [logoPhase, setLogoPhase] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const stepDuration = 420;
    let i = 0;
    const stepTimer = setInterval(() => {
      i += 1;
      if (i < BOOT_STEPS.length) setStepIdx(i);
      else clearInterval(stepTimer);
    }, stepDuration);

    const progressTimer = setInterval(() => {
      setProgress((p) => {
        const next = p + (100 - p) * 0.12 + 0.6;
        return next >= 99.5 ? 100 : next;
      });
    }, 60);

    const totalBootTime = stepDuration * BOOT_STEPS.length;
    const logoTimer = setTimeout(() => {
      clearInterval(progressTimer);
      setProgress(100);
      setLogoPhase(true);
    }, totalBootTime);

    const exitTimer = setTimeout(() => setExiting(true), totalBootTime + 900);
    const doneTimer = setTimeout(() => onComplete(), totalBootTime + 1350);

    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
      clearTimeout(logoTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 transition-opacity duration-500"
      style={{ background: "#050505", opacity: exiting ? 0 : 1, pointerEvents: exiting ? "none" : "auto" }}
    >
      {!logoPhase ? (
        <div className="w-full max-w-sm">
          <div className="mb-8 h-32 space-y-2 font-mono text-xs sm:text-sm">
            {BOOT_STEPS.slice(0, stepIdx + 1).map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-2"
                style={{ color: i === stepIdx ? colors.accent : "#52525b", opacity: 0, animation: "fadeIn 0.25s ease forwards" }}
              >
                <span>{i < stepIdx ? "✓" : "›"}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div
              className="h-full rounded-full transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent2})` }}
            />
          </div>
          <p className="mt-2 text-right font-mono text-[11px]" style={{ color: "#71717a" }}>
            {Math.floor(progress)}%
          </p>
        </div>
      ) : (
        <div className="text-center" style={{ opacity: 0, animation: "logoReveal 0.7s ease forwards" }}>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ fontFamily: "var(--font-heading)", color: "#fff" }}>
            AMAN<span style={{ color: colors.accent }}>.</span>TYAGI
          </h1>
          <p className="mt-2 font-mono text-xs tracking-widest" style={{ color: "#71717a" }}>
            PORTFOLIO OS v3.0
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
        @keyframes logoReveal {
          from {
            opacity: 0;
            transform: scale(0.92);
            letter-spacing: 0.15em;
          }
          to {
            opacity: 1;
            transform: scale(1);
            letter-spacing: normal;
          }
        }
      `}</style>
    </div>
  );
}
