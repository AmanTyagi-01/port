import { Reveal } from "./Reveal";
import { SkillsGrouped } from "@/types/api";

const CATEGORY_LABELS: Record<string, string> = {
  programming: "Programming",
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  cloud: "Cloud",
  devops: "DevOps",
  ai: "AI / Tooling",
  tools: "Tools",
  "soft-skills": "Soft Skills",
};

export function SkillsSection({ grouped }: { grouped: SkillsGrouped }) {
  const categories = Object.keys(grouped);

  if (categories.length === 0) {
    return null;
  }

  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
            02 — Toolkit
          </p>
          <h2 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            What I build with
          </h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, i) => (
            <Reveal
              key={category}
              delay={i * 110}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform hover:-translate-y-1"
            >
              <h3 className="mb-4 font-mono text-xs uppercase tracking-wide" style={{ color: "var(--theme-accent)" }}>
                {CATEGORY_LABELS[category] ?? category}
              </h3>
              <ul className="space-y-2.5">
                {grouped[category].map((skill) => (
                  <li key={skill._id} className="flex items-center justify-between gap-2 text-sm text-neutral-300">
                    <span className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full" style={{ background: "var(--theme-accent)" }} />
                      {skill.name}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-600">{skill.yearsExperience}y</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
