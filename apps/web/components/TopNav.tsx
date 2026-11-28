"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { THEMES, ThemeConfig, useThemeStore } from "@/providers/theme-store";
import { ThemeId } from "@/types/api";
import { useShortcuts } from "./GlobalShortcuts";

const THEME_ACCENTS: Record<ThemeId, string> = {
  cyberRed: "#FF3B3B",
  auroraPurple: "#8B5CF6",
  emeraldMatrix: "#22C55E",
  oceanBlue: "#3B82F6",
  midnightGold: "#FACC15",
  minimalWhite: "#3B82F6",
};

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/github", label: "GitHub" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function TopNav() {
  const themeId = useThemeStore((s) => s.themeId);
  const setThemeId = useThemeStore((s) => s.setThemeId);
  const { openPalette } = useShortcuts();
  const isLight = THEMES[themeId].mode === "minimal";
  const accent = THEME_ACCENTS[themeId];
  const pathname = usePathname();

  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed left-0 right-0 top-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? (isLight ? "rgba(250,250,250,0.85)" : "rgba(5,5,5,0.75)") : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled
          ? `1px solid ${isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.06)"}`
          : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="text-sm font-bold tracking-tight sm:text-base"
          style={{ fontFamily: "var(--font-heading)", color: isLight ? "#0a0a0a" : "#fff" }}
        >
          AMAN<span style={{ color: accent }}>.</span>TYAGI
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors"
                style={{ color: active ? accent : isLight ? "#52525b" : "#a1a1aa" }}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={openPalette}
            className="hidden items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors sm:flex"
            style={{ borderColor: isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)", color: "#71717a" }}
            aria-label="Open command palette"
          >
            <span>⌘K</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setThemeMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border"
              style={{ borderColor: isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.12)", background: `${accent}22` }}
              aria-label="Switch theme"
              aria-expanded={themeMenuOpen}
            >
              <span className="h-3 w-3 rounded-full" style={{ background: accent }} />
            </button>
            {themeMenuOpen && (
              <div
                className="absolute right-0 top-12 w-56 rounded-xl border p-2 shadow-2xl"
                style={{ background: isLight ? "#fff" : "#101010", borderColor: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)" }}
                role="menu"
              >
                {(Object.values(THEMES) as ThemeConfig[]).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setThemeId(t.id);
                      setThemeMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors"
                    style={{ background: t.id === themeId ? `${THEME_ACCENTS[t.id]}1A` : "transparent" }}
                    role="menuitem"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: THEME_ACCENTS[t.id] }} />
                    <span className="flex flex-col">
                      <span className="text-xs font-medium" style={{ color: isLight ? "#18181b" : "#e4e4e7" }}>
                        {t.label}
                      </span>
                      <span className="text-[10px]" style={{ color: "#71717a" }}>
                        {t.sub}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
