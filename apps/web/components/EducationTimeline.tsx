"use client";

import { Reveal } from "./Reveal";
import { useInView } from "@/hooks/useInView";
import { Education } from "@/types/api";

function formatDateRange(start: string, end: string | null | undefined, isCurrent: boolean): string {
  const startLabel = new Date(start).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  if (isCurrent) return `${startLabel} — Present`;
  if (!end) return startLabel;
  const endLabel = new Date(end).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  return `${startLabel} — ${endLabel}`;
}

function EducationItem({ edu, index }: { edu: Education; index: number }) {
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
            {edu.degree} <span className="text-neutral-500">· {edu.institution}</span>
          </h3>
          <span className="font-mono text-xs text-neutral-500">{formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}</span>
        </div>
        {edu.fieldOfStudy && <p className="mb-2 text-xs uppercase tracking-wide text-neutral-600">{edu.fieldOfStudy}</p>}
        {edu.description && <p className="text-sm text-neutral-400">{edu.description}</p>}
        {edu.grade && <p className="mt-1 font-mono text-xs text-neutral-500">Grade: {edu.grade}</p>}
      </Reveal>
    </div>
  );
}

export function EducationTimeline({ items }: { items: Education[] }) {
  if (items.length === 0) return null;

  return (
    <section id="education" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
            Journey — Education
          </p>
          <h2 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            Where I learned the fundamentals
          </h2>
        </Reveal>
        <div className="relative space-y-10 border-l border-white/10">
          {items.map((edu, i) => (
            <EducationItem key={edu._id} edu={edu} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
