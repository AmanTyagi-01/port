"use client";
import React, { useRef } from "react";
import {
  motion, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * SCROLLYTELLING + EXPRESSIVE / KINETIC TYPOGRAPHY
 * Pinned, scroll-scrubbed scene (original implementation, technique
 * inspired by motion-design references — no copied assets or copy):
 *  - a full-width hairline pins in the upper third with an opaque node
 *  - giant serif lines rise toward it, letters brighten left-to-right
 *  - at the line the text is HARD-CLIPPED (overflow mask whose top
 *    edge is the line) so words slide under it and vanish slice by
 *    slice — never a fade. Scrolling up reverses everything.
 *  - background inverts mint-ivory -> black during the same scrub
 *  - a cropped outline name pans horizontally, velocity-skewed
 * Reduced motion: static stacked statement, no pinning/scrub.
 */

const LINES = ["I build", "intelligent", "products", "people can", "actually use."];
const TOTAL = LINES.join("").length;

function ScrubLetter({ ch, index, progress }: { ch: string; index: number; progress: MotionValue<number> }) {
  const start = 0.06 + (index / TOTAL) * 0.62;
  const opacity = useTransform(progress, [start, start + 0.08], [0.16, 1]);
  const y = useTransform(progress, [start, start + 0.08], ["0.14em", "0em"]);
  return (
    <motion.span aria-hidden className="inline-block will-change-transform" style={{ opacity, y }}>
      {ch === " " ? "\u00A0" : ch}
    </motion.span>
  );
}

export function Scrollytelling() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });

  const bg = useTransform(p, [0, 0.22, 0.85, 1], ["#E4F0E8", "#050706", "#050706", "#050706"]);
  const fg = useTransform(p, [0, 0.22], ["#0A0D0B", "#F2F5F1"]);
  const lineColor = useTransform(p, [0, 0.22], ["rgba(10,13,11,0.55)", "rgba(167,232,204,0.85)"]);
  // Text block rises through the mask; top edge of mask = the line.
  const textY = useTransform(p, [0, 1], reduced ? ["0vh", "0vh"] : ["46vh", "-78vh"]);
  const nameX = useTransform(p, [0, 1], reduced ? ["0%", "0%"] : ["6%", "-38%"]);
  const nodeScale = useTransform(p, [0, 0.5, 1], [1, 1.35, 1]);
  const nodeRotate = useTransform(p, [0, 1], [0, 270]);
  const cap1 = useTransform(p, [0.02, 0.12, 0.3, 0.4], [0, 1, 1, 0]);
  const cap2 = useTransform(p, [0.42, 0.52, 0.68, 0.78], [0, 1, 1, 0]);
  const cap3 = useTransform(p, [0.8, 0.9, 1], [0, 1, 1]);

  if (reduced) {
    return (
      <section aria-label="Statement" className="bg-[#050706] px-5 py-24 text-[#F2F5F1] sm:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#34C08D]">Scrollytelling</p>
        <h2 className="mt-6 font-serif text-5xl leading-[1.02] sm:text-7xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>
          I build <em className="text-[#A7E8CC]">intelligent</em> products people can actually use.
        </h2>
      </section>
    );
  }

  let idx = -1;
  return (
    <section ref={ref} aria-label="Scrollytelling statement" className="relative h-[340vh]">
      <motion.div style={{ backgroundColor: bg, color: fg }} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* chapter label */}
        <div className="absolute left-5 top-24 z-20 flex items-center gap-3 sm:left-10">
          <span className="h-2 w-2 rotate-45 bg-[#34C08D]" aria-hidden />
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] opacity-80">
            Scrollytelling — text under the line
          </span>
        </div>
        <div className="absolute right-5 top-24 z-20 font-mono text-[11px] uppercase tracking-[0.3em] opacity-60 sm:right-10">
          Scroll
        </div>

        {/* THE LINE + occluding node (above text, below labels) */}
        <motion.div aria-hidden style={{ backgroundColor: lineColor }}
          className="absolute inset-x-0 top-[30%] z-10 h-px" />
        <motion.div aria-hidden style={{ backgroundColor: bg, scale: nodeScale, rotate: nodeRotate }}
          className="absolute left-1/2 top-[30%] z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#34C08D]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#34C08D]" />
        </motion.div>

        {/* MASK: top edge aligns exactly with the line -> hard clip */}
        <div className="absolute inset-x-0 bottom-0 top-[30%] overflow-hidden">
          <motion.h2
            aria-label="I build intelligent products people can actually use."
            style={{ y: textY, fontFamily: "var(--font-serif, Georgia, serif)" }}
            className="px-5 pt-[6vh] font-serif text-[15.5vw] font-medium leading-[1.04] tracking-tight will-change-transform sm:px-10 sm:text-[11vw] lg:text-[8.5rem]"
          >
            {LINES.map((line, li) => (
              <span key={line} className={`block ${li === 1 ? "italic text-[#34C08D]" : ""}`}>
                {line.split("").map((ch, ci) => {
                  idx += 1;
                  return <ScrubLetter key={ci} ch={ch} index={idx} progress={p} />;
                })}
              </span>
            ))}
          </motion.h2>
        </div>

        {/* captions cross-fade with scrub (controlled timing) */}
        <div className="absolute bottom-[16%] left-5 z-20 max-w-xs text-sm leading-relaxed opacity-90 sm:left-10">
          <motion.p style={{ opacity: cap1 }} className="absolute bottom-0 left-0 w-72">
            Flutter apps, full-stack products and AI tools — one continuous story, not separate pages.
          </motion.p>
          <motion.p style={{ opacity: cap2 }} className="absolute bottom-0 left-0 w-72">
            InternSpark and Thiranex taught me to ship: APIs, interfaces, automation, data.
          </motion.p>
          <motion.p style={{ opacity: cap3 }} className="absolute bottom-0 left-0 w-72">
            Keep scrolling — the projects below render live, in real time.
          </motion.p>
        </div>

        {/* cropped kinetic outline name panning with scroll */}
        <motion.div aria-hidden style={{ x: nameX }}
          className="premium-outline-text pointer-events-none absolute -bottom-[4vw] left-0 select-none whitespace-nowrap font-serif text-[18vw] font-semibold italic leading-none will-change-transform">
          Aman Tyagi — Aman Tyagi
        </motion.div>
      </motion.div>
    </section>
  );
}
