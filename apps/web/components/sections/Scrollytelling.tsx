"use client";
import React, { useRef } from "react";
import {
  motion, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * SCROLLYTELLING + EXPRESSIVE / KINETIC TYPOGRAPHY (reworked 2026-12-13)
 * Pinned, scroll-scrubbed scene — original implementation, technique
 * inspired by motion-design references, no copied assets or copy.
 *
 * Fix notes (Aman's screenshots showed a huge empty black void):
 *  - the giant text is ALREADY on screen when the scene pins (it used
 *    to start 46vh below the mask at 16% opacity, i.e. invisible), and
 *    it travels in % of its own height so it fully vanishes under the
 *    line at every viewport size — never a dead/empty scroll stretch
 *  - letters start at 42% opacity (clearly readable) and brighten to
 *    full ivory/emerald left-to-right
 *  - the hairline + occluding node are always visible: 2px emerald
 *    gradient with glow, end diamonds, opaque node disc
 *  - background visibly inverts mint-ivory -> deep emerald-black over
 *    a grid + aurora glow, so the dark phase is never a plain void
 *  - captions live in a dark-glass card (readable on light AND dark),
 *    first caption visible from the start; an end pill appears once
 *    the text has vanished so the final stretch still says something
 *  - scene shortened 340vh -> 260vh; outline name shrunk/faded behind
 * Reduced motion: static statement on the same emerald-black ground.
 */

const LINES = ["I build", "intelligent", "products", "people can", "actually use."];
const TOTAL = LINES.join("").length;

function ScrubLetter({ ch, index, progress }: { ch: string; index: number; progress: MotionValue<number> }) {
  const start = (index / TOTAL) * 0.55;
  const opacity = useTransform(progress, [start, start + 0.1], [0.42, 1]);
  const y = useTransform(progress, [start, start + 0.1], ["0.1em", "0em"]);
  return (
    <motion.span aria-hidden className="inline-block" style={{ opacity, y }}>
      {ch === " " ? "\u00A0" : ch}
    </motion.span>
  );
}

const CAPTIONS = [
  "Flutter apps, full-stack products and AI tools — one continuous story, not separate pages.",
  "InternSpark and Thiranex taught me to ship: APIs, interfaces, automation, data.",
  "OpenIntel, Styllo, CareerSwipe AI — keep scrolling, they render live below.",
];

export function Scrollytelling() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });

  // PERF: background inversion as an opacity crossfade of a mint
  // layer over the dark ground (compositor) instead of animating
  // backgroundColor on a full-viewport element (paint every frame).
  const mintOpacity = useTransform(p, [0, 0.38], [1, 0]);
  const bg = "#08130D";
  const fg = useTransform(p, [0, 0.38], ["#0A0D0B", "#F2F5F1"]);
  // Text rises through the mask; top edge of mask = the line. %-based
  // travel guarantees: visible at pin, fully vanished by ~90% scroll.
  const textY = useTransform(p, [0, 0.95, 1], ["10%", "-112%", "-112%"]);
  const nameX = useTransform(p, [0, 1], ["2%", "-26%"]);
  const nodeScale = useTransform(p, [0, 0.5, 1], [1, 1.3, 1]);
  const nodeRotate = useTransform(p, [0, 1], [0, 270]);
  const glowScale = useTransform(p, [0, 1], [0.85, 1.25]);
  const glowOpacity = useTransform(p, [0, 0.38, 1], [0.35, 0.8, 1]);
  const cap1 = useTransform(p, [0, 0.3, 0.4], [1, 1, 0]);
  const cap2 = useTransform(p, [0.36, 0.46, 0.66, 0.76], [0, 1, 1, 0]);
  const cap3 = useTransform(p, [0.7, 0.8, 0.9, 0.95], [0, 1, 1, 0]);
  const caps = [cap1, cap2, cap3];
  // Caption card fully disappears once no caption is active — never
  // an empty outlined box in the scene tail.
  const capBoxOpacity = useTransform(p, [0.9, 0.95], [1, 0]);
  const capBoxVisibility = useTransform(p, (v) => (v >= 0.95 ? "hidden" : "visible"));
  const endOpacity = useTransform(p, [0.84, 0.92], [0, 1]);
  const endY = useTransform(p, [0.84, 0.92], [24, 0]);
  const endScale = useTransform(p, [0.84, 0.92], [0.9, 1]);

  if (reduced) {
    return (
      <section aria-label="Statement" className="relative overflow-hidden bg-[#08130D] px-5 py-24 text-[#F2F5F1] sm:px-10">
        <div aria-hidden className="editorial-dots pointer-events-none absolute inset-0 opacity-50" />
        <div aria-hidden className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#34C08D]/20" />
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#34C08D]">Scrollytelling</p>
          <div aria-hidden className="relative mt-10 h-[2px] bg-gradient-to-r from-transparent via-[#34C08D] to-transparent">
            <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#34C08D] bg-[#08130D]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#34C08D]" />
            </span>
          </div>
          <h2 className="mt-14 font-serif text-5xl leading-[1.05] sm:text-7xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>
            I build <em className="text-[#34C08D]">intelligent</em> products people can actually use.
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-[#C9DCD0]">{CAPTIONS[0]}</p>
        </div>
      </section>
    );
  }

  let idx = -1;
  return (
    <section ref={ref} aria-label="Scrollytelling statement" className="relative h-[200vh]">
      <motion.div style={{ backgroundColor: bg, color: fg }} className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div aria-hidden style={{ opacity: mintOpacity }} className="pointer-events-none absolute inset-0 bg-[#E9F4EC]" />
        {/* ground: grid + aurora glow so no phase is an empty void */}
        <div aria-hidden className="editorial-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(75%_65%_at_50%_45%,black,transparent)]" />
        <motion.div aria-hidden style={{ scale: glowScale, opacity: glowOpacity, x: "-50%", y: "-50%" }}
          className="pointer-events-none absolute left-1/2 top-[58%] h-[62vmin] w-[62vmin] rounded-full will-change-transform"
          // emerald aurora core + ring
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(52,192,141,0.28)_0%,rgba(52,192,141,0.08)_45%,transparent_70%)]" />
          <div className="absolute inset-[12%] rounded-full border border-[#34C08D]/25" />
          <div className="absolute inset-[30%] rounded-full border border-[#34C08D]/15" />
        </motion.div>

        {/* cropped kinetic outline name — behind everything, faint */}
        <motion.div aria-hidden style={{ x: nameX }}
          className="premium-outline-text pointer-events-none absolute bottom-[1%] left-0 z-0 select-none whitespace-nowrap font-serif text-[11vw] font-semibold italic leading-none opacity-60 will-change-transform">
          Aman Tyagi — Aman Tyagi
        </motion.div>

        {/* chapter labels: dark-glass pills, readable on light + dark */}
        <div className="absolute left-5 top-24 z-20 sm:left-10">
          <span className="flex items-center gap-2.5 rounded-full border border-[#34C08D]/40 bg-[#04120B]/85 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.3em] text-[#A7E8CC]">
            <span className="h-2 w-2 rotate-45 bg-[#34C08D]" aria-hidden />
            Scrollytelling — text under the line
          </span>
        </div>
        <div className="absolute right-5 top-24 z-20 hidden sm:right-10 sm:block">
          <span className="rounded-full border border-[#34C08D]/40 bg-[#04120B]/85 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.3em] text-[#A7E8CC]">
            Scroll ↓
          </span>
        </div>

        {/* THE LINE + occluding node — always visible, above the text */}
        <div aria-hidden
          className="absolute inset-x-0 top-[27%] z-10 h-[2px] bg-gradient-to-r from-[#34C08D]/10 via-[#34C08D] to-[#34C08D]/10 shadow-[0_0_18px_rgba(52,192,141,0.65)]" />
        <span aria-hidden className="absolute left-5 top-[27%] z-10 h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-[#34C08D] sm:left-10" />
        <span aria-hidden className="absolute right-5 top-[27%] z-10 h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-[#34C08D] sm:right-10" />
        <motion.div aria-hidden style={{ scale: nodeScale, rotate: nodeRotate, x: "-50%", y: "-50%" }}
          className="absolute left-1/2 top-[27%] z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#34C08D] bg-[#08130D] shadow-[0_0_28px_rgba(52,192,141,0.55)]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#34C08D]" />
          <span className="absolute inset-2 rounded-full border border-[#34C08D]/40" />
        </motion.div>

        {/* MASK: top edge aligns exactly with the line -> hard clip */}
        <div className="absolute inset-x-0 bottom-0 top-[27%] z-[5] overflow-hidden">
          <motion.h2
            aria-label="I build intelligent products people can actually use."
            style={{
              y: textY,
              fontFamily: "var(--font-serif, Georgia, serif)",
              fontSize: "clamp(2.75rem, 8.6vw, 6.75rem)",
            }}
            className="px-5 pt-[4vh] font-serif font-medium leading-[1.02] tracking-tight will-change-transform sm:px-10"
          >
            {LINES.map((line, li) => (
              <span key={line} className={`block ${li === 1 ? "italic text-[#149A6B]" : ""}`}>
                {line.split("").map((ch, ci) => {
                  idx += 1;
                  return <ScrubLetter key={ci} ch={ch} index={idx} progress={p} />;
                })}
              </span>
            ))}
          </motion.h2>
        </div>

        {/* end pill: appears once the words have vanished under the line */}
        <motion.div aria-hidden style={{ opacity: endOpacity, y: endY, scale: endScale, x: "-50%" }}
          className="absolute left-1/2 top-[40%] z-20">
          <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-[#34C08D] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#04120B] shadow-[0_16px_40px_-10px_rgba(52,192,141,0.8)]">
            Projects below — rendered live ↓
          </span>
        </motion.div>

        {/* captions: dark-glass card, first one visible immediately */}
        <motion.div style={{ opacity: capBoxOpacity, visibility: capBoxVisibility }}
          className="absolute bottom-[5%] right-5 z-20 h-[5.25rem] w-[min(18.5rem,calc(100vw-2.5rem))] rounded-2xl border border-[#34C08D]/35 bg-[#04120B]/85 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] sm:right-10">
          {CAPTIONS.map((text, i) => (
            <motion.p key={text} style={{ opacity: caps[i] }}
              className="absolute inset-0 flex items-center px-5 text-sm leading-relaxed text-[#E4F0E8]">
              {text}
            </motion.p>
          ))}
        </motion.div>

        {/* scene progress rail */}
        <div aria-hidden className="absolute right-4 top-1/2 z-20 h-40 w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-[#34C08D]/25 sm:right-6">
          <motion.div style={{ scaleY: p }} className="h-full w-full origin-top bg-[#34C08D]" />
        </div>
      </motion.div>
    </section>
  );
}
