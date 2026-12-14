"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Pause, Play } from "lucide-react";

/**
 * Premium editorial hero — mint ivory / black / emerald.
 * Full-page (100svh) auto-swiping project showcase: 3D tilt card stack,
 * per-letter 3D text flow, rotating role line, aurora + particle background,
 * marquee text flow, magnetic buttons, spring physics throughout.
 * Transform/opacity only (60fps). Autoplay is ON by default and only
 * stops via the play/pause button or a hidden tab — hovering/focusing
 * the hero does NOT pause it. Under prefers-reduced-motion it starts
 * paused, but pressing play explicitly enables it.
 */

const AUTOPLAY_MS = 4500;
const EASE = [0.16, 1, 0.3, 1] as const;
const EMERALD = "#34C08D";

const projects = [
  {
    id: "styllo",
    number: "01",
    title: "Styllo",
    category: "AI Wardrobe · Mobile",
    tagline: "Your wardrobe, reimagined.",
    description:
      "Swipe personalised outfit ideas built from clothes you already own — a personal styling companion in your pocket.",
    stack: ["Flutter", "Dart"],
    image:
      "https://raw.githubusercontent.com/AmanTyagi-01/styllo-ai-wardrobe-stylist/main/docs/screenshots/screen_today.png",
    alt: "Styllo daily outfit recommendation screen",
    github: "https://github.com/AmanTyagi-01/styllo-ai-wardrobe-stylist",
    accent: "#34C08D",
    position: "center 16%",
  },
  {
    id: "careerswipe",
    number: "02",
    title: "CareerSwipe AI",
    category: "Career Intelligence · In Progress",
    tagline: "The next opportunity is a swipe away.",
    description:
      "Swipe-based job discovery with explainable ATS resume matching — every match shows exactly why it fits.",
    stack: ["Flutter", "Firebase"],
    image:
      "https://raw.githubusercontent.com/AmanTyagi-01/CareerSwipeAI/main/docs/screenshots/01_discover_jobs_swipe.png",
    alt: "CareerSwipe AI job discovery interface",
    github: "https://github.com/AmanTyagi-01/CareerSwipeAI",
    accent: "#9DB3A8",
    position: "center 14%",
  },
  {
    id: "openintel",
    number: "03",
    title: "OpenIntel",
    category: "Real-Time Intelligence · Geospatial",
    tagline: "A wider view of a changing world.",
    description:
      "A live dashboard layering aviation, wildfire and global event data from public APIs onto one map-led workspace.",
    stack: ["React", "FastAPI", "MapLibre"],
    image:
      "https://raw.githubusercontent.com/AmanTyagi-01/openintel/master/openintel/frontend/src/assets/hero.png",
    alt: "OpenIntel global intelligence dashboard",
    github: "https://github.com/AmanTyagi-01/openintel",
    accent: "#7FB89E",
    position: "center",
  },
  {
    id: "retail",
    number: "04",
    title: "Retail Sales Analysis",
    category: "Data Analysis · Python",
    tagline: "3,000+ records, turned into decisions.",
    description:
      "Exploratory analysis of 3,000+ retail sales records with Python and Pandas — revenue trends and customer patterns.",
    stack: ["Python", "Pandas", "NumPy"],
    image: "",
    alt: "Retail sales analysis charts",
    github: "https://github.com/AmanTyagi-01/retail-sales-analysis",
    accent: "#7ED3AC",
    position: "center",
  },
];

const ROLES = ["Full-Stack Developer", "Flutter Developer", "AI Builder", "Data Analyst"];
const MARQUEE = ["Flutter", "React", "Python", "FastAPI", "TypeScript", "Next.js", "Firebase", "Pandas", "REST APIs", "SQL"];
const PARTICLES = [
  [8, 22, 3, 0], [16, 68, 2, 1.4], [24, 38, 2, 2.6], [34, 82, 3, 0.8], [44, 18, 2, 3.2],
  [54, 74, 2, 1.9], [62, 30, 3, 0.4], [71, 62, 2, 2.2], [79, 24, 2, 3.7], [87, 70, 3, 1.1],
  [93, 42, 2, 2.9], [12, 88, 2, 4.1], [48, 52, 2, 0.6], [67, 88, 2, 3.4], [90, 12, 2, 1.7],
] as const;

