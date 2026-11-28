"use client";

import React, { useState } from "react";
import { Cpu, Compass, Users, Heart, ArrowRight, X } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  const [modalOpen, setModalOpen] = useState(false);

  const pillars = [
    {
      title: "Problem Solver",
      subtitle: "Analytical Thinking",
      icon: Cpu,
      desc: "Deconstructs complex challenges into clean, structured algorithmic solutions.",
    },
    {
      title: "Quick Learner",
      subtitle: "Always Exploring",
      icon: Compass,
      desc: "Rapidly grasps emerging tech stacks, AI architectures, and engineering paradigms.",
    },
    {
      title: "Team Player",
      subtitle: "Open Collaboration",
      icon: Users,
      desc: "Effective communicator who values transparent code reviews and shared momentum.",
    },
    {
      title: "Product Mindset",
      subtitle: "Build for Real Users",
      icon: Heart,
      desc: "Focuses relentlessly on utility, intuitive interfaces, and end-user satisfaction.",
    },
  ];

  return (
    <SectionWrapper id="about" watermarkNumber="01">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Heading & Narrative */}
        <div className="lg:col-span-6 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="ABOUT"
              title="More Than Just Code"
              subtitle="I'm a third-year B.Tech Computer Science student who enjoys turning practical problems into thoughtful digital products. I work across AI, mobile and full-stack development, and learn best by building, testing and improving real applications."
              ctaText="Know More"
              onCtaClick={() => setModalOpen(true)}
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00ff88]" />
                Based in India
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                B.Tech Computer Science
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Open for Internships
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right Column: 2x2 Feature Cards */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 80}>
                  <div className="group relative rounded-2xl border border-white/[0.08] bg-[#0c120e]/80 p-6 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:bg-[#101813] hover:shadow-[0_0_25px_rgba(0,255,136,0.12)] hover:-translate-y-1">
                    {/* Glowing Icon Container */}
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-950/30 text-[#00ff88] transition-colors group-hover:border-emerald-500/50 group-hover:bg-emerald-900/40">
                      <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <h3
                      className="text-base font-bold text-white tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-2 text-xs text-zinc-500 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bio Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-emerald-500/30 bg-[#0a0e0c] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#00ff88]">
                {"// BIO & PHILOSOPHY"}
              </span>
              <button
                onClick={() => setModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1"
                aria-label="Close bio"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <p>
                I am a third-year Computer Science student passionate about the bridge between
                software engineering principles and intelligent systems.
              </p>
              <p>
                Rather than stopping at prototypes that only run locally, I focus on building
                production-grade applications: typed interfaces, robust database architectures,
                role-based security, and cloud deployment pipelines.
              </p>
              <p>
                My core interests include full-stack architectures (React, Next.js, FastAPI, Node.js),
                intelligent LLM integrations, IoT hardware telemetry, and developer productivity tooling.
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-full px-5 py-2 text-xs font-mono font-semibold text-black bg-[#00ff88]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
