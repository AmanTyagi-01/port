import { projectsService } from "@/services/projects.service";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Real, shipped full-stack and AI projects by Aman Tyagi.",
};

export default async function ProjectsPage() {
  const { items } = await projectsService.list({ limit: 50, sort: "order,-createdAt" }).catch(() => ({ items: [] }));

  return (
    <div className="px-5 pt-32 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          Projects
        </p>
        <h1 className="mb-12 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
          Things I&apos;ve actually shipped
        </h1>
        <ProjectsGrid projects={items} />
      </div>
    </div>
  );
}
