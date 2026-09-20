"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github, Layers, X, Sparkles } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { Project } from "@/types/api";

interface ProjectsSectionProps {
  projects?: Project[];
}

interface DisplayProject {
  title: string;
  tags: string;
  category: string;
  description: string;
  github?: string;
  live?: string;
  visualType: "nlp" | "iot" | "telemetry" | "nexus" | "careerswipe";
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<DisplayProject | null>(null);
  const [techFilter, setTechFilter] = useState<string | null>(null);

  React.useEffect(() => {
    const handleFilter = (e: CustomEvent<string>) => {
      if (e.detail) {
        setTechFilter(e.detail);
      }
    };
    window.addEventListener("filter-technology", handleFilter as EventListener);
    return () => window.removeEventListener("filter-technology", handleFilter as EventListener);
  }, []);

  const allProjects: DisplayProject[] = [
    {
      title: "NEXUS AI",
      tags: "React 19 • FastAPI • PostgreSQL • Docker",
      category: "Full-Stack SaaS",
      description:
        "Flagship productivity platform for students and engineering teams with JWT auth, role-based access control, Alembic migrations, and CI/CD pipelines.",
      github: "https://github.com/AmanTyagi-01/nexus_ai",
      visualType: "nexus",
    },
    {
      title: "OpenIntel – Real-Time Intelligence Platform",
      tags: "React • FastAPI • MapLibre • Geospatial APIs",
      category: "Full-Stack / Data Viz",
      description:
        "Real-time intelligence dashboard integrating aviation, maritime, wildfire, and global news telemetry feeds into interactive geospatial maps.",
      github: "https://github.com/AmanTyagi-01/openintel",
      visualType: "telemetry",
    },
    {
      title: "AI Resume Analyzer",
      tags: "Python • Flask • FastAPI • spaCy • Scikit-learn",
      category: "AI / NLP",
      description:
        "Parses, scores, and benchmarks resumes against role-specific criteria using NLP extraction, surfacing concrete structural and keyword suggestions.",
      github: "https://github.com/AmanTyagi-01/AI-Resume-Analyzer",
      visualType: "nlp",
    },
    {
      title: "CareerSwipe AI",
      tags: "Flutter • Firebase • FastAPI • AI Recommendation",
      category: "Mobile / AI",
      description:
        "Swipe-based opportunity discovery interface matching candidate profiles to roles using ATS resume scoring and lightweight recommendation heuristics.",
      github: "https://github.com/AmanTyagi-01/CareerSwipe-AI",
      visualType: "careerswipe",
    },
    {
      title: "Smart File Organizer",
      tags: "Python • CLI • System Automation • Logging",
      category: "Tools / Automation",
      description:
        "Automated file management engine with rule-based categorization, metadata extraction, logging, and scheduled operations.",
      github: "https://github.com/AmanTyagi-01/Smart-file-organizer",
      visualType: "nlp",
    },
    {
      title: "Retail Sales Analysis",
      tags: "Python • Pandas • NumPy • Jupyter Notebook",
      category: "Data Analytics",
      description:
        "Data analytics suite examining customer demographics, transaction patterns, and revenue metrics with visual trends.",
      github: "https://github.com/AmanTyagi-01/retail-sales-analysis",
      visualType: "telemetry",
    },
    {
      title: "TaskFlow Pro",
      tags: "React • TypeScript • Node.js • Tailwind CSS",
      category: "Web Application",
      description:
        "Streamlined task and workflow management system designed for software developers and team milestone tracking.",
      github: "https://github.com/AmanTyagi-01/taskflow-pro",
      visualType: "nexus",
    },
  ];

  const displayedProjects = techFilter
    ? allProjects.filter((p) => {
        const query = techFilter.toLowerCase();
        return (
          p.title.toLowerCase().includes(query) ||
          p.tags.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
        );
      })
    : allProjects.slice(0, 3);

