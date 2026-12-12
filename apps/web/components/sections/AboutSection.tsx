"use client";
import React from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Sparkles } from "lucide-react";
import { EditorialSection, FlowHeading, Counter, fadeUp, ease } from "@/components/Editorial";

const stats = [
  { value: 2, suffix: "", label: "Internships", sub: "InternSpark · Thiranex" },
  { value: 4, suffix: "", label: "Featured projects", sub: "Mobile · AI · Data" },
  { value: 7.3, suffix: "", decimals: 1, label: "CGPA", sub: "B.Tech CSE" },
  { value: 2028, suffix: "", label: "Graduating", sub: "Jaipur National University" },
];

export function AboutSection() {
  return (
    <EditorialSection id="about" number="01" eyebrow="About — the person" tone="ivory">
      <FlowHeading text="More than just code," italicWord="code," className="text-5xl sm:text-7xl lg:text-8xl" />
      <FlowHeading text="a builder at heart." italicWord="builder" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <motion.div {...fadeUp} transition={{ duration: 0.9, ease }} className="lg:col-span-5">
          <p className="font-serif text-2xl leading-snug text-[#1A211C] sm:text-[1.7rem]" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>
            I&apos;m a B.Tech Computer Science student who turns practical problems into
            <em className="text-[#178A63]"> thoughtful digital products</em> — across AI, mobile and full-stack development.
          </p>
          <p className="mt-6 leading-relaxed text-neutral-600">
            I learn best by building, testing and improving real applications. Every project here started as a
            question — can this be simpler, smarter, more human? — and became something people can actually use.
          </p>
          <div className="mt-10 space-y-3 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
            <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#178A63]" /> Jaipur, India — open to remote</p>
            <p className="flex items-center gap-3"><GraduationCap className="h-4 w-4 text-[#178A63]" /> B.Tech CSE · 2024 — 2028</p>
            <p className="flex items-center gap-3"><Sparkles className="h-4 w-4 text-[#178A63]" /> Open for internships</p>
          </div>
        </motion.div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-[#0A0D0B]/10 lg:col-span-7">
          {stats.map((s, i) => (
            <motion.div key={s.label} {...fadeUp} transition={{ duration: 0.9, delay: i * 0.12, ease }} className="group bg-[#F2F5F1] p-8 transition-colors duration-500 hover:bg-[#0A0D0B] sm:p-10">
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} className="font-serif text-5xl text-[#0A0D0B] transition-colors duration-500 group-hover:text-[#A7E8CC] sm:text-6xl" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#178A63]">{s.label}</p>
              <p className="mt-1 text-sm text-neutral-500 transition-colors duration-500 group-hover:text-neutral-400">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </EditorialSection>
  );
}
