"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/providers/auth-store";
import { ApiClientError } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Login failed. Please try again.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-5 pt-16">
      <div className="w-full max-w-sm">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--theme-accent)" }}>
          Admin
        </p>
        <h1 className="mb-8 text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Sign in to Portfolio OS
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-zinc-500">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-[var(--theme-accent)]"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-mono uppercase tracking-wide text-zinc-500">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-[var(--theme-accent)]"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.01] disabled:opacity-60"
            style={{ background: "var(--theme-accent)", color: "#050505" }}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-600">
          This is the admin login for managing site content. There is no public registration —
          the first account ever created on a fresh database automatically becomes admin.
        </p>
      </div>
    </div>
  );
}
