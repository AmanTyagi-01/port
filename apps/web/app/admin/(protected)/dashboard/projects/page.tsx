"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuthStore } from "@/providers/auth-store";
import { Project } from "@/types/api";

export default function AdminProjectsPage() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const qc = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "projects"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/projects?limit=100&sort=order,-createdAt`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      const body = await res.json();
      if (!body.success) throw new Error(body.error?.message);
      return body.data as Project[];
    },
    enabled: !!accessToken,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/projects/${id}`, { accessToken: accessToken! });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "projects"] }),
  });

  if (isLoading) return <div className="text-sm text-zinc-500">Loading projects...</div>;
  if (error) return <div className="text-sm text-red-400">{(error as Error).message}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Projects
        </h1>
        <Link
          href="/admin/dashboard/projects/new"
          className="rounded-lg px-4 py-2 text-sm font-semibold"
          style={{ background: "var(--theme-accent)", color: "#050505" }}
        >
          + New Project
        </Link>
      </div>

      {!data?.length && <p className="text-sm text-zinc-500">No projects yet.</p>}

      <div className="divide-y divide-white/10 rounded-2xl border border-white/10">
        {data?.map((p) => (
          <div key={p._id} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-semibold text-zinc-200">{p.title}</span>
                {p.isFeatured && (
                  <span className="rounded px-1.5 py-0.5 text-[10px] font-mono" style={{ background: "var(--theme-accent)", color: "#050505" }}>
                    FLAGSHIP
                  </span>
                )}
                <span
                  className="rounded px-1.5 py-0.5 text-[10px] font-mono capitalize"
                  style={{ background: "rgba(255,255,255,0.06)", color: p.status === "completed" ? "#22c55e" : "#a1a1aa" }}
                >
                  {p.status}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-zinc-500">{p.slug}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link
                href={`/admin/dashboard/projects/${p._id}`}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-[var(--theme-accent)]"
              >
                Edit
              </Link>
              <Link
                href={`/projects/${p.slug}`}
                target="_blank"
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-500 hover:text-zinc-300"
              >
                View
              </Link>
              <button
                onClick={() => {
                  if (confirm(`Delete "${p.title}"? This cannot be undone.`)) {
                    deleteMutation.mutate(p._id);
                  }
                }}
                disabled={deleteMutation.isPending}
                className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs text-red-400 transition-colors hover:border-red-500/50 disabled:opacity-40"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
