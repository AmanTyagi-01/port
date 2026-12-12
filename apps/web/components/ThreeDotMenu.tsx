"use client";

import React, { useEffect, useRef } from "react";
import {
  X,
  Home,
  User,
  GraduationCap,
  Cpu,
  Briefcase,
  Layers,
  Award,
  FileText,
  BookOpen,
  Github,
  Mail,
  Moon,
  Terminal,
  Command,
  Check,
} from "lucide-react";
import { useShortcuts } from "./GlobalShortcuts";
import { useThemeStore, THEMES, ThemeConfig } from "@/providers/theme-store";
import { ThemeId } from "@/types/api";

export interface NavSectionItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

export const NAV_SECTIONS: NavSectionItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: Layers },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "blog", label: "Blog", icon: BookOpen },
  { id: "github", label: "GitHub", icon: Github },
  { id: "contact", label: "Contact", icon: Mail },
];

interface ThreeDotMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function ThreeDotMenu({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
}: ThreeDotMenuProps) {
  const { openPalette, openTerminal } = useShortcuts();
  const themeId = useThemeStore((s) => s.themeId);
  const setThemeId = useThemeStore((s) => s.setThemeId);
  const [themePickerOpen, setThemePickerOpen] = React.useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on Escape & click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-end bg-black/60 backdrop-blur-sm transition-opacity duration-300 p-4 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
    >
      <div
        ref={menuRef}
        className="relative w-full max-w-sm sm:max-w-md rounded-2xl border bg-[#0E130F]/95 p-5 shadow-2xl backdrop-blur-2xl transition-all duration-300 max-h-[92vh] flex flex-col justify-between overflow-y-auto"
        style={{
          borderColor: "rgba(52, 192, 141, 0.2)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(52, 192, 141, 0.08)",
        }}
      >
        {/* Header Row */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
          <div className="flex items-center gap-2">
            <span
              className="flex h-6 w-6 items-center justify-center rounded font-mono text-[10px] font-bold text-black"
              style={{ background: "var(--theme-accent, #34C08D)" }}
            >
              AT
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
              Navigation
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section Navigation Items */}
        <div className="space-y-1 overflow-y-auto py-1 pr-1">
          {NAV_SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => {
                  onNavigate(section.id);
                  onClose();
                }}
                className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white/[0.07] text-white"
                    : "text-neutral-400 hover:bg-white/[0.03] hover:text-neutral-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className="h-4 w-4 transition-colors duration-200"
                    style={{
                      color: isActive ? "var(--theme-accent, #34C08D)" : "inherit",
                    }}
                  />
                  <span
                    className="tracking-wide"
                    style={{
                      color: isActive ? "var(--theme-accent, #34C08D)" : undefined,
                    }}
                  >
                    {section.label}
                  </span>
                </div>
                {isActive && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background: "var(--theme-accent, #34C08D)",
                      boxShadow: "0 0 8px var(--theme-accent, #34C08D)",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="my-3 border-t border-white/[0.08]" />

        {/* Bottom Utility Tools */}
        <div className="space-y-1 pt-1">
          {/* Theme Selector */}
          <div className="relative">
            <button
              onClick={() => setThemePickerOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-mono text-neutral-300 hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Moon className="h-4 w-4 text-[#7ED3AC]" />
                <span>Theme ({THEMES[themeId].label})</span>
              </div>
              <span className="text-[10px] text-neutral-500">▼</span>
            </button>

            {themePickerOpen && (
              <div className="mt-1 mb-2 grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#060807] p-2">
                {(Object.values(THEMES) as ThemeConfig[]).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setThemeId(t.id);
                      setThemePickerOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-[11px] font-mono transition-colors ${
                      t.id === themeId ? "bg-white/10 text-white" : "text-neutral-400 hover:text-neutral-200 hover:bg-white/5"
                    }`}
                  >
                    <span>{t.label}</span>
                    {t.id === themeId && <Check className="h-3 w-3 text-[#7ED3AC]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Terminal Trigger */}
          <button
            onClick={() => {
              onClose();
              openTerminal();
            }}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-mono text-neutral-300 hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Terminal className="h-4 w-4 text-[#7ED3AC]" />
              <span>Terminal</span>
            </div>
            <span className="text-[10px] font-mono text-neutral-500">Ctrl+`</span>
          </button>

          {/* Command Palette Trigger */}
          <button
            onClick={() => {
              onClose();
              openPalette();
            }}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-mono text-neutral-300 hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Command className="h-4 w-4 text-[#7ED3AC]" />
              <span>Command Palette</span>
            </div>
            <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-neutral-400">
              ⌘ K
            </kbd>
          </button>
        </div>

        {/* Editorial Subtext shown at bottom */}
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex justify-between text-[10px] font-mono text-neutral-500 tracking-wider">
          <span>SAME NAVIGATION.</span>
          <span>DIFFERENT PERSPECTIVE.</span>
        </div>
      </div>
    </div>
  );
}
