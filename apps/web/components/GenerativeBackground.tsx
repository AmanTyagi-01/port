"use client";

import { useEffect, useRef } from "react";
import { useThemeStore, THEMES } from "@/providers/theme-store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DECODE_MAP } from "@/lib/binary-decode";

// Theme accent colors live here (not in the Zustand store) because the
// canvas drawing code needs raw RGB values for compositing, while the
// CSS layer reads the same colors from styles/theme.css custom
// properties. Keeping one source of truth for *both* would require
// reading computed CSS back into JS on every theme change — simpler
// to duplicate these six small color pairs once, here, with a
// comment pointing at the CSS file they must stay in sync with.
const THEME_COLORS: Record<string, { accent: string; accent2: string }> = {
  cyberRed: { accent: "#2AA37C", accent2: "#8FD8B8" },
  auroraPurple: { accent: "#9DB3A8", accent2: "#7FB89E" },
  emeraldMatrix: { accent: "#34C08D", accent2: "#7ED3AC" },
  oceanBlue: { accent: "#8FB8A6", accent2: "#7FB89E" },
  midnightGold: { accent: "#7ED3AC", accent2: "#2AA37C" },
  minimalWhite: { accent: "#8FB8A6", accent2: "#9DB3A8" },
};

function hexToRgb(hex: string) {
  const m = hex.replace("#", "");
  return {
    r: parseInt(m.substring(0, 2), 16),
    g: parseInt(m.substring(2, 4), 16),
    b: parseInt(m.substring(4, 6), 16),
  };
}

function rgba({ r, g, b }: { r: number; g: number; b: number }, a: number) {
  return `rgba(${r},${g},${b},${a})`;
}

