"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

/**
 * Full-screen (100svh) premium project showcase.
 * - Auto-rotates every 4.5s (pauses on hover / focus / drag / tab hidden,
 *   and never auto-plays under prefers-reduced-motion).
 * - 3D tilt + parallax layers following the pointer (spring-smoothed).
 * - 3D animated headline (per-letter rotateX entrance + layered depth
 *   shadow + moving shine, see .text-3d in globals.css).
 * - Animated aurora + floating-particle background (CSS keyframes,
 *   behind content only — never over text).
 * - Swipe / drag, arrows, dots and keyboard-accessible controls.
 */

const AUTOPLAY_MS = 4500;

const projects = [
  {
    id: "styllo",
    number: "01",
    name: "Styllo AI",
    category: "AI WARDROBE · MOBILE",
    tagline: "Your wardrobe. Reimagined.",
    description:
      "A personal styling companion that turns your closet into a living wardrobe. Swipe through outfit ideas built from clothes you already own.",
    stack: ["Flutter", "Dart", "Local outfit engine"],
    image:
      "https://raw.githubusercontent.com/AmanTyagi-01/styllo-ai-wardrobe-stylist/main/docs/screenshots/screen_today.png",
    alt: "Styllo AI daily outfit recommendation screen",
    github: "https://github.com/AmanTyagi-01/styllo-ai-wardrobe-stylist",
    accent: "#C8B99A",
    position: "center 18%",
  },
  {
    id: "careerswipe",
    number: "02",
    name: "CareerSwipe AI",
    category: "CAREER INTELLIGENCE · IN PROGRESS",
    tagline: "The next opportunity is a swipe away.",
    description:
      "Swipe-based job discovery with explainable ATS resume matching — every match shows exactly why it fits. Currently in progress.",
    stack: ["Flutter", "Dart", "Firebase"],
    image:
      "https://raw.githubusercontent.com/AmanTyagi-01/CareerSwipeAI/main/docs/screenshots/01_discover_jobs_swipe.png",
    alt: "CareerSwipe AI job discovery interface",
    github: "https://github.com/AmanTyagi-01/CareerSwipeAI",
    accent: "#8B83D8",
    position: "center 15%",
  },
  {
    id: "openintel",
    number: "03",
    name: "OpenIntel",
    category: "REAL-TIME INTELLIGENCE · GEOSPATIAL",
    tagline: "A wider view of a changing world.",
    description:
      "A live intelligence dashboard layering aviation, wildfire and global event data from public APIs onto one map-led workspace.",
    stack: ["React", "FastAPI", "MapLibre", "Python"],
    image:
      "https://raw.githubusercontent.com/AmanTyagi-01/openintel/master/openintel/frontend/src/assets/hero.png",
    alt: "OpenIntel global intelligence dashboard",
    github: "https://github.com/AmanTyagi-01/openintel",
    accent: "#76B9B0",
    position: "center",
  },
  {
    id: "retail",
    number: "04",
    name: "Retail Sales Analysis",
    category: "DATA ANALYSIS · PYTHON",
    tagline: "3,000+ records, turned into decisions.",
    description:
      "Exploratory analysis of 3,000+ retail sales records with Python and Pandas — revenue trends, top products and customer patterns.",
    stack: ["Python", "Pandas", "NumPy", "Excel"],
    image: "",
    alt: "Retail sales analysis charts",
    github: "https://github.com/AmanTyagi-01/retail-sales-analysis",
    accent: "#E0A458",
    position: "center",
  },
];

