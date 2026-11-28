"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/providers/auth-store";

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  createdAt: string;
}

const STATUS_COLORS = {
  new: "#22c55e",
  read: "#a1a1aa",
  replied: "#3b82f6",
  archived: "#52525b",
};

export default function AdminMessagesPage() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const qc = useQueryClient();
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "messages"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1"}/contact?limit=100&sort=-createdAt`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      const body = await res.json();
      if (!body.success) throw new Error(body.error?.message);
      return body.data as ContactMessage[];
    },
    enabled: !!accessToken,
  });

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await api.patch(`/contact/${id}`, { status }, { accessToken: accessToken! });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "messages"] }),
  });

  if (isLoading) return <div className="text-sm text-zinc-500">Loading messages...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
        Messages
      </h1>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        {/* List */}
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10">
          {!data?.length && <p className="px-5 py-4 text-sm text-zinc-500">No messages yet.</p>}
          {data?.map((m) => (
            <button
              key={m._id}
              onClick={() => setSelected(m)}
              className="w-full px-5 py-4 text-left transition-colors hover:bg-white/[0.02]"
              style={{ background: selected?._id === m._id ? "rgba(255,255,255,0.04)" : "transparent" }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-semibold text-zinc-200">{m.name}</span>
                <span className="shrink-0 text-[10px] font-mono" style={{ color: STATUS_COLORS[m.status] }}>
                  {m.status}
                </span>
              </div>
              <p className="truncate text-xs text-zinc-500">{m.subject || m.message.slice(0, 50)}</p>
              <p className="mt-0.5 text-[11px] text-zinc-600">
                {new Date(m.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
            </button>
          ))}
        </div>

        {/* Detail */}
        {selected ? (
          <div className="rounded-2xl border border-white/10 p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-bold text-zinc-200">{selected.name}</h2>
                <a href={`mailto:${selected.email}`} className="text-sm text-zinc-400 hover:text-zinc-200">{selected.email}</a>
              </div>
              <div className="flex gap-2">
                {(["read", "replied", "archived"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => statusMutation.mutate({ id: selected._id, status: s })}
                    disabled={statusMutation.isPending}
                    className="rounded-lg border border-white/10 px-3 py-1 text-xs capitalize text-zinc-400 hover:text-zinc-200 disabled:opacity-40"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {selected.subject && (
              <p className="mb-3 text-sm font-semibold text-zinc-300">{selected.subject}</p>
            )}
            <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-400">{selected.message}</p>
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-2xl border border-dashed border-white/10 text-sm text-zinc-600">
            Select a message to read
          </div>
        )}
      </div>
    </div>
  );
}
