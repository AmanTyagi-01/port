"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Github, Pause, Play } from "lucide-react";

/**
 * Racing-inspired immersive hero (original implementation, no copied assets).
 * - Single 100svh near-black tunnel: project poster cards spiral in CSS 3D
 *   toward a glowing vanishing point right-of-center; active card is large
 *   on the left, the rest shrink / rotate / blur as they wind inward.
 * - Signal-red (#E10600) accent, warm off-white type, huge condensed title
 *   with red dot, mono counter, right-edge vertical tick progress rail.
 * - Auto-rotates every 4.5s; swipe/drag, arrows, ticks and keyboard
 *   (←/→ when the section is focused). Pauses on hover/focus/drag/hidden
 *   tab and never auto-plays under prefers-reduced-motion.
 * - Mobile: simplified snap carousel keeping the black/red/condensed look.
 * - Rest of the page (About … Contact) renders below this section as before;
 *   contact stays mail/GitHub/LinkedIn only — no form here.
 */

const AUTOPLAY_MS = 4500;
const RED = "#E10600";
const OFF_WHITE = "#F2EDE4";

const projects = [
  {
    id: "styllo",
    number: "01",
    name: "Styllo",
    title: "Styllo AI",
    category: "AI WARDROBE · MOBILE",
    tagline: "Your wardrobe. Reimagined.",
    description:
      "A personal styling companion that turns your closet into a living wardrobe — swipe outfit ideas built from clothes you already own.",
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
    name: "CareerSwipe",
    title: "CareerSwipe AI",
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
    title: "OpenIntel",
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
    name: "Retail Sales",
    title: "Retail Sales Analysis",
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

/**
 * Helix slots by distance from the active card. Cards wind from the large
 * left position toward the vanishing point (~78% / 42%).
 */
const SLOTS = [
  { left: "5%", top: "47%", scale: 1, rotate: -2, rotateY: 6, opacity: 1, blur: 0, z: 40 },
  { left: "41%", top: "27%", scale: 0.56, rotate: 7, rotateY: -14, opacity: 0.82, blur: 1, z: 30 },
  { left: "57%", top: "64%", scale: 0.4, rotate: -9, rotateY: -22, opacity: 0.55, blur: 2, z: 20 },
  { left: "69%", top: "40%", scale: 0.25, rotate: 13, rotateY: -30, opacity: 0.32, blur: 3.5, z: 10 },
] as const;

function PosterArt({ project, active }: { project: (typeof projects)[number]; active: boolean }) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image}
        alt={project.alt}
        draggable={false}
        loading={active ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full select-none object-cover"
        style={{ objectPosition: project.position }}
      />
    );
  }
  return (
    <div
      className="absolute inset-0 flex items-end justify-center gap-2.5 bg-gradient-to-br from-[#1c1710] to-[#0a0a0a] p-8"
      role="img"
      aria-label={project.alt}
    >
      {[42, 68, 54, 86, 63, 100, 78].map((h, i) => (
        <span
          key={i}
          className="w-7 rounded-t-md"
          style={{
            height: `${h}%`,
            background: `linear-gradient(to top, ${project.accent}44, ${project.accent})`,
          }}
        />
      ))}
    </div>
  );
}

