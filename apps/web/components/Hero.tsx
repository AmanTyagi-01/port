"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GitHubProfile } from "@/services/github.service";
import { TerminalBoot } from "./TerminalBoot";

const ROLES = [
  "Full Stack Developer",
  "AI Engineer",
  "Software Developer",
  "Problem Solver",
  "Engineering Student",
];

export function Hero({ githubProfile }: { githubProfile: GitHubProfile | null }) {
  const reducedMotion = useReducedMotion();
  const [heroRef, progress] = useScrollProgress<HTMLElement>();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(iv);
  }, []);

  const parallaxY = reducedMotion ? 0 : progress * 70;
  const parallaxOpacity = reducedMotion ? 1 : Math.max(0, 1 - progress * 1.6);

  return (
    <section ref={heroRef} className="relative flex min-h-screen items-center px-5 pt-16 sm:px-8">
      <div
        className="mx-auto grid w-full max-w-[1400px] items-center gap-10 md:grid-cols-2"
        style={{ transform: `translateY(-${parallaxY}px)`, opacity: parallaxOpacity }}
      >
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs"
              style={{
                borderColor: "color-mix(in srgb, var(--theme-accent) 40%, transparent)",
                color: "var(--theme-accent)",
                background: "color-mix(in srgb, var(--theme-accent) 10%, transparent)",
              }}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: "var(--theme-accent)" }} />
              available for opportunities
            </div>

            {githubProfile && (
              <a
                href={githubProfile.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 font-mono text-xs transition-colors hover:opacity-80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#7ED3AC]" />
                {githubProfile.publicRepos} public repos · {githubProfile.followers} followers
              </a>
            )}
          </div>

          <h1 className="mb-4 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-heading)" }}>
            Engineering ideas
            <br />
            into{" "}
            <span
              style={{
                background: "linear-gradient(90deg, var(--theme-accent), var(--theme-accent-2))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              intelligent
            </span>
            <br />
            digital products.
          </h1>

          <div className="mb-6 h-7">
            <p className="text-secondary font-mono text-sm sm:text-base">
              <span style={{ color: "var(--theme-accent)" }}>&gt;</span> {ROLES[roleIdx]}
              <span className="animate-pulse">_</span>
            </p>
          </div>

          <p className="text-secondary mb-8 max-w-md text-sm sm:text-base">
            I build production-grade systems end to end — from FastAPI and Express backends to
            React interfaces — and ship them like real software, not class projects.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-lg px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
              style={{ background: "var(--theme-accent)", color: "#060807" }}
            >
              View Projects
            </Link>
            <Link
              href="/resume"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-neutral-200"
            >
              Download Resume
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-neutral-200"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <TerminalBoot />
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        style={{ opacity: reducedMotion ? 0.6 : Math.max(0, 0.6 - progress * 2) }}
      >
        <span className="text-secondary text-[10px] font-mono tracking-widest">SCROLL</span>
        <div className="flex h-8 w-5 justify-center rounded-full border border-white/20 pt-1.5">
          <span className="h-1.5 w-1 animate-bounce rounded-full" style={{ background: "var(--theme-accent)" }} />
        </div>
      </div>
    </section>
  );
}
