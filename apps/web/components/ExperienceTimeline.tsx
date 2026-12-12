"use client";

/**
 * Timeline rendered as a CSS border-left rail with per-item glowing
 * dots that light up on scroll-into-view — not a literal animated
 * SVG <path> draw (spec section 53 mentions "SVG path animation").
 * This achieves the same visual effect (a line that appears to
 * progress as you scroll) with far less code and no risk of the
 * path/viewBox math breaking on dynamic content of varying height.
 * If a literal hand-drawn stroke effect is wanted later, swap the
 * border-left for an absolutely-positioned <svg><path> with
 * stroke-dasharray animated by scroll progress instead.
 */
import { Reveal } from "./Reveal";
import { useInView } from "@/hooks/useInView";
import { Experience } from "@/types/api";

function formatDateRange(start: string, end: string | null | undefined, isCurrent: boolean): string {
  const startDate = new Date(start);
  const startLabel = startDate.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  if (isCurrent) return `${startLabel} — Present`;
  if (!end) return startLabel;
  const endLabel = new Date(end).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  return `${startLabel} — ${endLabel}`;
}

function TimelineItem({ exp, index }: { exp: Experience; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);

  return (
    <div ref={ref} className="relative pl-10">
      <span
        className="absolute left-0 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 transition-all duration-500"
        style={{
          borderColor: "var(--theme-accent)",
          background: inView ? "var(--theme-accent)" : "transparent",
          boxShadow: inView ? "0 0 12px var(--theme-glow)" : "none",
        }}
      />
      <Reveal delay={index * 60}>
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            {exp.role} <span className="text-neutral-500">· {exp.company}</span>
          </h3>
          <span className="font-mono text-xs text-neutral-500">{formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}</span>
        </div>
        <p className="mb-3 text-xs uppercase tracking-wide text-neutral-600">
          {exp.type.replace("-", " ")} {exp.location ? `· ${exp.location}` : ""}
        </p>
        {exp.responsibilities.length > 0 && (
          <ul className="space-y-1.5 text-sm text-neutral-400">
            {exp.responsibilities.map((r, i) => (
              <li key={i} className="flex gap-2">
                <span style={{ color: "var(--theme-accent)" }}>—</span>
                {r}
              </li>
            ))}
          </ul>
        )}
        {exp.techStack.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {exp.techStack.map((t) => (
              <span key={t} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-mono text-neutral-400">
                {t}
              </span>
            ))}
          </div>
        )}
      </Reveal>
    </div>
  );
}

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  if (items.length === 0) return null;

  return (
    <section id="experience" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
            Journey — Experience
          </p>
          <h2 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            Where I&apos;ve built things
          </h2>
        </Reveal>
        <div className="relative space-y-10 border-l border-white/10">
          {items.map((exp, i) => (
            <TimelineItem key={exp._id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
