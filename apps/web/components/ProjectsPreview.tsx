import Link from "next/link";
import { Reveal } from "./Reveal";
import { Project } from "@/types/api";

export function ProjectsPreview({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-[1400px] text-center text-sm text-neutral-500">
          No projects published yet — check back soon, or visit{" "}
          <Link href="/projects" className="underline">
            the full projects page
          </Link>
          .
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="mb-12">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
            03 — Selected Work
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            Things I&apos;ve actually shipped
          </h2>
        </Reveal>
      </div>

      <div className="flex gap-6 overflow-x-auto px-5 pb-4 sm:px-8" style={{ scrollSnapType: "x mandatory" }}>
        {projects.map((p, i) => (
          <div key={p._id} className="w-[85vw] shrink-0 sm:w-[420px]" style={{ scrollSnapAlign: "start" }}>
            <Reveal delay={i * 90}>
              <Link
                href={`/projects/${p.slug}`}
                className="group relative block overflow-hidden rounded-2xl border p-7 transition-all hover:-translate-y-1"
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
                {p.media.thumbnail ? (
                  <div className="relative mb-4 h-40 w-full overflow-hidden rounded-lg bg-white/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.media.thumbnail}
                      alt={p.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                ) : (
                  <div
                    className="mb-4 flex h-40 w-full items-center justify-center rounded-lg text-xs font-mono text-neutral-600"
                    style={{ background: "rgba(255,255,255,0.04)" }}
                  >
                    no preview yet
                  </div>
                )}
                <h3 className="mb-1 text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                  {p.title}
                </h3>
                <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-neutral-400">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.techStack.slice(0, 4).map((s) => (
                    <span key={s} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-mono text-neutral-300">
                      {s}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-[1400px] px-5 sm:px-8">
        <Link href="/projects" className="text-sm font-medium" style={{ color: "var(--theme-accent)" }}>
          View all projects →
        </Link>
      </div>
    </section>
  );
}
