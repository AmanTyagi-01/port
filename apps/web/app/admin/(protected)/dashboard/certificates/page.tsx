"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/providers/auth-store";

export default function AdminModulePage() {
  const accessToken = useAuthStore((s) => s.accessToken);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "certificates"],
    queryFn: async () => {
      const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";
      const r = await fetch(`${base}/certificates?limit=100&sort=-createdAt`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const body = await r.json();
      if (!body.success) throw new Error(body.error?.message);
      return body.data as Record<string, unknown>[];
    },
    enabled: !!accessToken,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>Certificates</h1>
      {isLoading ? (
        <p className="text-sm text-zinc-500">Loading...</p>
      ) : (
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10">
          {!data?.length && <p className="px-5 py-4 text-sm text-zinc-500">No items yet.</p>}
          {data?.map((item, i) => (
            <div key={String(item._id ?? i)} className="px-5 py-4 text-sm text-zinc-300">
              {String(item.title ?? item.name ?? item.company ?? item.institution ?? item._id ?? "—")}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
