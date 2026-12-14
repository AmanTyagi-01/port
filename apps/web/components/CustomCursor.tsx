"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Interactive custom cursor (fine pointers only): emerald dot tracks
 * instantly, a ring trails with spring lag, expands over links /
 * buttons, and shows a label over [data-cursor-label] zones.
 * Native cursor stays visible; touch devices never see this.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"idle" | "hover" | "label">("idle");
  const [label, setLabel] = useState("");
  const mx = useMotionValue(-100); const my = useMotionValue(-100);
  const rx = useSpring(mx, { stiffness: 260, damping: 24, mass: 0.6 });
  const ry = useSpring(my, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
    // PERF: only setState when the state/label actually changes —
    // was re-rendering on every pointermove event.
    let curState = "idle"; let curLabel = "";
    const move = (e: PointerEvent) => {
      mx.set(e.clientX); my.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest?.("[data-cursor-label]") as HTMLElement | null;
      const next = labelled ? "label" : t?.closest?.("a, button, [role='tab']") ? "hover" : "idle";
      const nextLabel = labelled?.dataset.cursorLabel ?? "";
      if (next !== curState) { curState = next; setState(next as typeof state); }
      if (nextLabel !== curLabel) { curLabel = nextLabel; setLabel(nextLabel); }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  if (!enabled) return null;
  const size = state === "label" ? 72 : state === "hover" ? 52 : 34;
  return (
    <>
      <motion.div aria-hidden style={{ x: mx, y: my }}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#34C08D]" />
      <motion.div aria-hidden style={{ x: rx, y: ry }}
        animate={{ width: size, height: size, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="pointer-events-none fixed left-0 top-0 z-[89] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#34C08D]/80 bg-[#34C08D]/10">
        {state === "label" && (
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#A7E8CC]">{label}</span>
        )}
      </motion.div>
    </>
  );
}