/* Per-letter 3D flip-in text flow */
function FlowText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <span className={className} style={{ perspective: 700 }} aria-label={text} role="text">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block will-change-transform"
          initial={reduced ? false : { opacity: 0, rotateX: -92, y: "0.35em" }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 0.85, delay: delay + i * 0.035, ease: EASE }}
          style={{ transformOrigin: "50% 100%" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* Magnetic hover button (spring, transform only) */
function Magnetic({ href, children, primary = false }: {
  href: string; children: ReactNode; primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 16, mass: 0.4 });
  const y = useSpring(my, { stiffness: 180, damping: 16, mass: 0.4 });
  const reduced = useReducedMotion();
  function onMove(e: MouseEvent) {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.34);
  }
  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      whileTap={{ scale: 0.97 }}
      style={{ x, y }}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 will-change-transform ${
        primary
          ? "bg-[#34C08D] text-[#060807] hover:bg-[#7ED3AC]"
          : "border border-white/20 text-[#F2F5F1] hover:border-[#34C08D]/70 hover:text-[#A7E8CC]"
      }`}
    >
      {children}
    </motion.a>
  );
}

function ProjectArt({ project }: { project: (typeof projects)[number] }) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image}
        alt={project.alt}
        draggable={false}
        decoding="async" className="premium-kenburns absolute inset-0 h-full w-full select-none object-cover"
        style={{ objectPosition: project.position }}
      />
    );
  }
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-3 bg-gradient-to-br from-[#161D18] to-[#060807] p-10" role="img" aria-label={project.alt}>
      {[42, 68, 54, 86, 63, 100, 78].map((h, i) => (
        <motion.span
          key={i}
          className="w-8 rounded-t-lg"
          style={{
            height: `${h}%`,
            background: `linear-gradient(to top, ${project.accent}33, ${project.accent})`,
            transformOrigin: "bottom",
          }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: EASE }}
        />
      ))}
    </div>
  );
}

export function ProjectFirstExperience() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [userPaused, setUserPaused] = useState(false);
  const [motionOverride, setMotionOverride] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [role, setRole] = useState(0);
  const reduced = useReducedMotion();
  const project = projects[active];

  const go = useCallback((index: number, dir = 1) => {
    setDirection(dir);
    setActive(((index % projects.length) + projects.length) % projects.length);
    setCycle((c) => c + 1);
  }, []);
  const next = useCallback(() => go(active + 1, 1), [active, go]);
  const previous = useCallback(() => go(active - 1, -1), [active, go]);

  /* Autoplay ON by default. Only the play/pause button (userPaused)
     or a hidden tab stops it; reduced-motion starts paused until the
     user explicitly presses play (motionOverride). */
  const autoplay = !userPaused && (!reduced || motionOverride);

  const toggleAutoplay = useCallback(() => {
    if (autoplay) {
      setUserPaused(true); // progress bar freezes in place
    } else {
      setUserPaused(false);
      setMotionOverride(true);
      setCycle((c) => c + 1); // restart timer + progress bar in sync
    }
  }, [autoplay]);

  /* Auto-swipe every 4.5s; timer resets on every slide change or
     interaction (cycle), so it always resumes after swipe/arrows/dots. */
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => { if (!document.hidden) next(); }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplay, next, cycle]);

  /* Returning to the tab restarts the cycle so the progress bar and
     the 4.5s timer stay in sync instead of jumping. */
  useEffect(() => {
    if (!autoplay) return;
    const onVisible = () => { if (!document.hidden) setCycle((c) => c + 1); };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [autoplay]);

  /* Rotating role line */
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => { if (!document.hidden) setRole((r) => (r + 1) % ROLES.length); }, 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  /* 3D tilt following pointer (spring-smoothed) */
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), { stiffness: 120, damping: 18 });
  const glow = useTransform([px, py], ([gx, gy]: number[]) =>
    `radial-gradient(420px circle at ${gx * 100}% ${gy * 100}%, ${project.accent}2E, transparent 65%)`);
  const tiltRect = useRef<DOMRect | null>(null);
  function onTilt(e: MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    if (!tiltRect.current) { tiltRect.current = e.currentTarget.getBoundingClientRect(); setTimeout(() => { tiltRect.current = null; }, 400); }
    const r = tiltRect.current;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  /* Scroll-out parallax: hero content drifts up, scales down and
     fades as the next band glides over — no hard page edge. */
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const heroSmooth = useSpring(heroProgress, { stiffness: 70, damping: 26, mass: 0.6 });
  const heroY = useTransform(heroSmooth, [0, 1], reduced ? [0, 0] : [0, 110]);
  const heroScale = useTransform(heroSmooth, [0, 1], reduced ? [1, 1] : [1, 0.96]);
  const bgY = useTransform(heroSmooth, [0, 1], reduced ? [0, 0] : [0, 160]);

  const fadeUp = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      ref={sectionRef}
      id="home"
      data-section="home"
      aria-label="Aman Tyagi — featured projects"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") previous();
      }}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#060807] text-[#F2F5F1] outline-none"
    >
      {/* ---- Background animation: aurora, particles, grain, watermark ---- */}
      <motion.div aria-hidden style={{ y: bgY }} className="pointer-events-none absolute inset-0 will-change-transform">
        {/* PERF: static radial gradients — was blur-3xl layers with a
            drift animation + animated background repaint per slide */}
        <div aria-hidden className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full"
          style={{ background: `radial-gradient(circle, ${project.accent}38, transparent 65%)` }} />
        <div aria-hidden className="absolute bottom-[-20%] left-[-8%] h-[30rem] w-[30rem] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(112,86,102,0.30), transparent 65%)" }} />
        {PARTICLES.map(([left, top, size, delay], i) => (
          <span key={i} className="particle absolute rounded-full bg-[#A7E8CC]"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }} />
        ))}
        <div className="premium-grain absolute inset-0" />
        <AnimatePresence mode="wait">
          <motion.span
            key={project.id}
            initial={reduced ? false : { opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -60 }}
            transition={{ duration: 1, ease: EASE }}
            className="premium-outline-text absolute right-[-2%] top-[8%] select-none font-serif text-[19vw] font-semibold italic leading-none"
          >
            {project.title.split(" ")[0]}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* No hero top bar: SiteHeader (fixed, AppShell) is the single
          header — logo left, nav pills + Contact right, Menu on mobile.
          Main grid below carries top padding to clear it. */}

      {/* ---- Main grid ---- */}
      <motion.div style={{ y: heroY, scale: heroScale }} className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-12 px-5 pb-10 pt-24 will-change-transform sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:px-12 lg:pt-20">
        {/* Left: editorial copy */}
        <div>
          <motion.p {...fadeUp(0.2)} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#34C08D]">
            <span className="h-px w-10 bg-[#34C08D]/70" />
            B.Tech CSE · Jaipur National University ’28
          </motion.p>

          <h1 className="mt-6 font-serif text-[clamp(3rem,7.5vw,6.2rem)] font-medium leading-[1.02] tracking-tight">
            <FlowText text="Building" delay={0.25} />
            <br />
            <span className="text-shine-premium italic"><FlowText text="intelligent" delay={0.55} /></span>
            <br />
            <FlowText text="products." delay={0.95} />
          </h1>

          <motion.div {...fadeUp(1.15)} className="mt-7 flex h-7 items-center gap-3 text-lg text-[#E4F0E8]">
            <span className="text-[#93A69B]">I’m a</span>
            <span className="relative inline-block min-w-[13.5rem] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={role}
                  initial={reduced ? false : { y: "110%", rotateX: -60, opacity: 0 }}
                  animate={{ y: 0, rotateX: 0, opacity: 1 }}
                  exit={reduced ? undefined : { y: "-110%", rotateX: 60, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="block font-medium text-[#A7E8CC]"
                >
                  {ROLES[role]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p {...fadeUp(1.25)} className="mt-4 max-w-xl leading-relaxed text-[#C4DCD0]">
            Python Developer Intern at <span className="text-[#F2F5F1]">InternSpark</span> and Web Development
            Intern at <span className="text-[#F2F5F1]">Thiranex</span> — crafting Flutter apps, full-stack
            products and AI-powered tools with care for every detail.
          </motion.p>

          <motion.div {...fadeUp(1.35)} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic href="#projects" primary>
              View Projects
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Magnetic>
            <Magnetic href="mailto:tyagiaman202@gmail.com">
              <Mail className="h-4 w-4" /> tyagiaman202@gmail.com
            </Magnetic>
            <span className="flex items-center gap-2">
              {([
                ["GitHub", "https://github.com/AmanTyagi-01", Github],
                ["LinkedIn", "https://www.linkedin.com/in/aman-tyagi-3b59b5321", Linkedin],
              ] as const).map(([label, href, Icon]) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  whileHover={reduced ? undefined : { y: -3, rotate: -4 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 320, damping: 16 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#E4F0E8] transition-colors duration-300 hover:border-[#34C08D]/70 hover:text-[#A7E8CC]">
                  <Icon className="h-[18px] w-[18px]" />
                </motion.a>
              ))}
            </span>
          </motion.div>
        </div>

        {/* Right: 3D auto-swiping project stack */}
        <motion.div {...fadeUp(0.45)} className="relative mx-auto w-full max-w-[580px]" style={{ perspective: 1400 }}>
          {/* Peek cards behind */}
          {[2, 1].map((offset) => {
            const p = projects[(active + offset) % projects.length];
            return (
              <motion.div key={p.id} aria-hidden
                className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0D120E]"
                animate={{
                  x: offset * 26, y: offset * 14, rotate: offset * 3.2,
                  scale: 1 - offset * 0.045, opacity: offset === 1 ? 0.55 : 0.3,
                }}
                transition={{ type: "spring", stiffness: 90, damping: 20 }}
                style={{ zIndex: 10 - offset }}
              >
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" draggable={false} loading="lazy" decoding="async" className="h-full w-full object-cover opacity-70" style={{ objectPosition: p.position }} />
                ) : null}
              </motion.div>
            );
          })}

          <motion.div
            onMouseMove={onTilt}
            onMouseLeave={() => { px.set(0.5); py.set(0.5); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d", zIndex: 20 }}
            className="relative will-change-transform"
          >
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.article
                key={project.id}
                custom={direction}
                initial={reduced ? false : { opacity: 0, x: direction * 120, rotateY: direction * -14, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, x: direction * -120, rotateY: direction * 14, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 110, damping: 20, mass: 0.9 }}
                drag={reduced ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70 || info.velocity.x < -450) next();
                  else if (info.offset.x > 70 || info.velocity.x > 450) previous();
                  else setCycle((c) => c + 1); // resume autoplay after interaction
                }}
                className="relative aspect-[4/3.35] cursor-grab overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0D120E] shadow-[0_50px_110px_-30px_rgba(0,0,0,0.85)] active:cursor-grabbing sm:aspect-[4/3]"
                aria-live="polite"
              >
                <ProjectArt project={project} />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050706]/95 via-[#050706]/25 to-transparent" />
                <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-60" style={{ background: glow }} />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6" style={{ transform: "translateZ(45px)" }}>
                  <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#E4F0E8]">
                    {project.category}
                  </span>
                  <span className="font-serif text-lg italic" style={{ color: project.accent }}>{project.number}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7" style={{ transform: "translateZ(60px)" }}>
                  <motion.h2
                    initial={reduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
                    className="font-serif text-4xl font-medium tracking-tight sm:text-5xl"
                  >
                    {project.title}
                  </motion.h2>
                  <motion.p
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                    className="mt-1 font-serif text-lg italic" style={{ color: project.accent }}
                  >
                    {project.tagline}
                  </motion.p>
                  <motion.p
                    initial={reduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
                    className="mt-3 hidden max-w-md text-sm leading-relaxed text-[#CBE3D4] sm:block"
                  >
                    {project.description}
                  </motion.p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {project.stack.map((s, i) => (
                      <motion.span key={s}
                        initial={reduced ? false : { opacity: 0, y: 10, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.34 + i * 0.07, ease: EASE }}
                        className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-xs text-[#E4F0E8]">
                        {s}
                      </motion.span>
                    ))}
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="group ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-[#A7E8CC] transition-colors hover:text-white">
                      <Github className="h-4 w-4" /> View code
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </motion.div>

          {/* Controls: counter, progress bars, arrows, play/pause */}
          <div className="relative z-20 mt-7 flex items-center gap-5">
            <span className="font-serif text-lg italic text-[#93A69B]">
              <span className="text-[#F2F5F1]">{project.number}</span> / 04
            </span>
            <div className="flex flex-1 items-center gap-2" role="tablist" aria-label="Projects">
              {projects.map((p, i) => (
                <button key={p.id} role="tab" aria-selected={i === active} aria-label={`Show ${p.title}`}
                  onClick={() => go(i, i > active ? 1 : -1)}
                  className="group relative h-6 flex-1">
                  <span className={`absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full transition-colors duration-300 ${
                    i === active ? "bg-white/20" : "bg-white/10 group-hover:bg-white/30"}`}>
                    {i === active && (
                      <span key={cycle} className="premium-progress block h-full origin-left rounded-full"
                        style={{ background: EMERALD, animationPlayState: autoplay ? "running" : "paused" }} />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {([
                ["Previous project", previous, ArrowLeft],
                ["Next project", next, ArrowRight],
              ] as const).map(([label, fn, Icon]) => (
                <motion.button key={label} onClick={fn} aria-label={label}
                  whileHover={reduced ? undefined : { scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#E4F0E8] transition-colors duration-300 hover:border-[#34C08D]/70 hover:text-[#A7E8CC]">
                  <Icon className="h-4 w-4" />
                </motion.button>
              ))}
              <motion.button onClick={toggleAutoplay}
                aria-label={autoplay ? "Pause auto-play" : "Play auto-play"}
                title={autoplay ? "Pause" : "Play"}
                whileHover={reduced ? undefined : { scale: 1.08 }} whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#34C08D]/60 bg-[#34C08D]/15 text-[#A7E8CC] transition-colors duration-300 hover:bg-[#34C08D] hover:text-[#060807]">
                {autoplay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom blend into the next band — gradient melt, no hard cut */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-36 bg-gradient-to-b from-transparent to-[#050706]" />

      {/* ---- Marquee text flow ---- */}
      <motion.div {...fadeUp(1.5)} aria-hidden className="relative z-10 overflow-hidden border-t border-white/10 py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="premium-marquee flex w-max items-center gap-8 pr-8">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap font-serif text-xl italic text-[#7E9186]">
              {item}
              <span className="h-1.5 w-1.5 rotate-45 bg-[#34C08D]/80" />
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
