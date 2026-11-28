"use client";

import React from "react";
import { ArrowRight, Terminal as TerminalIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface HeroSectionProps {
  onExploreClick?: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const stats = [
    { value: "20+", label: "Projects" },
    { value: "3+", label: "Internships" },
    { value: "2nd Year", label: "B.Tech" },
    { value: "∞", label: "Learning" },
  ];

  return (
    <section
      id="home"
      data-section="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1400px] flex-1 flex items-center">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headlines, CTAs, and Stats */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#00ff88]">
                <span>{"//"}</span>
                <span>SOFTWARE DEVELOPER</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1
                className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Building
                <br />
                Ideas Into{" "}
                <span
                  className="inline-block"
                  style={{
                    background: "linear-gradient(135deg, #00ff88 0%, #06b6d4 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 0 30px rgba(0, 255, 136, 0.45))",
                  }}
                >
                  Reality
                </span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed">
                I build modern web experiences, intelligent applications, and scalable
                solutions for a better digital future.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                    onExploreClick?.();
                  }}
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-lg group cursor-pointer"
                  style={{
                    background: "var(--theme-accent, #00ff88)",
                    color: "#050606",
                    boxShadow: "0 0 25px var(--theme-glow, rgba(0, 255, 136, 0.4))",
                  }}
                >
                  <span>View My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-emerald-500/40 hover:bg-white/[0.08]"
                >
                  <span>Let&apos;s Talk</span>
                </a>
              </div>
            </Reveal>

            {/* Stats Row */}
            <Reveal delay={260}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/[0.08]">
                {stats.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <p
                      className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-white"
                      style={{ fontFamily: "var(--font-numbers)" }}
                    >
                      {item.value}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: 3D Perspective Glowing Laptop / Code Display */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Reveal delay={300} className="w-full max-w-md">
              <div className="relative group perspective-[1000px]">
                {/* Outer Glow Halo */}
                <div
                  className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
                  style={{
                    background: "radial-gradient(circle, rgba(0, 255, 136, 0.4) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />

                {/* 3D Angled Laptop Chassis */}
                <div
                  className="relative rounded-2xl border border-emerald-500/30 bg-[#070b09]/95 p-5 shadow-2xl backdrop-blur-xl transition-transform duration-500 lg:rotate-y-[-10deg] lg:rotate-x-[6deg] group-hover:rotate-0"
                  style={{
                    boxShadow:
                      "0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 35px rgba(0, 255, 136, 0.15)",
                  }}
                >
                  {/* Laptop Screen Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                    <div className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                      <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
                      <TerminalIcon className="h-3 w-3 text-emerald-400" />
                      <span>workspace/portfolio.ts</span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-400/70">LIVE</span>
                  </div>

                  {/* Terminal / Code Editor Screen */}
                  <div className="space-y-4 font-mono text-sm leading-relaxed p-4 rounded-xl bg-black/70 border border-white/5">
                    <div className="space-y-2">
                      <div className="text-zinc-500 text-xs">{"// Aman Tyagi • Portfolio OS"}</div>
                      <div className="text-zinc-300">
                        <span className="text-purple-400">const</span> developer = {"{"}
                      </div>
                      <div className="pl-4 space-y-1">
                        <div>
                          <span className="text-zinc-400">focus:</span>{" "}
                          <span className="text-[#00ff88]">&quot;AI &amp; Scalable Web&quot;</span>,
                        </div>
                        <div>
                          <span className="text-zinc-400">status:</span>{" "}
                          <span className="text-cyan-400">&quot;Ready for Impact&quot;</span>,
                        </div>
                      </div>
                      <div className="text-zinc-300">{"};"}</div>
                    </div>

                    {/* Central Philosophy Block from reference: Code Create Learn Grow Repeat */}
                    <div className="py-3 px-3 rounded-lg border border-emerald-500/20 bg-emerald-950/20 space-y-1">
                      <div className="text-[#00ff88] font-bold text-lg tracking-wider">
                        Code
                      </div>
                      <div className="text-emerald-400 font-bold text-lg tracking-wider">
                        Create
                      </div>
                      <div className="text-cyan-400 font-bold text-lg tracking-wider">
                        Learn
                      </div>
                      <div className="text-teal-300 font-bold text-lg tracking-wider">
                        Grow
                      </div>
                      <div className="text-emerald-300 font-bold text-lg tracking-wider">
                        Repeat
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1">
                      <span>git:(main) ✓</span>
                      <span className="animate-pulse text-[#00ff88]">● synchronized</span>
                    </div>
                  </div>

                  {/* Laptop Base Stand Hint */}
                  <div className="mt-4 pt-2 flex justify-center">
                    <div className="h-1 w-24 rounded-full bg-emerald-500/20" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="mx-auto flex flex-col items-center gap-1.5 pt-8 select-none">
        <a
          href="#about"
          className="group flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-500 transition-colors hover:text-[#00ff88]"
        >
          <span className="flex h-7 w-4 justify-center rounded-full border border-white/20 pt-1">
            <span className="h-1.5 w-1 rounded-full bg-[#00ff88] animate-bounce" />
          </span>
          <span>Scroll Down</span>
        </a>
      </div>
    </section>
  );
}