/** Per-letter 3D entrance headline. */
function Headline3D({ text, className }: { text: string; className?: string }) {
  const reducedMotion = useReducedMotion();
  return (
    <span className={`inline-block [perspective:800px] ${className ?? ""}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="text-3d inline-block will-change-transform"
          initial={reducedMotion ? false : { opacity: 0, rotateX: -90, y: 24 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ delay: 0.35 + i * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Floating particles — pure CSS animation, behind content. */
function Particles() {
  const dots = [
    [8, 18, 5, 0], [16, 72, 4, 1.2], [24, 34, 3, 2.1], [38, 12, 4, 0.6],
    [52, 82, 5, 1.7], [63, 26, 3, 0.3], [71, 64, 4, 2.6], [82, 16, 5, 1.0],
    [90, 48, 3, 1.9], [45, 55, 3, 2.9], [30, 88, 4, 0.9], [95, 80, 4, 1.4],
  ] as const;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map(([left, top, size, delay], i) => (
        <span
          key={i}
          className="particle absolute rounded-full bg-white/50"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function ProjectFirstExperience() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const go = useCallback((index: number) => {
    setActive(((index % projects.length) + projects.length) % projects.length);
    setCycle((c) => c + 1);
  }, []);
  const next = useCallback(() => go(active + 1), [active, go]);
  const previous = useCallback(() => go(active - 1), [active, go]);

  /* Automatic swiping */
  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      if (!document.hidden) next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, next]);

  /* 3D tilt following the pointer */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 160, damping: 20 });
  const glowX = useTransform(mx, [-0.5, 0.5], ["30%", "70%"]);
  const glowY = useTransform(my, [-0.5, 0.5], ["30%", "70%"]);

  function onPointerMove(e: React.PointerEvent) {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const r = sectionRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  const project = projects[active];
  const glowBackground = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(520px circle at ${x} ${y}, ${project.accent}26, transparent 65%)`,
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      data-section="home"
      aria-label="Featured projects showcase"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-14 pt-24 sm:px-8 lg:px-12"
      onPointerMove={onPointerMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); mx.set(0); my.set(0); }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Animated background: aurora blobs + particles + grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="aurora absolute -left-40 top-[-10%] h-[34rem] w-[34rem] rounded-full blur-[120px]"
          style={{ background: project.accent, opacity: 0.16 }}
        />
        <div className="aurora aurora-late absolute -right-40 bottom-[-15%] h-[30rem] w-[30rem] rounded-full bg-[var(--theme-accent,#00ff88)] opacity-[0.09] blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:100%_72px] opacity-25" />
        <Particles />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center">
        {/* Heading */}
        <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <motion.p
              className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--theme-accent,#00ff88)]"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Sparkles size={13} /> Aman Tyagi · Selected work
            </motion.p>
            <h1
              className="text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl md:text-7xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <Headline3D text="Ideas, made" />{" "}
              <span className="text-shine">
                <Headline3D text="tangible." />
              </span>
            </h1>
            <motion.p
              className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              B.Tech CSE, Jaipur National University (2024–2028). I build AI,
              mobile and full-stack products — swipe through the work.
            </motion.p>
          </div>
          <a
            href="#about"
            className="mb-1 inline-flex w-fit items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 transition hover:text-white"
          >
            More about me <ArrowDown size={14} className="animate-bounce" />
          </a>
        </div>

        {/* Full-page project stage */}
        <section id="projects" data-section="projects" aria-label="Featured projects" className="[perspective:1600px]">
          <motion.div
            style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative mx-auto h-[52svh] min-h-[430px] w-full max-w-[1080px] sm:h-[56svh]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.article
                key={project.id}
                drag={reducedMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragStart={() => setPaused(true)}
                onDragEnd={(_, info) => {
                  setPaused(false);
                  if (info.offset.x < -90 || info.velocity.x < -600) next();
                  else if (info.offset.x > 90 || info.velocity.x > 600) previous();
                }}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 120, rotateY: -14, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -120, rotateY: 14, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 240, damping: 28 }}
                style={{ transformStyle: "preserve-3d", touchAction: "pan-y", cursor: "grab" }}
                className="absolute inset-0 overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#101211]/90 shadow-[0_40px_120px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:rounded-[34px]"
              >
                {/* Pointer-tracking glow */}
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-20 opacity-60"
                  style={{ background: glowBackground }}
                />
                <div className="grid h-full grid-cols-1 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="relative min-h-[200px] overflow-hidden bg-[#171a18] md:min-h-0" style={{ transform: "translateZ(30px)" }}>
                    {project.image ? (
                      <motion.img
                        key={project.image}
                        src={project.image}
                        alt={project.alt}
                        draggable={false}
                        loading="eager"
                        className="absolute inset-0 h-full w-full select-none object-cover"
                        style={{ objectPosition: project.position }}
                        initial={reducedMotion ? false : { scale: 1.12 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 4.4, ease: "easeOut" }} /* slow Ken Burns */
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-end justify-center gap-3 bg-gradient-to-br from-[#1c1710] to-[#101211] p-10" aria-hidden>
                        {[42, 68, 54, 86, 63, 100, 78].map((h, i) => (
                          <motion.span
                            key={i}
                            className="w-8 rounded-t-lg sm:w-11"
                            style={{ background: `linear-gradient(to top, ${project.accent}55, ${project.accent})` }}
                            initial={reducedMotion ? { height: `${h}%` } : { height: "6%" }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: 0.15 + i * 0.09, type: "spring", stiffness: 120, damping: 16 }}
                          />
                        ))}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                    <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 font-mono text-[9px] tracking-[0.18em] text-white/85 backdrop-blur-md">
                      PROJECT {project.number} / {String(projects.length).padStart(2, "0")}
                    </div>
                    <div className="absolute bottom-5 left-5 h-1 w-16 rounded-full" style={{ backgroundColor: project.accent }} />
                  </div>

                  <div className="flex min-h-0 flex-col justify-between p-6 sm:p-8 md:p-10" style={{ transform: "translateZ(55px)" }}>
                    <div>
                      <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">{project.category}</p>
                      <h2
                        className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {project.name}
                      </h2>
                      <p className="mt-3 text-base leading-6 text-white/80 sm:text-lg">{project.tagline}</p>
                      <p className="mt-4 max-w-md text-xs leading-6 text-zinc-400 sm:text-sm">{project.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.map((tech, i) => (
                          <motion.span
                            key={tech}
                            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 + i * 0.07 }}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] text-zinc-200"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        onPointerDown={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[11px] font-semibold text-black transition hover:scale-[1.03] hover:bg-white/85"
                      >
                        <Github size={14} /> View on GitHub <ExternalLink size={12} />
                      </a>
                      <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 sm:block">
                        Swipe · auto-playing
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </motion.div>

          {/* Controls + autoplay progress */}
          <div className="mx-auto mt-6 flex max-w-[1080px] items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {projects.map((p, index) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => go(index)}
                  aria-label={`Show ${p.name}`}
                  aria-current={index === active ? "true" : undefined}
                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                    index === active ? "w-14 bg-white/20" : "w-1.5 bg-white/25 hover:bg-white/55"
                  }`}
                >
                  {index === active && !paused && !reducedMotion && (
                    <motion.span
                      key={cycle}
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ background: project.accent }}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                    />
                  )}
                  {index === active && (paused || reducedMotion) && (
                    <span className="absolute inset-0 rounded-full" style={{ background: project.accent }} />
                  )}
                </button>
              ))}
              <span className="ml-2 font-mono text-[9px] tracking-[0.18em] text-zinc-500">
                {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play automatic project rotation" : "Pause automatic project rotation"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
              <button type="button" onClick={previous} aria-label="Previous project" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-white/30 hover:text-white">
                <ArrowLeft size={15} />
              </button>
              <button type="button" onClick={next} aria-label="Next project" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-white/30 hover:text-white">
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
