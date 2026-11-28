"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuthStore } from "@/providers/auth-store";
import { AuthUser } from "@/types/api";

export default function AdminUsersPage() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const currentUser = useAuthStore((s) => s.user);
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: () => api.get<AuthUser[]>("/admin/users", { accessToken: accessToken! }),
    enabled: !!accessToken,
  });

  const roleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: string }) =>
      api.patch(`/admin/users/${id}/role`, { role }, { accessToken: accessToken! }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "users"] }),
  });

  if (isLoading) return <div className="text-sm text-zinc-500">Loading users...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
        Users
      </h1>
      <div className="divide-y divide-white/10 rounded-2xl border border-white/10">
        {data?.map((u) => (
          <div key={u._id} className="flex items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-zinc-200">
                {u.name}
                {u._id === currentUser?._id && (
                  <span className="ml-2 text-[10px] font-mono text-zinc-500">(you)</span>
                )}
              </p>
              <p className="text-xs text-zinc-500">{u.email}</p>
            </div>
            <select
              value={u.role}
              onChange={(e) => {
                if (u._id === currentUser?._id) return;
                roleMutation.mutate({ id: u._id, role: e.target.value });
              }}
              disabled={u._id === currentUser?._id || roleMutation.isPending}
              className="rounded-lg border border-white/10 bg-[#101010] px-3 py-1.5 text-xs text-zinc-300 disabled:opacity-40"
            >
              <option value="visitor">Visitor</option>
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
