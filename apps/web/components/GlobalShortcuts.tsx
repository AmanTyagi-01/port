"use client";

import { useEffect, useRef, useState, createContext, useContext } from "react";
import { CommandPalette } from "./CommandPalette";
import { Terminal } from "./Terminal";
import { useThemeStore } from "@/providers/theme-store";

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

interface ShortcutsContextValue {
  openPalette: () => void;
  openTerminal: () => void;
}

const ShortcutsContext = createContext<ShortcutsContextValue | null>(null);

/** Lets any component (e.g. the visible ⌘K button in TopNav) trigger the same palette/terminal state this provider owns. */
export function useShortcuts(): ShortcutsContextValue {
  const ctx = useContext(ShortcutsContext);
  if (!ctx) throw new Error("useShortcuts must be used within GlobalShortcuts");
  return ctx;
}

export function GlobalShortcuts({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const setThemeId = useThemeStore((s) => s.setThemeId);
  const konamiBuffer = useRef<string[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Cmd/Ctrl+K — command palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      // Ctrl+` — developer terminal (spec section 24/107)
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setTerminalOpen((v) => !v);
        return;
      }
      if (e.key === "Escape") {
        setPaletteOpen(false);
        setTerminalOpen(false);
      }

      // Konami code — unlocks the Matrix theme (spec section 63)
      konamiBuffer.current = [...konamiBuffer.current, e.key].slice(-KONAMI_SEQUENCE.length);
      if (konamiBuffer.current.join(",") === KONAMI_SEQUENCE.join(",")) {
        setThemeId("emeraldMatrix");
        konamiBuffer.current = [];
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setThemeId]);

  return (
    <ShortcutsContext.Provider
      value={{ openPalette: () => setPaletteOpen(true), openTerminal: () => setTerminalOpen(true) }}
    >
      {children}
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onLaunchTerminal={() => setTerminalOpen(true)} />
      <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </ShortcutsContext.Provider>
  );
}
