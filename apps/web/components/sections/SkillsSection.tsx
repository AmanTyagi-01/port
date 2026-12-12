"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { SkillsGrouped } from "@/types/api";

interface SkillsSectionProps {
  grouped?: SkillsGrouped;
}

interface TechItem {
  name: string;
  category: string;
  iconSvg: React.ReactNode;
  level: string;
}

export function SkillsSection({ grouped }: SkillsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  // The 12 core technologies from reference image Panel 05
  const technologies: TechItem[] = [
    {
      name: "React",
      category: "Frontend",
      level: "Advanced",
      iconSvg: (
        <svg viewBox="0 0 115.3 100" className="h-7 w-7 text-[#BCCBC2] fill-current">
          <ellipse cx="57.65" cy="50" rx="14.3" ry="14.3" />
          <path d="M57.65 0C25.8 0 0 22.4 0 50s25.8 50 57.65 50c31.85 0 57.65-22.4 57.65-50S89.5 0 57.65 0zm0 91.2c-26.65 0-48.4-18.45-48.4-41.2S31 8.8 57.65 8.8s48.4 18.45 48.4 41.2-21.75 41.2-48.4 41.2z" opacity="0.1" />
          <ellipse cx="57.65" cy="50" rx="55" ry="21" fill="none" stroke="currentColor" strokeWidth="4" />
          <ellipse cx="57.65" cy="50" rx="55" ry="21" fill="none" stroke="currentColor" strokeWidth="4" transform="rotate(60 57.65 50)" />
          <ellipse cx="57.65" cy="50" rx="55" ry="21" fill="none" stroke="currentColor" strokeWidth="4" transform="rotate(120 57.65 50)" />
        </svg>
      ),
    },
    {
      name: "Next.js",
      category: "Framework",
      level: "Advanced",
      iconSvg: (
        <svg viewBox="0 0 180 180" className="h-7 w-7 text-white fill-current">
          <circle cx="90" cy="90" r="85" fill="none" stroke="currentColor" strokeWidth="6" />
          <path d="M125 130 L65 55 H52 V130 H64 V75 L116 142 A85 85 0 0 0 125 130 Z" />
          <rect x="116" y="55" width="12" height="45" />
        </svg>
      ),
    },
    {
      name: "Node.js",
      category: "Backend",
      level: "Proficient",
      iconSvg: (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#C6A779] fill-current">
          <path d="M16 2 L30 10 V22 L16 30 L2 22 V10 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="16" cy="16" r="5" />
        </svg>
      ),
    },
    {
      name: "Python",
      category: "AI & Scripting",
      level: "Advanced",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-yellow-400 fill-current">
          <path d="M11.9 2c-3.1 0-2.9 1.3-2.9 1.3l.1 1.4h3.1v.5H6.5S4.3 5 4.3 8.3s2 3.2 2 3.2h1.2V9.8c0-1.8 1.6-1.8 1.6-1.8h3.1V5.5c0-.9.9-1.6 1.8-1.6h.1C13.2 2.7 12.6 2 11.9 2zm-1.8 1.4c.3 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.3-.6.6-.6zm1.9 18.6c3.1 0 2.9-1.3 2.9-1.3l-.1-1.4h-3.1v-.5h5.7s2.2.2 2.2-3.1-2-3.2-2-3.2h-1.2v1.7c0 1.8-1.6 1.8-1.6 1.8h-3.1v2.5c0 .9-.9 1.6-1.8 1.6h-.1c.9 1.2 1.5 1.9 2.2 1.9zm1.8-1.4c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6z" />
        </svg>
      ),
    },
    {
      name: "Java",
      category: "Software Eng",
      level: "Proficient",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-amber-500 fill-none stroke-current stroke-2">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      ),
    },
    {
      name: "C++",
      category: "Systems & DSA",
      level: "Proficient",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#B4C0CC] fill-current">
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm-1 14.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5c1.4 0 2.6.6 3.4 1.6l-1.5 1.2c-.5-.6-1.2-.9-1.9-.9-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5c.7 0 1.4-.3 1.9-.9l1.5 1.2c-.8 1-2 1.6-3.4 1.6zm7-3.5h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1zm3 0h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1z" />
        </svg>
      ),
    },
    {
      name: "FastAPI",
      category: "API & Backend",
      level: "Advanced",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-teal-400 fill-none stroke-current stroke-2">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" opacity="0.8" />
        </svg>
      ),
    },
    {
      name: "MongoDB",
      category: "Database",
      level: "Proficient",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#C6A779] fill-current">
          <path d="M12 1.5C12 1.5 6 7.5 6 13.5C6 17.5 8.5 21 12 22.5C15.5 21 18 17.5 18 13.5C18 7.5 12 1.5 12 1.5ZM12 20.5V3.5C15 8 16 12 16 13.5C16 16.5 14.5 19 12 20.5Z" />
        </svg>
      ),
    },
    {
      name: "AWS",
      category: "Cloud",
      level: "Intermediate",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-orange-400 fill-none stroke-current stroke-2">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      ),
    },
    {
      name: "Docker",
      category: "DevOps",
      level: "Proficient",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-sky-400 fill-current">
          <path d="M22.5 10.5c-.3-.2-1.3-.3-2.3.3-.2-.5-.6-1-1.2-1.4l-.6-.4-.3.6c-.3.7-.3 1.5-.1 2.2-.8.5-2 .5-2.7.4H2c-.4 1.8-.1 3.8.9 5.3 1.4 2.1 3.7 3.5 6.2 3.5 5.5 0 10.3-3.6 11.6-8.8.7.1 1.7-.2 2.1-.9.2-.3.1-.7-.3-.8zM4 11h2v2H4zm3 0h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2zm-6-3h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2zm0-3h2v2h-2z" />
        </svg>
      ),
    },
    {
      name: "Git",
      category: "Version Control",
      level: "Advanced",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-orange-500 fill-none stroke-current stroke-2">
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
          <line x1="6" y1="9" x2="6" y2="15" />
        </svg>
      ),
    },
    {
      name: "Tailwind",
      category: "Styling",
      level: "Advanced",
      iconSvg: (
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#BCCBC2] fill-current">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      ),
    },
  ];

  return (
    <SectionWrapper id="skills" watermarkNumber="03">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Title & CTA */}
        <div className="lg:col-span-4 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="SKILLS"
              title="Tools & Technologies"
              subtitle="A combination of technologies I work with to build modern, scalable and intelligent applications."
              ctaText="Explore My Stack"
              onCtaClick={() => setModalOpen(true)}
            />
          </Reveal>
        </div>

        {/* Center Column: 4x3 Grid of Sleek Tech Cards */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
            {technologies.map((tech, idx) => (
              <Reveal key={tech.name} delay={idx * 40}>
                <div
                  onClick={() => {
                    const projectsSection = document.getElementById("projects");
                    if (projectsSection) {
                      projectsSection.scrollIntoView({ behavior: "smooth" });
                    }
                    window.dispatchEvent(new CustomEvent("filter-technology", { detail: tech.name }));
                  }}
                  className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/[0.07] bg-[#1E1913]/80 p-3.5 sm:p-4 transition-all duration-300 hover:border-[#C6A779]/40 hover:bg-[#121c15] hover:shadow-[0_0_20px_rgba(198, 167, 121,0.15)] hover:-translate-y-1.5 cursor-pointer"
                  title={`Click to view projects using ${tech.name}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      const projectsSection = document.getElementById("projects");
                      if (projectsSection) {
                        projectsSection.scrollIntoView({ behavior: "smooth" });
                      }
                      window.dispatchEvent(new CustomEvent("filter-technology", { detail: tech.name }));
                    }
                  }}
                >
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center transition-transform duration-300 group-hover:scale-115">
                    {tech.iconSvg}
                  </div>
                  <span className="mt-2 text-center text-xs font-mono font-medium text-stone-300 group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right Column: Editorial Quote */}
        <div className="lg:col-span-3 flex justify-center lg:justify-end">
          <Reveal delay={240}>
            <div className="max-w-xs text-right border-r-2 border-[#C6A779]/40 pr-4 space-y-2">
              <p className="font-serif italic text-2xl sm:text-3xl text-stone-300 leading-tight">
                &ldquo;Better <br />
                <span className="text-white">Tools</span> <br />
                <span
                  style={{
                    color: "var(--theme-accent, #C6A779)",
                    textShadow: "0 0 20px rgba(198, 167, 121, 0.4)",
                  }}
                >
                  Better
                </span> <br />
                Products&rdquo;
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-stone-500 pt-2">
                {"// ENGINEERING STANDARD"}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full Stack Deep-Dive Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-[#C6A779]/30 bg-[#1B1712] p-6 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C6A779]">
                {"// COMPLETE TECHNOLOGY MATRIX"}
              </span>
              <button
                onClick={() => setModalOpen(false)}
                className="text-stone-400 hover:text-white text-xs font-mono"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C6A779]">
                  Frontend &amp; UI Architecture
                </h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  React 19, Next.js 15 (App Router, Server Components, SSR/ISR), TypeScript, Tailwind CSS v4, Framer Motion, Three.js / React Three Fiber, Vite.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C6A779]">
                  Backend &amp; API Systems
                </h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  FastAPI (Pydantic v2, async handlers), Node.js / Express, Python 3, Java, C++, RESTful APIs, JWT Auth with Refresh Tokens, RBAC.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C6A779]">
                  Data &amp; Cloud Infrastructure
                </h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  PostgreSQL (SQLAlchemy 2.0, Alembic migrations), MongoDB (Mongoose), Docker &amp; Docker Compose, GitHub Actions CI/CD, Render, Vercel.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#C6A779]">
                  AI &amp; IoT Telemetry
                </h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  NLP pipelines, OpenAI / Anthropic APIs, Prompt Engineering, ESP32 / Arduino microcontrollers, real-time sensor processing.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
