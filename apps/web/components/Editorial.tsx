"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity,
} from "framer-motion";

export const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Per-word 3D flow reveal for big serif headings.
 * VISIBLE BY DEFAULT: opacity is always 1 and words start only
 * slightly offset, so a heading can never depend on an
 * IntersectionObserver to be seen (the old y:110%/opacity:0 +
 * whileInView version left most headings permanently blank in
 * production). Reveal = transform-only, triggered by useInView
 * amount 0.1 OR a 2.5s fallback timer, whichever comes first.
 * Hover letter-wave retained.
 */
export function FlowHeading({ text, italicWord, className = "" }: { text: string; italicWord?: string; className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFallback(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const shown = reduced || inView || fallback;
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-1600, 0, 1600], [2.2, 0, -2.2]);
  const skewX = useSpring(skewRaw, { stiffness: 90, damping: 22, mass: 0.5 });
  return (
    <motion.h2 ref={ref} className={`font-serif font-medium leading-[0.95] tracking-tight ${className}`} style={{ fontFamily: "var(--font-serif, Georgia, serif)", perspective: 800, skewX: reduced ? 0 : skewX }}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block will-change-transform ${italicWord === word ? "italic text-[#178A63]" : ""}`}
            initial={false}
            animate={shown ? { y: 0, rotateX: 0, opacity: 1 } : { y: "0.32em", rotateX: -38, opacity: 1 }}
            transition={{ duration: 0.95, delay: i * 0.09, ease }}
          >
            {word.split("").map((ch, ci) => (
              <motion.span key={ci} className="inline-block will-change-transform"
                whileHover={reduced ? undefined : { y: "-0.16em", rotate: ci % 2 ? 5 : -5, scale: 1.12, color: "#34C08D" }}
                transition={{ type: "spring", stiffness: 380, damping: 14 }}>{ch}</motion.span>
            ))}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

const TONE_BG = { ivory: "#F2F5F1", obsidian: "#050706" } as const;

/**
 * Numbered editorial section shell — alternating ivory / obsidian
 * bands that melt into each other instead of cutting: a long gradient
 * blend strip at the top edge in the previous band's colour (override
 * with `blendFrom` when a marquee/same-tone band precedes it),
 * scroll-linked parallax on watermark/aurora/header, and content
 * opacity cross-fade at the edges so sections hand over like one
 * continuous page. Opacity-only on content keeps sticky working.
 */
export function EditorialSection({ id, number, eyebrow, tone, blendFrom, children }: {
  id: string; number: string; eyebrow: string; tone: "ivory" | "obsidian";
  blendFrom?: "ivory" | "obsidian"; children: React.ReactNode;
}) {
  const dark = tone === "obsidian";
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.6 });
  const watermarkY = useTransform(smooth, [0, 1], reduced ? [0, 0] : [90, -90]);
  const auroraY = useTransform(smooth, [0, 1], reduced ? [0, 0] : [60, -60]);
  const headerY = useTransform(smooth, [0, 0.5, 1], reduced ? [0, 0, 0] : [26, 0, -18]);
  const contentOpacity = useTransform(smooth, [0, 0.16, 0.84, 1], reduced ? [1, 1, 1, 1] : [0.6, 1, 1, 0.75]);
  const prev = blendFrom ?? (dark ? "ivory" : "obsidian");
  return (
    <section ref={ref} id={id} data-section={id} className={`relative overflow-x-clip px-5 py-24 sm:px-10 sm:py-32 lg:px-16 ${dark ? "editorial-obsidian" : "editorial-ivory"}`}>
      {prev !== tone && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-44 sm:h-56"
          style={{ background: `linear-gradient(180deg, ${TONE_BG[prev]} 0%, ${TONE_BG[prev]}00 100%)` }} />
      )}
      {dark ? (<>
        <motion.div aria-hidden style={{ y: auroraY }} className="aurora pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[#34C08D]/14 blur-3xl will-change-transform" />
        <motion.div aria-hidden style={{ y: auroraY }} className="aurora aurora-late pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#1B4D3E]/22 blur-3xl will-change-transform" />
        <div aria-hidden className="editorial-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_40%,black,transparent)]" />
      </>) : (
        <div aria-hidden className="editorial-dots-light pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(55%_45%_at_80%_20%,black,transparent)]" />
      )}
      <motion.div aria-hidden style={{ y: watermarkY, fontFamily: "var(--font-serif, Georgia, serif)" }}
        className={`pointer-events-none absolute -right-6 top-8 select-none font-serif text-[26vw] leading-none will-change-transform lg:text-[19rem] ${dark ? "text-white/[0.04]" : "text-[#0A0D0B]/[0.05]"}`}>{number}</motion.div>
      <motion.div style={{ opacity: contentOpacity }} className="relative z-[2] mx-auto w-full max-w-[1300px]">
        <motion.div style={{ y: headerY }} className="will-change-transform">
          <div className="mb-14 flex items-center gap-5">
            <span className="font-mono text-xs tracking-[0.35em] text-[#178A63]">{number}</span>
            <span className={`font-mono text-[11px] uppercase tracking-[0.35em] ${dark ? "text-neutral-400" : "text-neutral-500"}`}>{eyebrow}</span>
            <motion.span initial={{ scaleX: 0.35 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease }} className="editorial-rule flex-1" />
            <motion.span whileInView={{ rotate: 225 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="h-2 w-2 bg-[#34C08D]" />
          </div>
        </motion.div>
        {children}
      </motion.div>
    </section>
  );
}

/**
 * Velocity-aware infinite text-flow marquee: drifts on its own,
 * speeds up and reverses with scroll direction, then settles back —
 * physically connected to the page scroll. Static under reduced motion.
 */
export function MarqueeStrip({ items, dark = true }: { items: string[]; dark?: boolean }) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 60, damping: 28, mass: 0.6 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });
  const direction = useRef(1);
  const x = useTransform(baseX, (v) => `${-(((v % 50) + 50) % 50)}%`);
  useAnimationFrame((_, delta) => {
    if (reduced) return;
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    baseX.set(baseX.get() + direction.current * 1.15 * (delta / 1000) + vf * (delta / 1000));
  });
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden border-y py-5 ${dark ? "border-white/10 bg-[#050706] text-[#E4F0E8]" : "border-[#0A0D0B]/10 bg-[#E4F0E8] text-[#0A0D0B]"}`} aria-hidden>
      <motion.div style={{ x }} className="flex w-max items-center gap-10 pr-10 will-change-transform">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-10">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
                <span className={`font-serif text-2xl italic sm:text-3xl ${i % 2 ? "text-[#178A63]" : ""}`} style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{item}</span>
                <span className="text-[#34C08D]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/** Magnetic hover wrapper — element leans toward cursor, springs back. */
export function Magnetic({ children, className = "", strength = 0.3 }: { children: React.ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 170, damping: 15, mass: 0.4 });
  const y = useSpring(my, { stiffness: 170, damping: 15, mass: 0.4 });
  return (
    <motion.div ref={ref} className={`inline-block will-change-transform ${className}`} style={{ x, y }}
      onMouseMove={(e) => {
        if (reduced || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - (r.left + r.width / 2)) * strength);
        my.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}>
      {children}
    </motion.div>
  );
}