  // Visual thumbnail renderers (NO human photos, 100% technical abstract graphics)
  const renderVisual = (type: DisplayProject["visualType"]) => {
    switch (type) {
      case "nlp":
        return (
          <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#08100c] border border-emerald-500/20 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
              <span className="font-mono text-[10px] text-emerald-400">NLP_PARSER_V2.1</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="space-y-2 font-mono text-[10px] text-zinc-400">
              <div className="flex justify-between">
                <span>KEYWORD_DENSITY</span>
                <span className="text-emerald-400">94.8%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[94.8%] bg-[#00ff88]" />
              </div>
              <div className="flex justify-between">
                <span>ATS_PARSE_INDEX</span>
                <span className="text-cyan-400">OPTIMAL</span>
              </div>
            </div>
            <div className="flex gap-1.5">
              <span className="rounded bg-emerald-950/60 px-2 py-0.5 font-mono text-[9px] text-[#00ff88]">
                TOKENIZED
              </span>
              <span className="rounded bg-cyan-950/60 px-2 py-0.5 font-mono text-[9px] text-cyan-300">
                SCORING
              </span>
            </div>
          </div>
        );

      case "iot":
        return (
          <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#09100a] border border-emerald-500/20 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
              <span className="font-mono text-[10px] text-[#00ff88]">ESP32_TELEMETRY</span>
              <span className="font-mono text-[10px] text-amber-400">3.3V ACTIVE</span>
            </div>
            {/* Circuit Chip Schematic Graphic */}
            <div className="relative flex items-center justify-center py-2">
              <div className="relative h-16 w-24 rounded-lg border border-emerald-400/50 bg-[#050b07] flex items-center justify-center shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                <span className="font-mono text-[9px] font-bold text-emerald-400">SOC_CHIP</span>
                <div className="absolute -left-2 top-2 h-1 w-2 bg-emerald-400/60" />
                <div className="absolute -left-2 top-6 h-1 w-2 bg-emerald-400/60" />
                <div className="absolute -left-2 top-10 h-1 w-2 bg-emerald-400/60" />
                <div className="absolute -right-2 top-2 h-1 w-2 bg-emerald-400/60" />
                <div className="absolute -right-2 top-6 h-1 w-2 bg-emerald-400/60" />
                <div className="absolute -right-2 top-10 h-1 w-2 bg-emerald-400/60" />
              </div>
            </div>
            <div className="flex justify-between items-center font-mono text-[10px] text-zinc-400">
              <span>RMS: 238.4V</span>
              <span className="text-[#00ff88]">FREQ: 50.0Hz</span>
            </div>
          </div>
        );

      case "telemetry":
        return (
          <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#070e10] border border-cyan-500/20 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2">
              <span className="font-mono text-[10px] text-cyan-400">GEOSPATIAL_GRID</span>
              <span className="font-mono text-[10px] text-emerald-400">12 NODES</span>
            </div>
            {/* Abstract World Coordinates Wireframe */}
            <div className="relative flex-1 flex items-center justify-center">
              <div className="h-20 w-36 rounded-full border border-dashed border-cyan-500/40 flex items-center justify-center">
                <div className="h-12 w-24 rounded-full border border-cyan-400/30 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-[#00ff88] animate-ping" />
                </div>
              </div>
            </div>
            <div className="flex justify-between text-[10px] font-mono text-zinc-400">
              <span>LAT: 26.9124°N</span>
              <span className="text-cyan-400">LON: 75.7873°E</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#0a0e0c] border border-emerald-500/20 p-4 flex flex-col justify-between">
            <div className="font-mono text-xs text-[#00ff88]">SYSTEM_ARCHITECTURE</div>
            <div className="font-mono text-[11px] text-zinc-400">FASTAPI • REACT 19 • POSTGRES</div>
            <div className="h-1.5 w-full rounded-full bg-emerald-500/20">
              <div className="h-full w-3/4 bg-[#00ff88] rounded-full" />
            </div>
          </div>
        );
    }
  };

  return (
    <SectionWrapper id="projects" watermarkNumber="05">
      <div className="space-y-10">
        {/* Section Header with Left-Aligned Title and Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal>
            <SectionHeader
              eyebrow="PROJECTS"
              title="Featured Projects"
              subtitle="A collection of projects that solve real problems using modern technologies."
            />
          </Reveal>

          <Reveal delay={100}>
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-xs font-mono tracking-wide text-zinc-200 transition-all duration-300 hover:bg-[#00ff88] hover:text-black hover:border-transparent group"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>

        {/* Active Technology Filter Banner */}
        {techFilter && (
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-5 py-3 text-xs font-mono text-[#00ff88] shadow-lg">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#00ff88] animate-ping" />
                <span>FILTER ACTIVE: Projects using <strong>{techFilter}</strong> ({displayedProjects.length} found)</span>
              </div>
              <button
                onClick={() => setTechFilter(null)}
                className="rounded-full bg-white/10 px-3 py-1 text-white hover:bg-[#00ff88] hover:text-black transition-all"
              >
                Clear Filter ✕
              </button>
            </div>
          </Reveal>
        )}

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.length > 0 ? (
            displayedProjects.map((project, idx) => (
              <Reveal key={project.title} delay={idx * 80}>
                <div
                  onClick={() => setSelectedProject(project)}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c120e]/80 p-5 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:bg-[#111913] hover:shadow-[0_0_30px_rgba(0,255,136,0.12)] hover:-translate-y-1.5 cursor-pointer"
                >
                  {/* Visual Thumbnail */}
                  <div className="mb-4 overflow-hidden rounded-xl">
                    {renderVisual(project.visualType)}
                  </div>

                  {/* Content */}
                  <div className="space-y-2 flex-1">
                    <h3
                      className="text-lg font-bold text-white tracking-tight group-hover:text-[#00ff88] transition-colors"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-emerald-400/90 font-medium">
                      {project.tags}
                    </p>
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed pt-1">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Row with Arrow */}
                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Explore Details
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-300 transition-all duration-300 group-hover:border-emerald-400 group-hover:bg-[#00ff88] group-hover:text-black">
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))
          ) : (
            <div className="col-span-full py-12 text-center space-y-3 rounded-2xl border border-white/10 bg-[#0c120e]/60 p-8">
              <p className="font-mono text-xs text-zinc-400">
                No verified projects currently mapped to <strong>{techFilter}</strong>.
              </p>
              <button
                onClick={() => setTechFilter(null)}
                className="rounded-full bg-[#00ff88] px-4 py-1.5 font-mono text-xs font-semibold text-black"
              >
                Clear Filter
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-emerald-500/30 bg-[#0a0e0c] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#00ff88]">
                {`// ${selectedProject.category}`}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-zinc-400 hover:text-white p-1"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                {selectedProject.title}
              </h3>
              <p className="font-mono text-xs text-[#00ff88]">{selectedProject.tags}</p>
              <p className="text-sm text-zinc-300 leading-relaxed pt-2">
                {selectedProject.description}
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-white/10">
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 hover:text-[#00ff88]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-full px-4 py-1.5 font-mono text-xs font-semibold bg-[#00ff88] text-black"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View All Projects Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-3xl rounded-2xl border border-emerald-500/30 bg-[#0a0e0c] p-6 shadow-2xl space-y-6 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#00ff88]">
                {"// ALL REPOSITORY & SYSTEM PROJECTS"}
              </span>
              <button
                onClick={() => setModalOpen(false)}
                className="text-zinc-400 hover:text-white text-xs font-mono"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {allProjects.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-base font-bold text-white">{p.title}</h4>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">{p.category}</span>
                  </div>
                  <p className="font-mono text-xs text-[#00ff88]">{p.tags}</p>
                  <p className="text-xs text-zinc-400">{p.description}</p>
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400 hover:underline pt-2"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View Source</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
