"use client";
import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { EditorialSection, FlowHeading, fadeUp, ease } from "@/components/Editorial";
import { Certificate } from "@/types/api";

/**
 * CYCLONE / VORTEX backdrop for Certificates (Aman's request,
 * technique inspired by the motion.page hero he screenshotted —
 * original canvas implementation, no copied assets or code):
 * concentric thin emerald/teal elliptical rings spiral into a
 * funnel throat and back out, with glowing orbiting particles.
 * Pointer movement eases the vortex centre; animation pauses
 * off-screen / hidden tab; reduced motion gets one static frame.
 * A dark scrim sits between canvas and content so card text
 * stays perfectly readable.
 */
function CycloneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, running = false, inView = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25); // PERF cap
    const pointer = { x: 0.5, y: 0.42, tx: 0.5, ty: 0.42 };
    const particles = Array.from({ length: 44 }, () => ({
      s: Math.random() * 2 - 1,
      angle: Math.random() * Math.PI * 2,
      speed: 0.25 + Math.random() * 0.9,
      size: 0.7 + Math.random() * 1.8,
      mint: Math.random() > 0.72,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      const cx = w * pointer.x;
      const cy = h * pointer.y;
      const maxR = Math.max(w, h) * 0.62;
      const phase = time * 0.00016;

      // Funnel rings: s=-1 (wide top) -> 0 (throat) -> +1 (wide base)
      const RINGS = 64; // PERF: was 110 ellipse strokes/frame
      for (let i = 0; i <= RINGS; i++) {
        const s = (i / RINGS) * 2 - 1;
        const spread = Math.pow(Math.abs(s), 1.65);
        const r = 14 + (maxR - 14) * spread;
        const ringY = cy + s * h * 0.46;
        const twist = phase * (1.6 - Math.abs(s)) + s * 1.15;
        const alpha = 0.05 + 0.34 * (1 - Math.abs(s)) + (i % 9 === 0 ? 0.16 : 0);
        ctx.beginPath();
        ctx.ellipse(cx + Math.sin(twist) * r * 0.05, ringY, r, r * 0.3, Math.sin(twist) * 0.06, 0, Math.PI * 2);
        ctx.strokeStyle = i % 11 === 0
          ? `rgba(167,232,204,${alpha + 0.12})`
          : i % 3 === 0
            ? `rgba(45,212,191,${alpha})`
            : `rgba(52,192,141,${alpha})`;
        ctx.lineWidth = i % 9 === 0 ? 1.3 : 0.8;
        ctx.stroke();
      }

      // Spiral arms winding into the throat
      for (let arm = 0; arm < 3; arm++) {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const t = i / 80;
          const s = t * 2 - 1;
          const r = 14 + (maxR - 14) * Math.pow(Math.abs(s), 1.65);
          const a = phase * 2.4 + arm * ((Math.PI * 2) / 3) + s * 2.6;
          const x = cx + Math.cos(a) * r;
          const y = cy + s * h * 0.46 + Math.sin(a) * r * 0.3;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(126,211,172,0.20)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Glowing particles orbiting the funnel
      for (const pt of particles) {
        pt.angle += 0.0035 * pt.speed * (1.7 - Math.abs(pt.s));
        const r = 20 + (maxR - 20) * Math.pow(Math.abs(pt.s), 1.65);
        const x = cx + Math.cos(pt.angle) * r;
        const y = cy + pt.s * h * 0.46 + Math.sin(pt.angle) * r * 0.3;
        ctx.beginPath();
        ctx.arc(x, y, pt.size, 0, Math.PI * 2);
        // PERF: shadowBlur per particle is notoriously slow; a
        // larger soft-alpha halo circle reads as the same glow.
        ctx.fillStyle = "rgba(52,192,141,0.18)";
        ctx.beginPath(); ctx.arc(x, y, pt.size * 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pt.mint ? "rgba(167,232,204,0.95)" : "rgba(52,192,141,0.8)";
        ctx.beginPath(); ctx.arc(x, y, pt.size, 0, Math.PI * 2); ctx.fill();
      }

      // Throat glow
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.34);
      glow.addColorStop(0, "rgba(52,192,141,0.30)");
      glow.addColorStop(1, "rgba(52,192,141,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(cx - maxR * 0.34, cy - maxR * 0.34, maxR * 0.68, maxR * 0.68);
    };

    const loop = (time: number) => {
      draw(time);
      if (running) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    if (reduced) {
      draw(4200); // one beautiful static frame
    }
    const ro = new ResizeObserver(() => { resize(); if (reduced) draw(4200); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) start(); else stop();
    }, { threshold: 0.04 });
    io.observe(canvas);
    let cachedRect: DOMRect | null = null;
    const onPointer = (e: PointerEvent) => {
      if (!inView) return;
      // PERF: cache rect (refresh 2x/sec max) instead of layout read per move
      if (!cachedRect) { cachedRect = canvas.getBoundingClientRect(); setTimeout(() => { cachedRect = null; }, 500); }
      const rect = cachedRect;
      pointer.tx = Math.min(0.82, Math.max(0.18, (e.clientX - rect.left) / rect.width));
      pointer.ty = Math.min(0.68, Math.max(0.2, (e.clientY - rect.top) / rect.height));
    };
    const onVis = () => { if (document.hidden) stop(); else if (inView) start(); };
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop(); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);

  return (
    <canvas ref={canvasRef} aria-hidden data-cursor-label="Cyclone"
      className="pointer-events-none absolute inset-0 h-full w-full" />
  );
}

export function CertificatesSection({ items }: { items?: Certificate[] }) {
  const list = items ?? [];
  return (
    <EditorialSection id="certificates" number="06" eyebrow="Certificates" tone="obsidian">
      {/* Cyclone vortex backdrop, bleeding to the section edges */}
      <div className="relative -mx-5 px-5 py-6 sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16">
        <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-[#34C08D]/20 bg-[#040906] shadow-[inset_0_0_120px_rgba(52,192,141,0.14)]">
          <CycloneCanvas />
          {/* readability scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050706]/72 via-[#050706]/38 to-[#050706]/78" />
        </div>
        <div className="relative z-10 px-2 py-10 sm:px-6">
          <FlowHeading text="Proof of learning" italicWord="learning" className="text-5xl sm:text-7xl lg:text-8xl" />
          {list.length === 0 ? (
            <motion.div {...fadeUp} transition={{ duration: 0.9, ease }} className="mt-12 max-w-xl rounded-[1.75rem] border border-[#34C08D]/30 bg-[#04120B]/85 p-8 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#34C08D]/45 bg-[#34C08D]/10">
                <Award className="h-7 w-7 text-[#34C08D]" />
              </span>
              <h3 className="mt-6 font-serif text-3xl italic text-[#F2F5F1]" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>
                Curated, not padded.
              </h3>
              <p className="mt-3 leading-relaxed text-[#C9DCD0]">
                Certificates are being verified before they go up here — nothing
                unconfirmed gets listed. Meanwhile the real proof is above:
                two internships and projects you can open and run.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["InternSpark", "Thiranex", "OpenIntel", "Styllo", "CareerSwipe AI"].map((chip) => (
                  <span key={chip} className="rounded-full border border-[#34C08D]/35 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A7E8CC]">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((cert, i) => (
                <motion.article key={cert._id} {...fadeUp} transition={{ duration: 0.85, delay: (i % 3) * 0.1, ease }} className="editorial-card rounded-[1.75rem] border border-[#34C08D]/25 bg-[#04120B]/82 p-8 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]">
                  <Award className="h-8 w-8 text-[#34C08D]" />
                  <h3 className="mt-6 font-serif text-2xl italic text-[#F2F5F1]" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>{cert.title}</h3>
                  <p className="mt-2 text-[#C9DCD0]">{cert.organization}</p>
                  <p className="mt-1 font-mono text-xs text-[#93A69B]">{new Date(cert.issueDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</p>
                  {cert.verificationUrl && (
                    <a href={cert.verificationUrl} target="_blank" rel="noopener noreferrer" className="editorial-link mt-6 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.2em] text-[#A7E8CC]">Verify <ArrowUpRight className="h-3.5 w-3.5" /></a>
                  )}
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </EditorialSection>
  );
}