export function GenerativeBackground() {
  const themeId = useThemeStore((s) => s.themeId);
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // PERF: fixed full-screen canvas behind opaque sections — render
    // at DPR 1 and ~30fps, pause when tab hidden. Was full DPR, 60fps, always.
    const dpr = 1;
    let w = (canvas.width = canvas.offsetWidth * dpr);
    let h = (canvas.height = canvas.offsetHeight * dpr);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth * dpr;
      h = canvas.height = canvas.offsetHeight * dpr;
    };
    window.addEventListener("resize", onResize);

    const mode = THEMES[themeId].mode;
    const colors = THEME_COLORS[themeId];
    const accentRGB = hexToRgb(colors.accent);
    const accent2RGB = hexToRgb(colors.accent2);
    const count = mode === "minimal" ? 16 : mode === "matrix" ? 40 : 30;

    type BinaryParticle = { x: number; y: number; speed: number; char: string; size: number; opacity: number; flipTimer: number };
    type MatrixCol = { x: number; y: number; speed: number; len: number; chars: string[] };
    type AuroraParticle = { x: number; y: number; r: number; speed: number; drift: number; opacity: number };
    type OceanWave = { offset: number; amp: number; speed: number; opacity: number };
    type GoldParticle = { x: number; y: number; r: number; speed: number; twinkle: number; opacity: number };
    type MinimalParticle = { x: number; y: number; r: number; speed: number; opacity: number };
    type DecodeCell = { x: number; y: number; char: string; flipTimer: number; size: number };

    let binaryParticles: BinaryParticle[] = [];
    let matrixCols: MatrixCol[] = [];
    let auroraParticles: AuroraParticle[] = [];
    let oceanWaves: OceanWave[] = [];
    let goldParticles: GoldParticle[] = [];
    let minimalParticles: MinimalParticle[] = [];
    let decodeCells: DecodeCell[] = [];
    let decodeStart: number | null = null;

    // Hidden feature timing per spec section 45: every 20s the binary
    // rain rearranges into "AMAN TYAGI", holds for 2s, then dissolves.
    const DECODE_DELAY_MS = 20000;
    const DECODE_HOLD_MS = 2000;
    const DECODE_FORM_MS = 900;
    const DECODE_DISSOLVE_MS = 1100;

    if (mode === "binary") {
      binaryParticles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        speed: 0.3 + Math.random() * 0.8,
        char: Math.random() > 0.5 ? "1" : "0",
        size: 10 + Math.random() * 8,
        opacity: 0.08 + Math.random() * 0.25,
        flipTimer: Math.random() * 100,
      }));

      const cssW = w / dpr;
      const cssH = h / dpr;
      const cellSize = Math.max(16, Math.min(28, cssW / (DECODE_MAP.totalCols + 4)));
      const gridW = DECODE_MAP.totalCols * cellSize;
      const gridH = DECODE_MAP.totalRows * cellSize;
      const originX = (cssW - gridW) / 2;
      const originY = (cssH - gridH) / 2;
      decodeCells = DECODE_MAP.cells.map((c) => ({
        x: originX + c.col * cellSize,
        y: originY + c.row * cellSize,
        char: Math.random() > 0.5 ? "1" : "0",
        flipTimer: Math.random() * 40,
        size: cellSize * 0.78,
      }));
      decodeStart = performance.now() + DECODE_DELAY_MS;
    } else if (mode === "matrix") {
      const cols = Math.floor(w / 30);
      matrixCols = Array.from({ length: cols }, (_, i) => ({
        x: i * 18,
        y: Math.random() * h - h,
        speed: 1.5 + Math.random() * 3,
        len: 6 + Math.floor(Math.random() * 14),
        chars: Array.from({ length: 20 }, () => (Math.random() > 0.5 ? "1" : "0")),
      }));
    } else if (mode === "aurora") {
      auroraParticles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.5 + Math.random() * 1.8,
        speed: 0.05 + Math.random() * 0.15,
        drift: Math.random() * Math.PI * 2,
        opacity: 0.2 + Math.random() * 0.5,
      }));
    } else if (mode === "ocean") {
      oceanWaves = Array.from({ length: 5 }, (_, i) => ({
        offset: i * 80,
        amp: 18 + i * 6,
        speed: 0.0006 + i * 0.0002,
        opacity: 0.06 + i * 0.02,
      }));
    } else if (mode === "gold") {
      goldParticles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.4 + Math.random() * 1.4,
        speed: 0.08 + Math.random() * 0.18,
        twinkle: Math.random() * Math.PI * 2,
        opacity: 0.2 + Math.random() * 0.5,
      }));
    } else if (mode === "minimal") {
      minimalParticles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1,
        speed: 0.03 + Math.random() * 0.06,
        opacity: 0.15 + Math.random() * 0.2,
      }));
    }

    let t = 0;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      t += 1;

      if (mode === "binary") {
        binaryParticles.forEach((p) => {
          p.y += p.speed * dpr;
          if (p.y > h) p.y = -20;
          p.flipTimer -= 1;
          if (p.flipTimer <= 0) {
            p.char = Math.random() > 0.5 ? "1" : "0";
            p.flipTimer = 60 + Math.random() * 120;
          }
          ctx.fillStyle = rgba(accentRGB, p.opacity);
          ctx.font = `${p.size * dpr}px "JetBrains Mono", monospace`;
          ctx.fillText(p.char, p.x, p.y);
        });

        if (decodeStart !== null) {
          const now = performance.now();
          const elapsed = now - decodeStart;
          const formEnd = DECODE_FORM_MS;
          const holdEnd = formEnd + DECODE_HOLD_MS;
          const dissolveEnd = holdEnd + DECODE_DISSOLVE_MS;

          if (elapsed >= 0 && elapsed <= dissolveEnd) {
            let alpha = 0;
            if (elapsed < formEnd) alpha = elapsed / formEnd;
            else if (elapsed < holdEnd) alpha = 1;
            else alpha = 1 - (elapsed - holdEnd) / DECODE_DISSOLVE_MS;
            alpha = Math.max(0, Math.min(1, alpha));

            ctx.save();
            decodeCells.forEach((c) => {
              c.flipTimer -= 1;
              if (c.flipTimer <= 0 && alpha < 0.98) {
                c.char = Math.random() > 0.5 ? "1" : "0";
                c.flipTimer = 8 + Math.random() * 20;
              }
              ctx.font = `${c.size * dpr}px "JetBrains Mono", monospace`;
              ctx.fillStyle = rgba(accentRGB, 0.15 + alpha * 0.85);
              ctx.fillText(c.char, c.x * dpr, c.y * dpr);
            });
            ctx.restore();
          } else if (elapsed > dissolveEnd) {
            decodeStart = now + DECODE_DELAY_MS;
          }
        }
      } else if (mode === "matrix") {
        ctx.font = `${14 * dpr}px "JetBrains Mono", monospace`;
        matrixCols.forEach((col) => {
          col.y += col.speed * dpr;
          if (col.y > h + col.len * 18 * dpr) col.y = -col.len * 18 * dpr;
          col.chars.forEach((ch, i) => {
            const yy = col.y - i * 18 * dpr;
            if (yy < 0 || yy > h) return;
            const fade = 1 - i / col.chars.length;
            ctx.fillStyle = i === 0 ? rgba(accent2RGB, 0.95) : rgba(accentRGB, fade * 0.4);
            ctx.fillText(ch, col.x * dpr, yy);
            if (Math.random() < 0.01) col.chars[i] = Math.random() > 0.5 ? "1" : "0";
          });
        });
      } else if (mode === "aurora") {
        auroraParticles.forEach((p) => {
          p.drift += p.speed * 0.02;
          p.y -= p.speed * dpr;
          p.x += Math.sin(p.drift) * 0.3;
          if (p.y < -10) p.y = h + 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * dpr, 0, Math.PI * 2);
          ctx.fillStyle = rgba(t % 200 < 100 ? accentRGB : accent2RGB, p.opacity);
          ctx.fill();
        });
      } else if (mode === "ocean") {
        oceanWaves.forEach((wave, i) => {
          ctx.beginPath();
          ctx.moveTo(0, h * 0.6 + wave.offset * dpr);
          for (let x = 0; x <= w; x += 20) {
            const y = h * 0.6 + wave.offset * dpr + Math.sin(x * 0.01 + t * wave.speed) * wave.amp * dpr;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(w, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fillStyle = rgba(i % 2 === 0 ? accentRGB : accent2RGB, wave.opacity);
          ctx.fill();
        });
      } else if (mode === "gold") {
        goldParticles.forEach((p) => {
          p.y -= p.speed * dpr;
          p.twinkle += 0.05;
          if (p.y < -10) p.y = h + 10;
          const tw = (Math.sin(p.twinkle) + 1) / 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * dpr, 0, Math.PI * 2);
          ctx.fillStyle = rgba(accentRGB, p.opacity * tw);
          ctx.fill();
        });
      } else if (mode === "minimal") {
        minimalParticles.forEach((p) => {
          p.y += p.speed * dpr;
          if (p.y > h) p.y = -10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * dpr, 0, Math.PI * 2);
          ctx.fillStyle = rgba(accentRGB, p.opacity);
          ctx.fill();
        });
      }

    }

    // ~30fps throttle + hidden-tab pause: this layer is ambient,
    // half rate is invisible and halves its CPU/GPU cost.
    let last = 0;
    const loop = (now: number) => {
      rafRef.current = requestAnimationFrame(loop);
      if (document.hidden || now - last < 33) return;
      last = now;
      draw();
    };
    if (reducedMotion) draw();
    else rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [themeId, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
      style={{ opacity: THEMES[themeId].mode === "minimal" ? 0.6 : 0.85 }}
    />
  );
}
