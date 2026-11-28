"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAuthStore } from "@/providers/auth-store";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { Project } from "@/types/api";

export default function EditProjectPage() {
  const { id } = useParams<{ id: string }>();
  const accessToken = useAuthStore((s) => s.accessToken);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound404, setNotFound404] = useState(false);

  useEffect(() => {
    if (!accessToken) return;
    const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";
    fetch(`${base}/projects/${id}`, { headers: { Authorization: `Bearer ${accessToken}` } })
      .then((r) => r.json())
      .then((body) => {
        if (!body.success) {
          setNotFound404(true);
        } else {
          setProject(body.data as Project);
        }
      })
      .catch(() => setNotFound404(true))
      .finally(() => setLoading(false));
  }, [id, accessToken]);

  if (loading) return <div className="text-sm text-zinc-500">Loading project...</div>;
  if (notFound404 || !project) return <div className="text-sm text-red-400">Project not found.</div>;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Edit Project
        </h1>
        <p className="mt-1 text-sm text-zinc-500">{project.slug}</p>
      </div>
      <ProjectForm existing={project} />
    </div>
  );
}
