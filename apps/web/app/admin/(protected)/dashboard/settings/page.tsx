"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/providers/auth-store";
import { api } from "@/lib/api";
import { SiteSettings } from "@/types/api";

export default function AdminSettingsPage() {
  const accessToken = useAuthStore((s) => s.accessToken);
  const [settings, setSettings] = useState<Partial<SiteSettings> | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.get<SiteSettings>("/settings").then(setSettings).catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      await api.patch("/settings", settings, { accessToken: accessToken! });
      setSaved(true);
    } catch {
      setError("Save failed.");
    } finally {
      setSaving(false);
    }
  }

  const input = "w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-[var(--theme-accent)]";
  const label = "mb-1.5 block text-xs font-mono uppercase tracking-wide text-zinc-500";

  if (!settings) return <div className="text-sm text-zinc-500">Loading settings...</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
        Site Settings
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label}>Site Name</label>
            <input className={input} value={settings.siteName ?? ""} onChange={(e) => setSettings((s) => ({ ...s, siteName: e.target.value }))} />
          </div>
          <div>
            <label className={label}>Contact Email</label>
            <input type="email" className={input} value={settings.contactEmail ?? ""} onChange={(e) => setSettings((s) => ({ ...s, contactEmail: e.target.value }))} />
          </div>
        </div>
        <div>
          <label className={label}>Tagline</label>
          <input className={input} value={settings.tagline ?? ""} onChange={(e) => setSettings((s) => ({ ...s, tagline: e.target.value }))} />
        </div>
        <div>
          <label className={label}>Résumé URL (PDF — paste Cloudinary or any CDN link)</label>
          <input type="url" className={input} value={settings.resumeUrl ?? ""} onChange={(e) => setSettings((s) => ({ ...s, resumeUrl: e.target.value }))} placeholder="https://res.cloudinary.com/..." />
        </div>
        <div>
          <label className={label}>GitHub Username</label>
          <input className={input} value={settings.githubUsername ?? ""} onChange={(e) => setSettings((s) => ({ ...s, githubUsername: e.target.value }))} />
        </div>

        {/* SEO */}
        <div className="rounded-2xl border border-white/10 p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500">SEO / OpenGraph</h2>
          <div>
            <label className={label}>Meta Title</label>
            <input className={input} value={settings.seo?.metaTitle ?? ""} onChange={(e) => setSettings((s) => ({ ...s, seo: { ...s?.seo, metaTitle: e.target.value } as SiteSettings["seo"] }))} />
          </div>
          <div>
            <label className={label}>Meta Description</label>
            <textarea rows={2} className={input} value={settings.seo?.metaDescription ?? ""} onChange={(e) => setSettings((s) => ({ ...s, seo: { ...s?.seo, metaDescription: e.target.value } as SiteSettings["seo"] }))} />
          </div>
          <div>
            <label className={label}>OG Image URL</label>
            <input type="url" className={input} value={settings.seo?.ogImage ?? ""} onChange={(e) => setSettings((s) => ({ ...s, seo: { ...s?.seo, ogImage: e.target.value } as SiteSettings["seo"] }))} />
          </div>
          <div>
            <label className={label}>Twitter Handle</label>
            <input className={input} value={settings.seo?.twitterHandle ?? ""} onChange={(e) => setSettings((s) => ({ ...s, seo: { ...s?.seo, twitterHandle: e.target.value } as SiteSettings["seo"] }))} placeholder="@AmanTyagi_01" />
          </div>
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {saved && <p className="text-sm text-emerald-400">Settings saved.</p>}

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg px-6 py-2.5 text-sm font-semibold disabled:opacity-60"
          style={{ background: "var(--theme-accent)", color: "#050505" }}
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
