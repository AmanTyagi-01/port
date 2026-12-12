"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Per-word 3D flow reveal for big serif headings. */
export function FlowHeading({ text, italicWord, className = "" }: { text: string; italicWord?: string; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <h2 className={`font-serif font-medium leading-[0.95] tracking-tight ${className}`} style={{ fontFamily: "var(--font-serif, Georgia, serif)", perspective: 800 }}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${italicWord === word ? "italic text-[#B08D57]" : ""}`}
            initial={reduced ? false : { y: "110%", rotateX: -70, opacity: 0 }}
            whileInView={{ y: 0, rotateX: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: i * 0.09, ease }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

/** Numbered editorial section shell — alternating ivory / obsidian bands. */
export function EditorialSection({ id, number, eyebrow, tone, children }: {
  id: string; number: string; eyebrow: string; tone: "ivory" | "obsidian"; children: React.ReactNode;
}) {
  const dark = tone === "obsidian";
  return (
    <section id={id} data-section={id} className={`relative overflow-hidden px-5 py-24 sm:px-10 sm:py-32 lg:px-16 ${dark ? "editorial-obsidian" : "editorial-ivory"}`}>
      {dark ? (<>
        <div aria-hidden className="aurora pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[#C6A779]/14 blur-3xl" />
        <div aria-hidden className="aurora aurora-late pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#705665]/22 blur-3xl" />
        <div aria-hidden className="editorial-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_40%,black,transparent)]" />
      </>) : (
        <div aria-hidden className="editorial-dots-light pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(55%_45%_at_80%_20%,black,transparent)]" />
      )}
      <div aria-hidden className={`editorial-float pointer-events-none absolute -right-6 top-8 select-none font-serif text-[26vw] leading-none lg:text-[19rem] ${dark ? "text-white/[0.04]" : "text-[#171717]/[0.05]"}`} style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{number}</div>
      <div className="relative mx-auto w-full max-w-[1300px]">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="mb-14 flex items-center gap-5">
          <span className="font-mono text-xs tracking-[0.35em] text-[#B08D57]">{number}</span>
          <span className={`font-mono text-[11px] uppercase tracking-[0.35em] ${dark ? "text-stone-400" : "text-stone-500"}`}>{eyebrow}</span>
          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="editorial-rule flex-1" />
          <span className="h-2 w-2 rotate-45 bg-[#C6A779]" />
        </motion.div>
        {children}
      </div>
    </section>
  );
}

/** Infinite text-flow marquee strip between sections. */
export function MarqueeStrip({ items, dark = true }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden border-y py-5 ${dark ? "border-white/10 bg-[#100E0B] text-[#EFECE5]" : "border-[#171717]/10 bg-[#EFECE5] text-[#171717]"}`} aria-hidden>
      <div className="editorial-marquee flex w-max items-center gap-10 pr-10">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-10">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
                <span className={`font-serif text-2xl italic sm:text-3xl ${i % 2 ? "text-[#B08D57]" : ""}`} style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{item}</span>
                <span className="text-[#C6A779]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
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
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#B08D57] via-[#E6D3AE] to-[#C6A779]" />;
}

export const fadeUp = {
  initial: { opacity: 0, y: 44, rotateX: 6 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: { once: true, margin: "-60px" },
} as const;