/** 3D tilt card with pointer-tracked emerald glow (spring-smoothed). */
export function Tilt({ children, className = "", max = 6 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 130, damping: 17 });
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 130, damping: 17 });
  const glow = useTransform([px, py], ([gx, gy]: number[]) =>
    `radial-gradient(380px circle at ${gx * 100}% ${gy * 100}%, rgba(52,192,141,0.16), transparent 65%)`);
  return (
    <motion.div ref={ref} className={`relative will-change-transform ${className}`}
      style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformStyle: "preserve-3d", transformPerspective: 1100 }}
      onMouseMove={(e) => {
        if (reduced || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => { px.set(0.5); py.set(0.5); }}>
      {children}
      <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0 rounded-[inherit]" />
    </motion.div>
  );
}

/** Animated counter (truthful numbers only). */
export function Counter({ value, suffix = "", decimals = 0, className = "" }: { value: number; suffix?: string; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);
  useEffect(() => {
    if (!inView || reduced) { if (reduced) setDisplay(value); return; }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1600);
      setDisplay(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduced]);
  return <span ref={ref} className={className}>{display.toFixed(decimals)}{suffix}</span>;
}

/** Fixed scroll-progress hairline at very top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#178A63] via-[#A7E8CC] to-[#34C08D]" />;
}

export const fadeUp = {
  initial: { opacity: 0, y: 40, rotateX: 5 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: { once: true, amount: 0.05 },
} as const;

/** Stagger container/child pair for grid reveals. */
export const staggerParent = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  viewport: { once: true, margin: "-60px" },
} as const;
export const staggerChild = {
  initial: { opacity: 0, y: 34, rotateX: 6, scale: 0.985 },
  whileInView: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { duration: 0.85, ease } },
} as const;

/**
 * Scroll-centre activation for list rows/cards: fires `onActive`
 * while the element crosses the middle band of the viewport, so on
 * touch devices (no hover) scrolling up/down lights each row in
 * turn exactly like hovering it with a mouse. The narrow centre
 * margin means only ~one row is "centred" at a time.
 */
export function useCenterActive<T extends HTMLElement>(onActive: () => void) {
  const ref = useRef<T>(null);
  const centred = useInView(ref, { margin: "-42% 0px -42% 0px" });
  const cb = useRef(onActive);
  cb.current = onActive;
  useEffect(() => { if (centred) cb.current(); }, [centred]);
  return ref;
}

/**
 * Background sweep fill for rows: a emerald wash that pours in
 * from the left (spring scaleX) when `active`, with a soft accent
 * glow at the leading edge. Transform/opacity only — no reflow.
 */
export function SweepFill({ active, accent = "#34C08D" }: { active: boolean; accent?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.span aria-hidden
      initial={false}
      animate={{ scaleX: active ? 1 : 0, opacity: active ? 1 : 0 }}
      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 24, mass: 0.7 }}
      className="pointer-events-none absolute inset-0 origin-left will-change-transform"
      style={{ background: `linear-gradient(90deg, ${accent}2e 0%, ${accent}14 45%, transparent 92%)` }} />
  );
}
