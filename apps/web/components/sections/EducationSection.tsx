"use client";

import React from "react";
import { GraduationCap, BookOpen, Layers } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { Education } from "@/types/api";

interface EducationSectionProps {
  items?: Education[];
}

export function EducationSection({ items }: EducationSectionProps) {
  // Default verified education timeline if database is not active
  const fallbackEducation = [
    {
      period: "2025 — 2029",
      degree: "B.Tech in Computer Science",
      institution: "Focusing on AI, Web Development and Cloud Technologies",
      note: "Data structures, algorithms, system architecture, neural networks",
    },
    {
      period: "2023 — 2025",
      degree: "Higher Secondary Education",
      institution: "Science Stream",
      note: "Physics, Chemistry, Mathematics with honors foundation",
    },
    {
      period: "2021 — 2023",
      degree: "Secondary Education",
      institution: "Built a strong foundation",
      note: "Fundamental sciences, computer literacy, problem solving",
    },
  ];

  const displayList = items && items.length > 0
    ? items.map((item) => ({
        period: `${new Date(item.startDate).getFullYear()} — ${item.isCurrent ? "Present" : item.endDate ? new Date(item.endDate).getFullYear() : ""}`,
        degree: `${item.degree}${item.fieldOfStudy ? ` in ${item.fieldOfStudy}` : ""}`,
        institution: item.institution,
        note: item.description || "",
      }))
    : fallbackEducation;

  return (
    <SectionWrapper id="education" watermarkNumber="02">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Title and Vertical Timeline */}
        <div className="lg:col-span-7 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="EDUCATION"
              title="Academic Journey"
              subtitle="Formal education, computer science principles, and continuous technical growth."
            />
          </Reveal>

          {/* Vertical Timeline with Emerald Rail & Glowing Nodes */}
          <div className="relative pl-6 sm:pl-8 space-y-10 border-l border-emerald-500/30 ml-3">
            {displayList.map((edu, idx) => (
              <Reveal key={edu.degree + idx} delay={idx * 100}>
                <div className="relative group">
                  {/* Glowing Timeline Node */}
                  <span
                    className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-emerald-400 bg-[#050606] transition-all duration-300 group-hover:bg-[#00ff88] group-hover:scale-125"
                    style={{
                      boxShadow: "0 0 10px rgba(0, 255, 136, 0.5)",
                    }}
                  />

                  <div className="space-y-1.5 rounded-xl border border-white/[0.05] bg-[#0c120e]/60 p-5 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/30 hover:bg-[#101813]">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#00ff88]">
                      {edu.period}
                    </span>
                    <h3
                      className="text-lg font-bold text-white tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-zinc-300">
                      {edu.institution}
                    </p>
                    {edu.note && (
                      <p className="text-xs text-zinc-500 pt-1 leading-relaxed">
                        {edu.note}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right Column: Isometric Wireframe Books/Geometry & Quote */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center space-y-8">
          <Reveal delay={200} className="w-full max-w-sm">
            {/* 3D Isometric Glowing Stack */}
            <div className="relative flex justify-center py-6">
              <div
                className="absolute inset-0 rounded-3xl opacity-20 blur-2xl"
                style={{
                  background: "radial-gradient(circle, rgba(0, 255, 136, 0.4) 0%, transparent 70%)",
                }}
              />
              <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Layer 3 */}
                <div
                  className="absolute w-40 h-28 rounded-2xl border border-emerald-500/30 bg-[#08120c]/70 shadow-lg transform -rotate-12 translate-y-6"
                  style={{ backdropFilter: "blur(8px)" }}
                />
                {/* Layer 2 */}
                <div
                  className="absolute w-40 h-28 rounded-2xl border border-cyan-500/30 bg-[#06100e]/80 shadow-lg transform rotate-6 translate-y-0"
                  style={{ backdropFilter: "blur(10px)" }}
                />
                {/* Layer 1 (Top) */}
                <div
                  className="relative w-44 h-32 rounded-2xl border border-emerald-400/50 bg-[#0b1812]/90 shadow-2xl p-4 flex flex-col justify-between"
                  style={{
                    boxShadow: "0 10px 30px rgba(0, 255, 136, 0.2)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <GraduationCap className="h-6 w-6 text-[#00ff88]" />
                    <span className="font-mono text-[10px] text-emerald-400">CS CORE</span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-16 rounded-full bg-emerald-500/40" />
                    <div className="h-1.5 w-24 rounded-full bg-white/20" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Inspirational Editorial Quote */}
          <Reveal delay={280}>
            <div className="max-w-xs text-right border-r-2 border-emerald-500/40 pr-4 space-y-1">
              <p className="font-serif italic text-2xl sm:text-3xl text-zinc-300 leading-tight">
                &ldquo;Learning <br />
                <span className="text-white">Today</span> <br />
                <span
                  style={{
                    color: "var(--theme-accent, #00ff88)",
                    textShadow: "0 0 20px rgba(0, 255, 136, 0.4)",
                  }}
                >
                  Building
                </span> <br />
                Tomorrow&rdquo;
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 pt-2">
                {"// CONSTANT EVOLUTION"}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
