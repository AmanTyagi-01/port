"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ExternalLink, Github, Sparkles } from "lucide-react";

const projects = [
  {
    id: "styllo", number: "01", name: "Styllo AI",
    category: "AI WARDROBE · ANDROID", tagline: "Your wardrobe. Reimagined.",
    description: "A personal styling companion that turns your closet into a living wardrobe. Explore outfit ideas, curate looks with a swipe, and make more of the clothes you already own.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "Gemini AI"],
    image: "https://raw.githubusercontent.com/AmanTyagi-01/styllo-ai-wardrobe-stylist/main/docs/screenshots/screen_today.png",
    alt: "Styllo AI daily outfit recommendation screen",
    github: "https://github.com/AmanTyagi-01/styllo-ai-wardrobe-stylist",
    accent: "#C8B99A", position: "center 18%",
  },
  {
    id: "careerswipe", number: "02", name: "CareerSwipe AI",
    category: "CAREER INTELLIGENCE · CROSS-PLATFORM", tagline: "The next opportunity is a swipe away.",
    description: "A career discovery and hiring platform connecting candidates with opportunities through swipe-based discovery, explainable resume matching, and dedicated recruiter workflows.",
    stack: ["Flutter", "Dart", "Riverpod", "Firebase"],
    image: "https://raw.githubusercontent.com/AmanTyagi-01/CareerSwipeAI/main/docs/screenshots/01_discover_jobs_swipe.png",
    alt: "CareerSwipe AI job discovery interface",
    github: "https://github.com/AmanTyagi-01/CareerSwipeAI",
    accent: "#8B83D8", position: "center 15%",
  },
  {
    id: "openintel", number: "03", name: "OpenIntel",
    category: "REAL-TIME INTELLIGENCE · GEOSPATIAL", tagline: "A wider view of a changing world.",
    description: "An interactive intelligence dashboard bringing aviation, maritime, wildfire, and global information layers into one map-led workspace.",
    stack: ["React", "Python", "FastAPI", "MapLibre"],
    image: "https://raw.githubusercontent.com/AmanTyagi-01/openintel/master/openintel/frontend/src/assets/hero.png",
    alt: "OpenIntel global intelligence dashboard",
    github: "https://github.com/AmanTyagi-01/openintel",
    accent: "#76B9B0", position: "center",
  },
];

