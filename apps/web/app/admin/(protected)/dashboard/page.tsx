"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/providers/auth-store";
import Link from "next/link";

interface DashboardStats {
  content: {
    totalProjects: number;
    featuredProjects: number;
    totalCertificates: number;
    totalExperience: number;
    totalBlogs: number;
    publishedBlogs: number;
  };
  messages: { newMessages: number; totalMessages: number };
  analytics: {
    totalVisitors: number;
    totalPageViews: number;
    totalResumeDownloads: number;
    topCountries: { country: string; count: number }[];
    topDevices: { device: string; count: number }[];
    topProjects: { path: string; count: number }[];
  };
}

function StatCard({ label, value, sub, href }: { label: string; value: number; sub?: string; href?: string }) {
  const inner = (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform hover:-translate-y-0.5">
      <p className="mb-1 font-mono text-[11px] uppercase tracking-wide text-zinc-500">{label}</p>
      <p className="text-3xl font-bold" style={{ fontFamily: "var(--font-numbers)", color: "var(--theme-accent)" }}>
        {value.toLocaleString()}
      </p>
      {sub && <p className="mt-1 text-xs text-zinc-600">{sub}</p>}
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export default function AdminDashboardPage() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    api
      .get<DashboardStats>("/admin/dashboard", { accessToken })
      .then(setStats)
      .catch((err) => setError(err.message ?? "Failed to load dashboard"))
      .finally(() => setLoading(false));
  }, [accessToken]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-48 rounded-lg bg-white/5" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-400">
        {error ?? "Dashboard data unavailable."}
      </div>
    );
  }

  const { content, messages, analytics } = stats;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-zinc-500">Overview of your Portfolio OS content and traffic.</p>
      </div>

      {/* Content stats */}
      <section>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">Content</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Projects" value={content.totalProjects} sub={`${content.featuredProjects} featured`} href="/admin/dashboard/projects" />
          <StatCard label="Blog Posts" value={content.totalBlogs} sub={`${content.publishedBlogs} published`} href="/admin/dashboard/blog" />
          <StatCard label="Certificates" value={content.totalCertificates} href="/admin/dashboard/certificates" />
          <StatCard label="Experience" value={content.totalExperience} href="/admin/dashboard/experience" />
          <StatCard
            label="Inbox"
            value={messages.totalMessages}
            sub={messages.newMessages > 0 ? `${messages.newMessages} unread` : "all read"}
            href="/admin/dashboard/messages"
          />
        </div>
      </section>

      {/* Analytics stats */}
      <section>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">Analytics (last 30 days)</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Unique Visitors" value={analytics.totalVisitors} />
          <StatCard label="Page Views" value={analytics.totalPageViews} />
          <StatCard label="Résumé Downloads" value={analytics.totalResumeDownloads} />
        </div>
      </section>

      {/* Top countries + devices */}
      {(analytics.topCountries.length > 0 || analytics.topDevices.length > 0) && (
        <section className="grid gap-6 sm:grid-cols-2">
          {analytics.topCountries.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">Top Countries</h2>
              <ul className="space-y-2">
                {analytics.topCountries.slice(0, 6).map((c) => (
                  <li key={c.country} className="flex items-center justify-between text-sm">
                    <span className="text-zinc-300">{c.country || "Unknown"}</span>
                    <span className="font-mono text-xs text-zinc-500">{c.count.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {analytics.topDevices.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">Devices</h2>
              <ul className="space-y-2">
                {analytics.topDevices.map((d) => (
                  <li key={d.device} className="flex items-center justify-between text-sm">
                    <span className="capitalize text-zinc-300">{d.device || "Unknown"}</span>
                    <span className="font-mono text-xs text-zinc-500">{d.count.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Quick links to module editors */}
      <section>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">Manage Content</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: "/admin/dashboard/projects", label: "Edit Projects" },
            { href: "/admin/dashboard/blog", label: "Edit Blog" },
            { href: "/admin/dashboard/certificates", label: "Edit Certificates" },
            { href: "/admin/dashboard/skills", label: "Edit Skills" },
            { href: "/admin/dashboard/messages", label: "View Messages" },
            { href: "/admin/dashboard/settings", label: "Site Settings" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
