"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Pause, Play } from "lucide-react";
import { EditorialSection, FlowHeading, ease } from "@/components/Editorial";

/**
 * REAL-TIME RENDERING — live canvas previews of Aman's projects.
 * Every frame is drawn at runtime (requestAnimationFrame): animated
 * scenes per project, pointer-reactive (mouse + touch), click/tap
 * burst, play/pause. No screenshots, no invented metrics/users —
 * scenes illustrate what each project does, labels stay truthful.
 * Reduced motion / paused: one static frame, still labelled.
 */

const PROJECTS = [
  { id: "openintel", title: "OpenIntel", kind: "Real-Time Intelligence · Geospatial", stack: "React · FastAPI · MapLibre",
    desc: "A live dashboard layering aviation, wildfire and global-event data from public APIs onto one map-led workspace.",
    github: "https://github.com/AmanTyagi-01/openintel", accent: "#34C08D", hint: "Move your pointer — routes bend toward it" },
  { id: "styllo", title: "Styllo", kind: "AI Wardrobe · Mobile", stack: "Flutter · Dart",
    desc: "Swipe personalised outfit ideas built from clothes you already own — a personal styling companion in your pocket.",
    github: "https://github.com/AmanTyagi-01/styllo-ai-wardrobe-stylist", accent: "#7ED3AC", hint: "Outfit cards swipe themselves, live" },
  { id: "careerswipe", title: "CareerSwipe AI", kind: "Career Intelligence · In Progress", stack: "Flutter · Firebase",
    desc: "Swipe-based job discovery with explainable ATS resume matching — every match shows exactly why it fits.",
    github: "https://github.com/AmanTyagi-01/CareerSwipeAI", accent: "#A7E8CC", hint: "Match reasons explain themselves" },
  { id: "retail", title: "Retail Sales Analysis", kind: "Data Analysis · Python", stack: "Python · Pandas · NumPy",
    desc: "Exploratory analysis of 3,000+ retail sales records — revenue trends and customer patterns, charted.",
    github: "https://github.com/AmanTyagi-01/retail-sales-analysis", accent: "#2AA37C", hint: "Bars and trend line redraw every frame" },
  { id: "nexus", title: "Nexus AI", kind: "AI Product · Full-Stack", stack: "React · FastAPI",
    desc: "A full-stack AI product experiment — React interface over a FastAPI backend, built to explore applied AI workflows.",
    github: "https://github.com/AmanTyagi-01/nexus_ai", accent: "#9DB3A8", hint: "Nodes pulse through the network" },
] as const;
type Pid = (typeof PROJECTS)[number]["id"];

// PERF: static backdrop (gradient + ~600-dot grid) pre-rendered once
// per resize to an offscreen canvas; each frame is one drawImage with
// a small pointer-parallax offset instead of 600 arc fills.
let backdrop: HTMLCanvasElement | null = null;
function makeBackdrop(w: number, h: number, dpr: number) {
  backdrop = document.createElement("canvas");
  backdrop.width = Math.max(1, (w + 32) * dpr);
  backdrop.height = Math.max(1, (h + 24) * dpr);
  const b = backdrop.getContext("2d");
  if (!b) return;
  b.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bg = b.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0B120D"); bg.addColorStop(1, "#050706");
  b.fillStyle = bg; b.fillRect(0, 0, w + 32, h + 24);
  b.fillStyle = "rgba(52,192,141,0.16)";
  for (let x = 24; x < w + 32; x += 34) for (let y = 24; y < h + 24; y += 34) {
    b.beginPath(); b.arc(x, y, 1.3, 0, Math.PI * 2); b.fill();
  }
}

