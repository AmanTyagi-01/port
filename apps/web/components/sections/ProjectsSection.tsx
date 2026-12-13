"use client";
import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { EditorialSection, FlowHeading, SweepFill, Tilt, ease, fadeUp, useCenterActive } from "@/components/Editorial";
import { Project } from "@/types/api";

const projects = [
  { title: "Styllo", kind: "AI Wardrobe Stylist", stack: "Flutter · Dart", status: "Built", desc: "Swipe through personalised outfits made from clothes you already own — a wardrobe that styles itself.", accent: "#34C08D" },
  { title: "CareerSwipe AI", kind: "Explainable ATS", stack: "Flutter · Firebase", status: "In progress", desc: "Resume matching that explains its score — every point earned is a point you can see and improve.", accent: "#7ED3AC" },
  { title: "OpenIntel", kind: "Real-Time Intelligence", stack: "React · FastAPI · MapLibre", status: "Built", desc: "Live aviation, wildfire and global-news feeds woven into one interactive geospatial map.", accent: "#2AA37C" },
  { title: "Retail Sales Analysis", kind: "Data Story", stack: "Python · Pandas", status: "Built", desc: "3,000+ retail records cleaned, questioned and charted until the sales patterns spoke for themselves.", accent: "#A7E8CC" },
];
type ProjectItem = (typeof projects)[number];

/** Row lights up on hover, focus, tap — and on phones, by scrolling
 *  through the centre of the screen (no hover there). Same sweep. */
function ProjectRow({ p, i, active, onActivate }: { p: ProjectItem; i: number; active: boolean; onActivate: (i: number) => void }) {
  const reduced = useReducedMotion();
  const ref = useCenterActive<HTMLDivElement>(() => onActivate(i));
  return (
    <motion.div ref={ref}
      initial={reduced ? false : { opacity: 0, x: -44, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.55 }}
      transition={{ duration: 0.75, delay: i * 0.07, ease }}>
      <motion.button type="button"
        onMouseEnter={() => onActivate(i)} onFocus={() => onActivate(i)} onClick={() => onActivate(i)}
        whileTap={reduced ? undefined : { scale: 0.985 }} aria-pressed={active} data-cursor-label="View"
        className="fx-row group relative flex w-full items-center gap-4 overflow-hidden border-t border-white/10 px-3 py-7 text-left last:border-b sm:gap-5 sm:px-5">
        <SweepFill active={active} accent={p.accent} />
        <motion.span aria-hidden initial={false}
          animate={{ scaleY: active ? 1 : 0.25, opacity: active ? 1 : 0.35 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="absolute left-0 top-0 h-full w-[3px] origin-center" style={{ background: p.accent }} />
        <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition-all duration-500 ${active ? "rotate-[360deg] border-transparent bg-[#34C08D] font-bold text-[#04120B]" : "border-white/15 text-[#1E9E74] group-hover:border-[#34C08D]/60"}`}>0{i + 1}</span>
        <span className="relative min-w-0">
          <span className={`block origin-left font-serif text-4xl leading-tight transition-all duration-500 sm:text-6xl ${active ? "translate-x-2 scale-[1.03] text-[#A7E8CC] [text-shadow:0_0_36px_rgba(52,192,141,0.35)]" : "text-[#F2F5F1]"}`}
            style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{p.title}</span>
          <span className={`grid transition-all duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${active ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <span className="overflow-hidden font-mono text-[11px] uppercase tracking-[0.22em] text-[#7ED3AC]">{p.stack} · {p.status}</span>
          </span>
        </span>
        <span className={`relative ml-auto hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-500 sm:block ${active ? "-translate-x-1 text-[#A7E8CC]" : "text-neutral-500"}`}>{p.kind}</span>
        <span className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${active ? "rotate-45 border-transparent bg-[#34C08D] text-[#04120B] shadow-[0_0_28px_rgba(52,192,141,0.45)]" : "border-white/15 text-neutral-500 group-hover:border-[#34C08D]/60 group-hover:text-[#34C08D]"}`}>
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </motion.button>
    </motion.div>
  );
}

export function ProjectsSection({ projects: _apiProjects }: { projects?: Project[] }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const fx = useSpring(mx, { stiffness: 160, damping: 20, mass: 0.5 });
  const fy = useSpring(my, { stiffness: 160, damping: 20, mass: 0.5 });
  return (
    <EditorialSection id="projects" number="02" eyebrow="Selected work" tone="obsidian">
      <FlowHeading text="Work that speaks" italicWord="speaks" className="text-5xl sm:text-7xl lg:text-8xl" />
      <div className="mt-16 grid gap-10 lg:grid-cols-12">
        <div ref={listRef} className="relative lg:col-span-7"
          onMouseMove={(e) => { if (reduced || !listRef.current) return; const r = listRef.current.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top); }}
          onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
          {projects.map((p, i) => <ProjectRow key={p.title} p={p} i={i} active={active === i} onActivate={setActive} />)}
          {/* cursor-trailing preview chip — fine pointers only */}
          <motion.div aria-hidden style={{ x: fx, y: fy }}
            animate={{ opacity: hovering && !reduced ? 1 : 0, scale: hovering ? 1 : 0.8, rotate: hovering ? -4 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            className="pointer-events-none absolute left-0 top-0 z-20 hidden h-24 w-36 -translate-x-1/2 -translate-y-[130%] overflow-hidden rounded-2xl border border-[#34C08D]/40 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)] [@media(hover:hover)_and_(pointer:fine)]:block">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={active} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
                className="flex h-full w-full flex-col justify-between p-3"
                style={{ background: `linear-gradient(140deg, ${projects[active].accent} 0%, #0B2E20 78%)` }}>
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/85">{projects[active].kind}</span>
                <span className="font-serif text-4xl italic leading-none text-white" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{projects[active].title.charAt(0)}</span>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <motion.a {...fadeUp} transition={{ duration: 0.8, ease }} href="https://github.com/AmanTyagi-01" target="_blank" rel="noopener noreferrer" className="editorial-link mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#A7E8CC]">
            <Github className="h-4 w-4" /> Everything on GitHub
          </motion.a>
        </div>
        <div className="lg:col-span-5">
          <Tilt max={5} className="sticky top-28"><div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-10">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={active} initial={{ opacity: 0, y: 36, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -24, rotateX: -6, filter: "blur(4px)" }} transition={{ duration: 0.5, ease }}>
                <span className="inline-block rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em]" style={{ borderColor: projects[active].accent, color: projects[active].accent }}>{projects[active].status}</span>
                <h3 className="mt-6 font-serif text-4xl italic sm:text-5xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{projects[active].title}</h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">{projects[active].stack}</p>
                <p className="mt-6 text-lg leading-relaxed text-neutral-300">{projects[active].desc}</p>
                <div className="mt-10 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div key={`bar-${active}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease }} className="h-full origin-left rounded-full" style={{ background: projects[active].accent }} />
                </div>
                <p className="mt-4 font-mono text-[11px] text-neutral-500">0{active + 1} / 0{projects.length}</p>
              </motion.div>
            </AnimatePresence>
          </div></Tilt>
        </div>
      </div>
    </EditorialSection>
  );
}
