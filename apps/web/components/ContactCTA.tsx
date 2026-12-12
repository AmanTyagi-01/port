"use client";

import Link from "next/link";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ContactCTA() {
  const reducedMotion = useReducedMotion();
  const [ref, inView] = useInView<HTMLElement>(0.3);

  return (
    <section ref={ref} className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 480,
          height: 480,
          background: "radial-gradient(circle, var(--theme-glow) 0%, transparent 70%)",
          opacity: reducedMotion ? (inView ? 0.5 : 0) : inView ? 1 : 0,
          transform: `translate(-50%,-50%) scale(${inView ? 1 : 0.6})`,
          transition: "opacity 1.1s ease, transform 1.1s ease",
          animation: !reducedMotion && inView ? "contactGlowPulse 3.4s ease-in-out 1.1s infinite" : "none",
        }}
      />
      <div
        className="relative mx-auto max-w-[1400px] text-center"
        style={{
          opacity: reducedMotion ? 1 : inView ? 1 : 0,
          transform: reducedMotion ? "none" : inView ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          04 — Let&apos;s talk
        </p>
        <h2 className="mb-6 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
          Have something worth building?
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/contact"
            className="rounded-lg px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
            style={{ background: "var(--theme-accent)", color: "#060807" }}
          >
            Contact Me
          </Link>
          <Link href="/resume" className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-neutral-200">
            Download Resume
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes contactGlowPulse {
          0%,
          100% {
            opacity: 0.55;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.95;
            transform: translate(-50%, -50%) scale(1.12);
          }
        }
      `}</style>
    </section>
  );
}
