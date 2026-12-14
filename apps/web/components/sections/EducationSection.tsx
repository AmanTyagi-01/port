"use client";
import React from "react";
import { motion } from "framer-motion";
import { EditorialSection, FlowHeading, Counter, fadeUp, ease } from "@/components/Editorial";
import { Education } from "@/types/api";

export function EducationSection({ items: _items }: { items?: Education[] }) {
  // Verified record only — never overridden by stale backend data.
  return (
    <EditorialSection id="education" number="05" eyebrow="Education" tone="ivory">
      <FlowHeading text="The academic chapter" italicWord="chapter" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-12">
        <motion.article {...fadeUp} transition={{ duration: 0.9, ease }} className="editorial-card relative overflow-hidden rounded-[2rem] bg-[#0A0D0B] p-9 text-[#F2F5F1] sm:p-12 lg:col-span-8">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(52,192,141,0.25)_0%,transparent_65%)]" />
          <p className="relative font-mono text-[11px] uppercase tracking-[0.35em] text-[#34C08D]">2024 — 2028 · Jaipur</p>
          <h3 className="relative mt-6 font-serif text-4xl leading-tight sm:text-6xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>
            B.Tech, Computer<br /><em className="text-[#A7E8CC]">Science &amp; Engineering</em>
          </h3>
          <p className="relative mt-6 text-xl text-neutral-300">Jaipur National University</p>
          <p className="relative mt-4 max-w-lg leading-relaxed text-neutral-400">Data structures, algorithms, system architecture and neural networks — the theory beneath everything built above.</p>
          <div className="relative mt-10 flex flex-wrap gap-2.5">
            {["Class 10 · 82%", "Class 12 · 72%"].map((chip) => (
              <span key={chip} className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs text-neutral-300">{chip}</span>
            ))}
          </div>
        </motion.article>
        <motion.div {...fadeUp} transition={{ duration: 0.9, delay: 0.15, ease }} className="flex flex-col items-center justify-center rounded-[2rem] border border-[#0A0D0B]/12 bg-white/60 p-10 text-center lg:col-span-4">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 120 120" className="editorial-spin absolute inset-0 h-full w-full">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#34C08D" strokeWidth="1.5" strokeDasharray="4 7" />
            </svg>
            <div>
              <Counter value={7.3} decimals={1} className="font-serif text-6xl text-[#0A0D0B]" />
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#178A63]">CGPA</p>
            </div>
          </div>
          <p className="mt-8 font-serif text-2xl italic text-[#1A211C]" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>Class of 2028</p>
          <p className="mt-2 text-sm text-neutral-500">Building in public, semester by semester.</p>
        </motion.div>
      </div>
    </EditorialSection>
  );
}