export function ProjectFirstExperience() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const reducedMotion = useReducedMotion();
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileScrolling = useRef(false);

  const go = useCallback((index: number) => {
    setActive(((index % projects.length) + projects.length) % projects.length);
    setCycle((c) => c + 1);
  }, []);
  const next = useCallback(() => go(active + 1), [active, go]);
  const previous = useCallback(() => go(active - 1), [active, go]);

  /* Automatic rotation */
  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      if (!document.hidden) next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, next]);

  /* Keep the mobile snap carousel aligned with the active project */
  useEffect(() => {
    const el = mobileRef.current;
    if (!el || mobileScrolling.current) return;
    const card = el.children[active] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, [active, reducedMotion]);

  const project = projects[active];

  return (
    <section
      id="home"
      data-section="home"
      aria-label="Featured projects showcase"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); next(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); previous(); }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative h-[100svh] min-h-[600px] overflow-hidden outline-none"
      style={{ background: "#050505", color: OFF_WHITE }}
    >
      {/* Tunnel background: vanishing-point glow, rings, vignette, grain */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="racing-glow absolute inset-0"
          style={{
            background: `radial-gradient(560px circle at 78% 42%, ${project.accent}33, transparent 62%), radial-gradient(340px circle at 78% 42%, ${RED}26, transparent 60%)`,
          }}
        />
        {[180, 340, 540, 780].map((size, i) => (
          <span
            key={size}
            className="racing-ring absolute rounded-full border border-white/[0.07]"
            style={{
              left: "78%",
              top: "42%",
              width: size,
              height: size,
              animationDelay: `${i * 1.4}s`,
            }}
          />
        ))}
        <span
          className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: "78%", top: "42%", background: RED, boxShadow: `0 0 24px 6px ${RED}88` }}
        />
        <div className="racing-vignette absolute inset-0" />
        <div className="racing-grain absolute inset-0" />
      </div>

      {/* Top bar */}
      <header className="absolute inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-6 sm:px-8 lg:px-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em]">Aman Tyagi</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-white/50">
            Full-stack &amp; AI · Jaipur National University ’28
          </p>
        </div>
        <nav
          aria-label="Hero"
          className="flex items-center gap-1 rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur-md"
        >
          <a
            href="#home"
            className="rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            Index
          </a>
          <a
            href="#contact"
            className="rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white transition hover:opacity-85"
            style={{ background: RED }}
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Desktop helix stage */}
      <motion.div
        id="projects"
        data-section="projects"
        drag={reducedMotion ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragStart={() => setPaused(true)}
        onDragEnd={(_, info) => {
          setPaused(false);
          if (info.offset.x < -80 || info.velocity.x < -550) next();
          else if (info.offset.x > 80 || info.velocity.x > 550) previous();
        }}
        className="absolute inset-0 z-10 hidden cursor-grab active:cursor-grabbing md:block"
        style={{ perspective: 1400, touchAction: "pan-y" }}
      >
        {projects.map((p, i) => {
          const distance = (i - active + projects.length) % projects.length;
          const slot = SLOTS[distance];
          const isActive = distance === 0;
          return (
            <motion.article
              key={p.id}
              aria-hidden={!isActive}
              onClick={() => { if (!isActive) go(i); }}
              initial={false}
              animate={{
                left: slot.left,
                top: slot.top,
                y: "-50%",
                scale: slot.scale,
                rotate: slot.rotate,
                rotateY: slot.rotateY,
                opacity: slot.opacity,
                filter: `blur(${slot.blur}px) brightness(${isActive ? 1 : 0.72})`,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 170, damping: 26, mass: 0.9 }
              }
              style={{ zIndex: slot.z, transformStyle: "preserve-3d" }}
              className={`absolute aspect-[4/5] w-[min(30vw,430px)] overflow-hidden rounded-[4px] border bg-[#0d0d0d] ${
                isActive
                  ? "border-white/25 shadow-[0_50px_140px_rgba(0,0,0,0.8)]"
                  : "border-white/10"
              }`}
            >
              <PosterArt project={p} active={isActive} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
              <div className="absolute left-4 top-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: RED }} />
                {p.number} — {p.category}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-lg font-semibold uppercase tracking-wide">{p.title}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/65">{p.tagline}</p>
                {isActive && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    onPointerDown={(e) => e.stopPropagation()}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-black transition hover:scale-[1.03]"
                  >
                    <Github size={13} /> View on GitHub
                  </a>
                )}
              </div>
              <span
                className="absolute bottom-0 left-0 h-[3px] w-full origin-left"
                style={{ background: isActive ? RED : p.accent, opacity: isActive ? 1 : 0.5 }}
              />
            </motion.article>
          );
        })}
      </motion.div>

      {/* Mobile snap carousel */}
      <div
        ref={mobileRef}
        id="projects-mobile"
        aria-label="Featured projects"
        onScroll={() => {
          const el = mobileRef.current;
          if (!el) return;
          mobileScrolling.current = true;
          const index = Math.round(el.scrollLeft / (el.clientWidth * 0.82));
          if (index !== active && index >= 0 && index < projects.length) {
            setActive(index);
            setCycle((c) => c + 1);
          }
          window.setTimeout(() => { mobileScrolling.current = false; }, 160);
        }}
        className="racing-no-scrollbar absolute inset-x-0 top-[15%] z-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[11vw] md:hidden"
      >
        {projects.map((p, i) => (
          <article
            key={p.id}
            className={`relative aspect-[4/5] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[4px] border bg-[#0d0d0d] transition-opacity duration-300 ${
              i === active ? "border-white/25 opacity-100" : "border-white/10 opacity-55"
            }`}
          >
            <PosterArt project={p} active={i === active} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
            <div className="absolute left-4 top-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/85">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: RED }} />
              {p.number} — {p.category}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-lg font-semibold uppercase tracking-wide">{p.title}</p>
              <p className="mt-1 text-xs leading-5 text-white/65">{p.tagline}</p>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-black"
              >
                <Github size={13} /> View on GitHub
              </a>
            </div>
            <span
              className="absolute bottom-0 left-0 h-[3px] w-full"
              style={{ background: i === active ? RED : p.accent }}
            />
          </article>
        ))}
      </div>

      {/* Bottom-left: counter, meta, huge title */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-50 px-5 pb-8 sm:px-8 lg:px-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.id}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[11px] tracking-[0.3em] text-white/60">
              <span style={{ color: RED }}>{project.number}</span>
              {" / "}
              {String(projects.length).padStart(2, "0")}
              <span className="ml-4 uppercase">{project.stack.join(" · ")}</span>
            </p>
            <h1 className="racing-title mt-3 text-[clamp(2.6rem,8.5vw,7.5rem)]">
              {project.name}
              <span style={{ color: RED }}>.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/60">{project.description}</p>
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-auto mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white/40 hover:text-white"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white/40 hover:text-white"
          >
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play automatic project rotation" : "Pause automatic project rotation"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white/40 hover:text-white"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <span className="ml-3 hidden font-mono text-[9px] uppercase tracking-[0.24em] text-white/40 sm:block">
            Swipe · ← → · auto-rotating
          </span>
        </div>
      </div>

      {/* Right-edge vertical tick progress rail */}
      <div
        className="absolute right-4 top-1/2 z-50 flex -translate-y-1/2 flex-col items-end gap-3 sm:right-6"
        role="tablist"
        aria-label="Projects"
      >
        {projects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Show ${p.title}`}
            onClick={() => go(i)}
            className="group flex items-center gap-2 py-1"
          >
            <span
              className={`font-mono text-[9px] tracking-[0.2em] transition ${
                i === active ? "text-white" : "text-white/35 group-hover:text-white/70"
              }`}
            >
              {p.number}
            </span>
            <span className="relative block h-[2px] w-7 overflow-hidden bg-white/20">
              {i === active &&
                (paused || reducedMotion ? (
                  <span className="absolute inset-0" style={{ background: RED }} />
                ) : (
                  <motion.span
                    key={cycle}
                    className="absolute inset-y-0 left-0"
                    style={{ background: RED }}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                  />
                ))}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
