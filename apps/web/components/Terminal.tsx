"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useThemeStore, THEMES } from "@/providers/theme-store";
import { ThemeId } from "@/types/api";

interface TerminalLine {
  type: "input" | "output" | "error";
  text: string;
}

const HELP_TEXT = [
  "Available commands:",
  "  help        — list commands",
  "  about       — who is Aman Tyagi",
  "  projects    — open the projects page",
  "  skills      — open the about page (skills section)",
  "  resume      — download résumé",
  "  experience  — open experience",
  "  education   — open education",
  "  github      — open GitHub profile",
  "  contact     — open contact page",
  "  stats       — show quick stats",
  "  journey     — show career journey summary",
  "  theme <id>  — switch theme (cyberRed, auroraPurple, emeraldMatrix, oceanBlue, midnightGold, minimalWhite)",
  "  clear       — clear the terminal",
  "  exit        — close the terminal",
];

export function Terminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const themeId = useThemeStore((s) => s.themeId);
  const setThemeId = useThemeStore((s) => s.setThemeId);
  const accent = THEME_ACCENT[themeId];

  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", text: "Portfolio OS Developer Terminal — type `help` to see available commands." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  function print(text: string, type: TerminalLine["type"] = "output") {
    setLines((prev) => [...prev, { type, text }]);
  }

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setLines((prev) => [...prev, { type: "input", text: trimmed }]);
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(null);

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);

    switch (cmd) {
      case "help":
        HELP_TEXT.forEach((l) => print(l));
        break;
      case "about":
        print("Aman Tyagi — Full Stack Developer / AI Engineer. Engineering ideas into intelligent digital products.");
        break;
      case "projects":
        print("Opening /projects...");
        router.push("/projects");
        break;
      case "skills":
        print("Opening /about...");
        router.push("/about");
        break;
      case "resume":
        print("Opening résumé...");
        window.open("/resume", "_blank");
        break;
      case "experience":
        print("Opening /about#experience...");
        router.push("/about");
        break;
      case "education":
        print("Opening /about#education...");
        router.push("/about");
        break;
      case "github":
        print("Opening GitHub profile (AmanTyagi-01)...");
        window.open("https://github.com/AmanTyagi-01", "_blank", "noopener,noreferrer");
        break;
      case "contact":
        print("Opening /contact...");
        router.push("/contact");
        break;
      case "stats":
        print("Projects shipped: 5+ · Years building: 3+ · Stack: React, FastAPI, Express, MongoDB, PostgreSQL");
        break;
      case "journey":
        print("2022 — started B.Tech at Jaipur National University");
        print("2023 — began shipping full-stack AI projects independently");
        print("2024 — NEXUS AI: production-grade SaaS platform, end to end");
        print("now  — building Portfolio OS v3.0");
        break;
      case "theme": {
        const target = args[0];
        if (target && Object.keys(THEMES).includes(target)) {
          setThemeId(target as ThemeId);
          print(`Theme switched to ${THEMES[target as ThemeId].label}.`);
        } else {
          print(`Usage: theme <${Object.keys(THEMES).join(" | ")}>`, "error");
        }
        break;
      }
      case "clear":
        setLines([]);
        break;
      case "exit":
        onClose();
        break;

      // --- Hidden commands (spec section 63 / 107) ---
      case "matrix":
        setThemeId("emeraldMatrix");
        print("Wake up, Aman... the Matrix theme has you.");
        break;
      case "future":
        print("Roadmap: AI portfolio assistant → CMS & analytics → blog & public API → AI resume review → portfolio-as-SaaS.");
        break;
      case "coffee":
        print("Powered by coffee and curiosity ☕");
        break;
      case "konami":
        print("↑ ↑ ↓ ↓ ← → ← → B A — try the actual key sequence on any page, not just here.");
        break;
      case "secret":
        print("You found a secret command. There's nothing else here. Yet.");
        break;

      default:
        print(`Command not found: ${cmd}. Type \`help\` for a list of commands.`, "error");
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === null) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(null);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Developer terminal"
    >
      <div
        className="flex h-[70vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border sm:rounded-2xl"
        style={{ background: "rgba(5,5,5,0.95)", borderColor: "rgba(255,255,255,0.1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-2.5"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2AA37C]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34C08D]/70" />
            <span className="ml-2 font-mono text-xs text-neutral-500">aman@portfolio-os — zsh</span>
          </div>
          <button onClick={onClose} className="text-xs text-neutral-500 hover:text-neutral-300" aria-label="Close terminal">
            esc
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-sm" style={{ color: "#CBE3D4", fontFamily: "var(--font-terminal)" }}>
          {lines.map((line, i) => (
            <div
              key={i}
              className="whitespace-pre-wrap"
              style={{ color: line.type === "input" ? accent : line.type === "error" ? "#8FD8B8" : "#CBE3D4" }}
            >
              {line.type === "input" ? `$ ${line.text}` : line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="flex items-center gap-2 border-t px-4 py-3" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <span className="font-mono text-sm" style={{ color: accent }}>
            $
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent font-mono text-sm text-neutral-200 outline-none"
            placeholder="type a command..."
            aria-label="Terminal input"
          />
        </div>
      </div>
    </div>
  );
}

const THEME_ACCENT: Record<ThemeId, string> = {
  cyberRed: "#2AA37C",
  auroraPurple: "#9DB3A8",
  emeraldMatrix: "#34C08D",
  oceanBlue: "#8FB8A6",
  midnightGold: "#7ED3AC",
  minimalWhite: "#8FB8A6",
};
