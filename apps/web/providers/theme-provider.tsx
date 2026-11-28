"use client";

import { useEffect } from "react";
import { useThemeStore } from "./theme-store";

/**
 * Keeps <html data-theme="..."> in sync with the Zustand store on
 * every theme change. The *initial* value (avoiding a flash of the
 * default theme before localStorage is read) is handled separately
 * by a small blocking inline script in app/layout.tsx that runs
 * before paint — see the `ThemeInitScript` component there. This
 * provider only needs to take over for changes after hydration.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeId = useThemeStore((s) => s.themeId);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeId);
  }, [themeId]);

  return <div className="theme-transition">{children}</div>;
}