function draw(ctx: CanvasRenderingContext2D, id: Pid, w: number, h: number, t: number, mx: number, my: number, accent: string) {
  ctx.clearRect(0, 0, w, h);
  if (backdrop) {
    const ox = (mx - 0.5) * 14 - 16, oy = (my - 0.5) * 10 - 12;
    ctx.drawImage(backdrop, ox, oy, w + 32, h + 24);
  }
  ctx.lineWidth = 1.6;
  if (id === "openintel") {
    const pts = [[0.16,0.68],[0.34,0.34],[0.52,0.58],[0.68,0.28],[0.84,0.52],[0.44,0.78],[0.74,0.76]];
    pts.forEach(([px, py], i) => {
      const x = px * w, y = py * h;
      const pulse = 3 + Math.sin(t * 2.4 + i) * 1.6;
      ctx.strokeStyle = accent + "55";
      ctx.beginPath(); ctx.arc(x, y, 12 + ((t * 26 + i * 17) % 30), 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(x, y, pulse, 0, Math.PI * 2); ctx.fill();
      const [qx, qy] = pts[(i + 2) % pts.length];
      ctx.strokeStyle = accent + "88"; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(mx * w, my * h, qx * w, qy * h); ctx.stroke();
      const k = (t * 0.22 + i / pts.length) % 1;
      const bx = (1-k)*(1-k)*x + 2*(1-k)*k*mx*w + k*k*qx*w;
      const by = (1-k)*(1-k)*y + 2*(1-k)*k*my*h + k*k*qy*h;
      ctx.fillStyle = "#F2F5F1"; ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, Math.PI * 2); ctx.fill();
    });
  } else if (id === "styllo" || id === "careerswipe") {
    for (let i = 2; i >= 0; i--) {
      const sway = Math.sin(t * 1.5 + i * 1.2) * (10 + i * 8) + (mx - 0.5) * 30 * (i + 1) * 0.4;
      const cw = Math.min(190, w * 0.34), ch = h * 0.66;
      const x = w / 2 - cw / 2 + sway + i * 46 - 46, y = h / 2 - ch / 2 + i * 12;
      ctx.save(); ctx.translate(x + cw / 2, y + ch / 2); ctx.rotate((sway / w) * 0.5 + (i - 1) * 0.05);
      ctx.fillStyle = i === 0 ? "#10241A" : "#0D1712";
      ctx.strokeStyle = accent + (i === 0 ? "DD" : "55");
      ctx.beginPath(); ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 22); ctx.fill(); ctx.stroke();
      if (id === "styllo") {
        ["#34C08D", "#A7E8CC", "#1B4D3E"].forEach((c, j) => {
          ctx.fillStyle = c + "CC";
          ctx.beginPath(); ctx.roundRect(-cw / 2 + 18, -ch / 2 + 22 + j * (ch / 3.4), cw - 36, ch / 4.4, 12); ctx.fill();
        });
      } else {
        ["Skills", "Projects", "Experience"].forEach((label, j) => {
          const yy = -ch / 2 + 44 + j * 52;
          ctx.fillStyle = "#CBE3D4"; ctx.font = "12px monospace"; ctx.fillText(label, -cw / 2 + 18, yy);
          ctx.fillStyle = "rgba(255,255,255,0.12)";
          ctx.beginPath(); ctx.roundRect(-cw / 2 + 18, yy + 8, cw - 36, 7, 4); ctx.fill();
          ctx.fillStyle = accent;
          const frac = 0.45 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.8 + j * 1.7));
          ctx.beginPath(); ctx.roundRect(-cw / 2 + 18, yy + 8, (cw - 36) * frac, 7, 4); ctx.fill();
        });
      }
      ctx.restore();
    }
  } else if (id === "retail") {
    const base = h * 0.82, left = w * 0.12, bw = (w * 0.72) / 9;
    ctx.strokeStyle = "rgba(242,245,241,0.35)";
    ctx.beginPath(); ctx.moveTo(left, h * 0.16); ctx.lineTo(left, base); ctx.lineTo(w * 0.9, base); ctx.stroke();
    const tops: Array<[number, number]> = [];
    for (let i = 0; i < 8; i++) {
      const frac = 0.3 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 0.9)) * (0.55 + i / 14);
      const bh = frac * h * 0.58, x = left + 14 + i * bw;
      ctx.fillStyle = accent + "CC";
      ctx.beginPath(); ctx.roundRect(x, base - bh, bw * 0.58, bh, 6); ctx.fill();
      tops.push([x + bw * 0.29, base - bh - 8]);
    }
    ctx.strokeStyle = "#F2F5F1"; ctx.lineWidth = 2.2; ctx.beginPath();
    tops.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
    tops.forEach(([x, y]) => { ctx.fillStyle = "#A7E8CC"; ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill(); });
  } else {
    const nodes = Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const r = (i % 3 === 0 ? 0.34 : 0.2) + Math.sin(t + i) * 0.015;
      return [w / 2 + Math.cos(a + t * 0.08) * r * w + (mx - 0.5) * 22,
              h / 2 + Math.sin(a + t * 0.08) * r * h * 1.5 + (my - 0.5) * 16] as const;
    });
    nodes.forEach(([x, y], i) => {
      const [qx, qy] = nodes[(i + 3) % nodes.length];
      ctx.strokeStyle = accent + "44"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(qx, qy); ctx.stroke();
      ctx.strokeStyle = accent + "22"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(w / 2, h / 2); ctx.stroke();
      ctx.fillStyle = accent; ctx.beginPath();
      ctx.arc(x, y, 3 + Math.sin(t * 3 + i) * 1.4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#F2F5F1"; ctx.beginPath();
    ctx.arc(w / 2, h / 2, 7 + Math.sin(t * 2.6) * 2, 0, Math.PI * 2); ctx.fill();
  }
  // pointer glow
  const glow = ctx.createRadialGradient(mx * w, my * h, 0, mx * w, my * h, 170);
  glow.addColorStop(0, accent + "2E"); glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
}

export function RealTimeProjects() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0.5, y: 0.5 });
  const project = PROJECTS[active];
  const live = playing && !reduced;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0; let w = 0; let h = 0; let inView = false; let running = false;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(1.25, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.max(1, w * dpr); canvas.height = Math.max(1, h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeBackdrop(w, h, dpr);
      if (!live) draw(ctx, project.id, w, h, 1.2, pointer.current.x, pointer.current.y, project.accent);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    // PERF: rAF runs ONLY while the canvas is on screen (was drawing
    // 60fps forever, even sections away) and pauses on hidden tab.
    const start = performance.now();
    const loop = (now: number) => {
      if (!running) return;
      draw(ctx, project.id, w, h, (now - start) / 1000, pointer.current.x, pointer.current.y, project.accent);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      const should = live && inView && !document.hidden;
      if (should && !running) { running = true; raf = requestAnimationFrame(loop); }
      if (!should && running) { running = false; cancelAnimationFrame(raf); }
    };
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [project, live]);

  function onPointer(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    if (!live && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) draw(ctx, project.id, r.width, r.height, 1.2, pointer.current.x, pointer.current.y, project.accent);
    }
  }

  return (
    <EditorialSection id="live-render" number="02·5" eyebrow="Real-time rendering — live canvas" tone="obsidian">
      <FlowHeading text="Rendered live, right now" italicWord="live," className="text-5xl sm:text-7xl lg:text-8xl" />
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">
        No screenshots — each project below is drawn frame-by-frame in your browser.
        Move your mouse or finger over it; it reacts in real time.
      </p>

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Live project previews">
        {PROJECTS.map((p, i) => (
          <motion.button key={p.id} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
            whileHover={reduced ? undefined : { y: -3, scale: 1.04 }} whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${i === active ? "border-transparent bg-[#34C08D] font-semibold text-[#04120B]" : "border-white/15 text-neutral-200 hover:border-[#34C08D]/60 hover:text-[#A7E8CC]"}`}>
            {p.title}
          </motion.button>
        ))}
        <motion.button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause live rendering" : "Play live rendering"}
          whileHover={reduced ? undefined : { scale: 1.08 }} whileTap={{ scale: 0.92 }}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#34C08D]/60 bg-[#34C08D]/15 text-[#A7E8CC] transition-colors hover:bg-[#34C08D] hover:text-[#060807]">
          {live ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </motion.button>
      </div>

      <motion.div
        initial={reduced ? false : { clipPath: "inset(12% 6% 12% 6% round 2rem)", opacity: 0.4 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 2rem)", opacity: 1 }}
        viewport={{ once: false, amount: 0.35 }} transition={{ duration: 1.1, ease }}
        onPointerMove={onPointer} onPointerDown={onPointer} data-cursor-label="Live"
        className="relative mt-6 overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_50px_110px_-30px_rgba(0,0,0,0.85)] [touch-action:pan-y]">
        <canvas ref={canvasRef} role="img"
          aria-label={`Live animated preview illustrating ${project.title}: ${project.desc}`}
          className="block aspect-[4/3] w-full sm:aspect-[16/8]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-7">
          <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E4F0E8]">
            {project.kind}
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#A7E8CC]">
            <span className={`h-2 w-2 rounded-full bg-[#34C08D] ${live ? "animate-pulse" : "opacity-40"}`} />
            {live ? "Rendering live" : "Paused"}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050706]/95 via-[#050706]/55 to-transparent p-5 pt-16 sm:p-7 sm:pt-20">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={project.id}
              initial={reduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.55, ease }}>
              <h3 className="font-serif text-4xl italic sm:text-5xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{project.title}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#CBE3D4] sm:text-base">{project.desc}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7ED3AC]">{project.stack}</span>
                <span className="hidden font-mono text-[11px] text-neutral-400 sm:inline">· {project.hint}</span>
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="group ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-[#A7E8CC] transition-colors hover:text-white">
                  <Github className="h-4 w-4" /> View code
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </EditorialSection>
  );
}