export function ProjectFirstExperience() {
  const [active, setActive] = useState(0);
  const [intro, setIntro] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const id = window.setTimeout(() => setIntro(false), reducedMotion ? 350 : 1400);
    return () => window.clearTimeout(id);
  }, [reducedMotion]);

  const next = () => setActive((v) => (v + 1) % projects.length);
  const previous = () => setActive((v) => (v - 1 + projects.length) % projects.length);
  const stack = [0, 1, 2].map((offset) => projects[(active + offset) % projects.length]);

  return (
    <>
      <AnimatePresence>
        {intro && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050606] px-6"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          >
            <motion.div
              className="w-full max-w-3xl text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
            >
              <p className="mb-7 font-mono text-[10px] uppercase tracking-[0.38em] text-[var(--theme-accent,#00ff88)]">
                AMAN TYAGI · PORTFOLIO OS v3.0
              </p>
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl" style={{ fontFamily: "var(--font-heading)" }}>
                A little less scrolling.<br />
                <span className="text-white/45">A lot more building.</span>
              </h1>
              <motion.div className="mx-auto mt-9 h-px w-24 bg-[var(--theme-accent,#00ff88)]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.7 }} />
              <button type="button" onClick={() => setIntro(false)} className="mt-8 text-[10px] font-mono uppercase tracking-[0.22em] text-white/45 hover:text-white">
                Skip intro
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="home" data-section="home" className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute left-1/2 top-20 h-[32rem] w-[42rem] -translate-x-1/2 rounded-full bg-[var(--theme-accent,#00ff88)] opacity-[0.055] blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:100%_72px] opacity-30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1180px]">
          <motion.div
            className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: intro ? 1.2 : 0.05, duration: 0.7 }}
          >
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--theme-accent,#00ff88)]"><Sparkles size={13} /> Selected work · 2026</p>
              <h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl" style={{ fontFamily: "var(--font-heading)" }}>
                Ideas, made <span className="text-white/45">tangible.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                I build useful digital products across AI, mobile, and the web. Start with a project — the rest of my story is below.
              </p>
            </div>
            <a href="#about" className="mb-1 inline-flex w-fit items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 transition hover:text-white">More about me <ArrowDown size={14} /></a>
          </motion.div>

          <section id="projects" data-section="projects" aria-label="Featured projects">
            <div className="relative mx-auto h-[570px] w-full max-w-[920px] sm:h-[590px] lg:h-[600px]">
              {stack.map((project, index) => {
                const top = index === 0;
                return (
                  <motion.article
                    key={project.id}
                    drag={top ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.16}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 105 || Math.abs(info.velocity.x) > 650) next();
                    }}
                    animate={{ x: 0, y: index * 13, scale: 1 - index * 0.035, rotate: index === 0 ? 0 : index === 1 ? -1 : 1, opacity: 1 - index * 0.16 }}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                    style={{ zIndex: 10 - index, touchAction: top ? "pan-y" : "auto", cursor: top ? "grab" : "default" }}
                    className={`absolute inset-0 overflow-hidden rounded-[26px] border border-white/[0.11] bg-[#111312] shadow-[0_28px_90px_rgba(0,0,0,0.48)] sm:rounded-[32px] ${top ? "" : "pointer-events-none"}`}
                  >
                    <div className="grid h-full grid-cols-1 md:grid-cols-[1.08fr_0.92fr]">
                      <div className="relative min-h-[245px] overflow-hidden bg-[#1A1D1B] md:min-h-0">
                        <img src={project.image} alt={project.alt} draggable={false} loading={top ? "eager" : "lazy"} className="absolute inset-0 h-full w-full select-none object-cover" style={{ objectPosition: project.position }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                        <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 font-mono text-[9px] tracking-[0.18em] text-white/80 backdrop-blur-md">PROJECT {project.number} / 03</div>
                        <div className="absolute bottom-5 left-5 h-1 w-16 rounded-full" style={{ backgroundColor: project.accent }} />
                      </div>
                      <div className="flex min-h-0 flex-col justify-between p-6 sm:p-8 md:p-9">
                        <div>
                          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">{project.category}</p>
                          <h3 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>{project.name}</h3>
                          <p className="mt-3 text-base leading-6 text-white/75">{project.tagline}</p>
                          <p className="mt-4 max-w-md text-xs leading-6 text-zinc-400 sm:text-sm">{project.description}</p>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.stack.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[10px] text-zinc-300">{tech}</span>)}
                          </div>
                        </div>
                        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                          <a href={project.github} target="_blank" rel="noreferrer" onPointerDown={(event) => event.stopPropagation()} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[11px] font-semibold text-black transition hover:bg-white/85">
                            <Github size={14} /> View on GitHub <ExternalLink size={12} />
                          </a>
                          <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 sm:block">{top ? "Drag to explore" : "Up next"}</span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="mx-auto mt-5 flex max-w-[920px] items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {projects.map((project, index) => (
                  <button key={project.id} type="button" onClick={() => setActive(index)} aria-label={`Show ${project.name}`} aria-current={index === active ? "true" : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${index === active ? "w-9 bg-[var(--theme-accent,#00ff88)]" : "w-1.5 bg-white/25 hover:bg-white/55"}`} />
                ))}
                <span className="ml-2 font-mono text-[9px] tracking-[0.18em] text-zinc-500">{String(active + 1).padStart(2, "0")} / 03</span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={previous} aria-label="Previous project" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-white/30 hover:text-white"><ArrowLeft size={15} /></button>
                <button type="button" onClick={next} aria-label="Next project" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-white/30 hover:text-white"><ArrowRight size={15} /></button>
              </div>
            </div>
            <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">Swipe or drag the card · Use arrows to browse</p>
          </section>
        </div>
      </section>
    </>
  );
}
