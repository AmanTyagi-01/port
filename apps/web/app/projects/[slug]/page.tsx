import { notFound } from "next/navigation";
import { cache } from "react";
import Link from "next/link";
import { projectsService } from "@/services/projects.service";
import { ApiClientError } from "@/lib/api";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

/** Cached per-request so generateMetadata() and the page body share one network call instead of two. */
const getProject = cache(async (slug: string) => {
  try {
    return await projectsService.getBySlug(slug);
  } catch (err) {
    if (err instanceof ApiClientError && err.status === 404) {
      return null;
    }
    throw err;
  }
});

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description, images: project.media.thumbnail ? [project.media.thumbnail] : [] },
  };
}

function DetailBlock({ title, content }: { title: string; content?: string }) {
  if (!content) return null;
  return (
    <Reveal className="border-t border-white/10 pt-8">
      <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
        {title}
      </h2>
      <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-400 sm:text-base">{content}</p>
    </Reveal>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[1000px]">
        {/* Hero banner */}
        <Reveal>
          <Link href="/projects" className="mb-6 inline-block text-sm text-neutral-500 hover:text-neutral-300">
            ← All projects
          </Link>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full px-3 py-1 text-xs font-mono" style={{ background: "var(--theme-accent)", color: "#060807" }}>
              {project.category.toUpperCase()}
            </span>
            <span className="font-mono text-xs text-neutral-500">v{project.version}</span>
            <span className="font-mono text-xs text-neutral-500 capitalize">{project.status.replace("-", " ")}</span>
          </div>
          <h1 className="mb-4 text-3xl font-bold sm:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
            {project.title}
          </h1>
          <p className="mb-8 max-w-2xl text-base text-neutral-400 sm:text-lg">{project.description}</p>

          {project.media.banner ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.media.banner}
              alt={project.title}
              className="mb-10 w-full rounded-2xl border border-white/10 object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          ) : null}

          {project.media.video && (
            <video
              src={project.media.video}
              autoPlay
              muted
              loop
              playsInline
              className="mb-10 w-full rounded-2xl border border-white/10"
            />
          )}

          <div className="mb-10 flex flex-wrap gap-3">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-neutral-200"
              >
                View on GitHub
              </a>
            )}
            {project.links.liveDemo && (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-5 py-2.5 text-sm font-semibold"
                style={{ background: "var(--theme-accent)", color: "#060807" }}
              >
                Live Demo
              </a>
            )}
          </div>
        </Reveal>

        {/* Tech stack */}
        {project.techStack.length > 0 && (
          <Reveal className="mb-10 flex flex-wrap gap-2">
            {project.techStack.map((s) => (
              <span key={s} className="rounded-md bg-white/[0.06] px-3 py-1 text-xs font-mono text-neutral-300">
                {s}
              </span>
            ))}
          </Reveal>
        )}

        {/* Gallery */}
        {project.media.gallery.length > 0 && (
          <Reveal className="mb-10 grid gap-4 sm:grid-cols-2">
            {project.media.gallery.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} className="rounded-xl border border-white/10" />
            ))}
          </Reveal>
        )}

        {/* Features */}
        {project.features.length > 0 && (
          <Reveal className="mb-10 border-t border-white/10 pt-8">
            <h2 className="mb-4 text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
              Features
            </h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((f, i) => (
                <li key={i} className="flex gap-2 text-sm text-neutral-400">
                  <span style={{ color: "var(--theme-accent)" }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {/* Architecture / Workflow / Database / API / Challenges / Solutions / Future scope */}
        <div className="space-y-8">
          <DetailBlock title="Architecture" content={project.details.architecture} />
          <DetailBlock title="Database" content={project.details.database} />
          <DetailBlock title="Workflow" content={project.details.workflow} />
          <DetailBlock title="API" content={project.details.api} />
          <DetailBlock title="Challenges" content={project.details.challenges} />
          <DetailBlock title="Solutions" content={project.details.solutions} />
          <DetailBlock title="Future Roadmap" content={project.details.futureScope} />
        </div>
      </div>
    </article>
  );
}
