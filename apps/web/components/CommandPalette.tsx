"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { THEMES, useThemeStore } from "@/providers/theme-store";
import { ThemeId } from "@/types/api";

interface PaletteCommand {
  id: string;
  label: string;
  group: "Navigate" | "Theme" | "Actions" | "Results";
  action: () => void;
  keywords?: string;
  excerpt?: string;
}

interface SearchResult {
  kind: string;
  id: string;
  title: string;
  excerpt: string;
  href: string;
  tags: string[];
}

const KIND_EMOJI: Record<string, string> = {
  project: "⬡",
  blog: "✍",
  certificate: "✦",
  skill: "◈",
  experience: "◉",
};

function useBackendSearch(query: string, enabled: boolean) {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!enabled || query.trim().length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";
        const res = await fetch(`${base}/search?q=${encodeURIComponent(query.trim())}`);
        const body = await res.json();
        if (body.success) setResults(body.data as SearchResult[]);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 280);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, enabled]);

  return { results, loading };
}

export function CommandPalette({
  open,
  onClose,
  onLaunchTerminal,
}: {
  open: boolean;
  onClose: () => void;
  onLaunchTerminal: () => void;
}) {
  const router = useRouter();
  const setThemeId = useThemeStore((s) => s.setThemeId);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { results: searchResults, loading: searching } = useBackendSearch(query, open);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const go = useCallback(
    (href: string) => {
      router.push(href);
      onClose();
    },
    [router, onClose]
  );

  const staticCommands: PaletteCommand[] = [
    { id: "nav-home", label: "Go to Home", group: "Navigate", action: () => go("/") },
    { id: "nav-about", label: "Go to About", group: "Navigate", action: () => go("/about") },
    { id: "nav-projects", label: "Go to Projects", group: "Navigate", action: () => go("/projects") },
    { id: "nav-certificates", label: "Go to Certificates", group: "Navigate", action: () => go("/certificates") },
    { id: "nav-blog", label: "Go to Blog", group: "Navigate", action: () => go("/blog") },
    { id: "nav-gallery", label: "Go to Gallery", group: "Navigate", action: () => go("/gallery") },
    { id: "nav-resume", label: "Open Resume", group: "Navigate", action: () => go("/resume") },
    { id: "nav-contact", label: "Go to Contact", group: "Navigate", action: () => go("/contact") },
    { id: "nav-github", label: "Go to GitHub Dashboard", group: "Navigate", action: () => go("/github") },
    ...(Object.values(THEMES).map((t) => ({
      id: `theme-${t.id}`,
      label: `Switch theme to ${t.label}`,
      group: "Theme" as const,
      keywords: t.sub,
      action: () => {
        setThemeId(t.id as ThemeId);
        onClose();
      },
    }))),
    {
      id: "action-resume-download",
      label: "Download résumé (PDF)",
      group: "Actions",
      action: () => { window.open("/resume", "_blank"); onClose(); },
    },
    {
      id: "action-terminal",
      label: "Launch developer terminal",
      group: "Actions",
      keywords: "ctrl console shell bash",
      action: () => { onLaunchTerminal(); onClose(); },
    },
    {
      id: "action-github-profile",
      label: "Open GitHub profile (AmanTyagi-01)",
      group: "Actions",
      action: () => {
        window.open("https://github.com/AmanTyagi-01", "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  // Local filter for static commands
  const filteredStatic = query.length < 2
    ? staticCommands
    : staticCommands.filter((c) => {
        const haystack = `${c.label} ${c.keywords ?? ""}`.toLowerCase();
        return haystack.includes(query.toLowerCase());
      });

  // Backend search results as commands
  const searchCommands: PaletteCommand[] = searchResults.map((r) => ({
    id: `search-${r.kind}-${r.id}`,
    label: `${KIND_EMOJI[r.kind] ?? "◆"} ${r.title}`,
    group: "Results" as const,
    excerpt: r.excerpt,
    action: () => go(r.href),
  }));

  const allCommands = [
    ...(query.length >= 2 ? searchCommands : []),
    ...filteredStatic,
  ];

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, allCommands.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      allCommands[activeIndex]?.action();
    }
  };

  if (!open) return null;

  let lastGroup: string | null = null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[15vh]"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
        style={{ background: "#0E130F", borderColor: "rgba(255,255,255,0.1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b px-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <span className="mr-2 font-mono text-sm text-[var(--theme-accent)]">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search projects, themes, actions..."
            className="w-full bg-transparent py-3.5 font-mono text-sm text-neutral-200 outline-none"
            aria-label="Search or run commands"
          />
          {searching && (
            <span className="mr-2 font-mono text-[10px] text-neutral-600">searching...</span>
          )}
          <kbd className="rounded border px-1.5 py-0.5 text-[10px] text-neutral-500" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
            esc
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto py-2" role="listbox">
          {allCommands.length === 0 && !searching && (
            <div className="px-4 py-3 text-sm text-neutral-500">No matches.</div>
          )}
          {allCommands.map((cmd, i) => {
            const showGroupLabel = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <div key={cmd.id}>
                {showGroupLabel && (
                  <div className="px-4 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
                    {cmd.group}
                  </div>
                )}
                <button
                  onClick={cmd.action}
                  onMouseEnter={() => setActiveIndex(i)}
                  className="flex w-full flex-col gap-0.5 px-4 py-2.5 text-left font-mono text-sm text-neutral-300 transition-colors"
                  style={{ background: i === activeIndex ? "rgba(255,255,255,0.06)" : "transparent" }}
                  role="option"
                  aria-selected={i === activeIndex}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[var(--theme-accent)]">#</span>
                    {cmd.label}
                  </span>
                  {cmd.excerpt && (
                    <span className="ml-4 truncate text-[11px] text-neutral-600">{cmd.excerpt}</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
