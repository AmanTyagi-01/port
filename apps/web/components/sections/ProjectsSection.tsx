"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { EditorialSection, FlowHeading, Tilt, fadeUp, ease } from "@/components/Editorial";
import { Project } from "@/types/api";

const projects = [
  { title: "Styllo", kind: "AI Wardrobe Stylist", stack: "Flutter · Dart", status: "Built", desc: "Swipe through personalised outfits made from clothes you already own — a wardrobe that styles itself.", accent: "#C6A779" },
  { title: "CareerSwipe AI", kind: "Explainable ATS", stack: "Flutter · Firebase", status: "In progress", desc: "Resume matching that explains its score — every point earned is a point you can see and improve.", accent: "#B6A99A" },
  { title: "OpenIntel", kind: "Real-Time Intelligence", stack: "React · FastAPI · MapLibre", status: "Built", desc: "Live aviation, wildfire and global-news feeds woven into one interactive geospatial map.", accent: "#A8B8B0" },
  { title: "Retail Sales Analysis", kind: "Data Story", stack: "Python · Pandas", status: "Built", desc: "3,000+ retail records cleaned, questioned and charted until the sales patterns spoke for themselves.", accent: "#D8BE96" },
];

export function ProjectsSection({ projects: _apiProjects }: { projects?: Project[] }) {
  const [active, setActive] = useState(0);
  return (
    <EditorialSection id="projects" number="02" eyebrow="Selected work" tone="obsidian">
      <FlowHeading text="Work that speaks" italicWord="speaks" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div className="mt-16 grid gap-10 lg:grid-cols-12">
        {/* Index list — hover/click to preview */}
        <div className="lg:col-span-7">
          {projects.map((p, i) => (
            <motion.button key={p.title} {...fadeUp} transition={{ duration: 0.8, delay: i * 0.1, ease }}
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
              className="group relative flex w-full items-baseline gap-5 border-t border-white/10 py-7 text-left last:border-b">
              {active === i && <motion.span layoutId="project-active-bar" transition={{ type: "spring", stiffness: 260, damping: 30 }} className="absolute left-0 top-1/2 h-10 w-[3px] -translate-y-1/2 rounded-full bg-[#C6A779]" />}
              <span className="font-mono text-xs text-[#B08D57]">0{i + 1}</span>
              <span className={`font-serif text-4xl transition-all duration-500 group-hover:translate-x-3 sm:text-6xl ${active === i ? "text-[#E6D3AE]" : "text-[#F7F5F0]"}`} style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{p.title}</span>
              <span className="ml-auto hidden font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500 sm:block">{p.kind}</span>
              <ArrowUpRight className={`h-6 w-6 shrink-0 transition-all duration-500 ${active === i ? "rotate-45 text-[#C6A779]" : "text-stone-600"}`} />
            </motion.button>
          ))}
          <motion.a {...fadeUp} transition={{ duration: 0.8, ease }} href="https://github.com/AmanTyagi-01" target="_blank" rel="noopener noreferrer" className="editorial-link mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#E6D3AE]">
            <Github className="h-4 w-4" /> Everything on GitHub
          </motion.a>
        </div>
        {/* Sticky preview panel */}
        <div className="lg:col-span-5">
          <Tilt max={5} className="sticky top-28"><div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-10">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={active} initial={{ opacity: 0, y: 36, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -24, rotateX: -6, filter: "blur(4px)" }} transition={{ duration: 0.5, ease }}>
                <span className="inline-block rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em]" style={{ borderColor: projects[active].accent, color: projects[active].accent }}>{projects[active].status}</span>
                <h3 className="mt-6 font-serif text-4xl italic sm:text-5xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{projects[active].title}</h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-stone-400">{projects[active].stack}</p>
                <p className="mt-6 text-lg leading-relaxed text-stone-300">{projects[active].desc}</p>
                <div className="mt-10 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div key={`bar-${active}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease }} className="h-full origin-left rounded-full" style={{ background: projects[active].accent }} />
                </div>
                <p className="mt-4 font-mono text-[11px] text-stone-500">0{active + 1} / 0{projects.length}</p>
              </motion.div>
            </AnimatePresence>
          </div></Tilt>
        </div>
      </div>
    </EditorialSection>
  );
}
