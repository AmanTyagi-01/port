"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { Project, ProjectCategory } from "@/types/api";

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ai: "AI",
  web: "Web",
  mobile: "Mobile",
  iot: "IoT",
  data: "Data",
  tooling: "Tooling",
  other: "Other",
};

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category));
    return Array.from(set);
  }, [projects]);

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  if (projects.length === 0) {
    return <p className="text-sm text-neutral-500">No projects published yet.</p>;
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("all")}
          className="rounded-full px-3 py-1.5 text-xs font-mono transition-colors"
          style={{
            background: filter === "all" ? "var(--theme-accent)" : "rgba(255,255,255,0.06)",
            color: filter === "all" ? "#060807" : "#93A69B",
          }}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className="rounded-full px-3 py-1.5 text-xs font-mono transition-colors"
            style={{
              background: filter === c ? "var(--theme-accent)" : "rgba(255,255,255,0.06)",
              color: filter === c ? "#060807" : "#93A69B",
            }}
          >
            {CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => (
          <Reveal key={p._id} delay={(i % 6) * 80}>
            <Link
              href={`/projects/${p.slug}`}
              className="group relative block h-full rounded-2xl border p-6 transition-all hover:-translate-y-1"
              style={{
                borderColor: p.isFeatured ? "color-mix(in srgb, var(--theme-accent) 50%, transparent)" : "rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              {p.isFeatured && (
                <div
                  className="absolute -right-px -top-px rounded-bl-lg px-3 py-1 text-[10px] font-mono"
                  style={{ background: "var(--theme-accent)", color: "#060807" }}
                >
                  FLAGSHIP
                </div>
              )}
              <h3 className="mb-1 text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                {p.title}
              </h3>
              <p className="mb-3 line-clamp-2 text-sm text-neutral-400">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.techStack.slice(0, 3).map((s) => (
                  <span key={s} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] font-mono text-neutral-400">
                    {s}
                  </span>
                ))}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
