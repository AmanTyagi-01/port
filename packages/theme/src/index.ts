/**
 * @portfolio-os/theme — re-exports from packages/constants for the
 * theme engine, plus the blocking ThemeInitScript that prevents a
 * flash of the default theme on reload for returning visitors.
 *
 * CSS is imported separately via:
 *   import "@portfolio-os/theme/globals.css";
 *   import "@portfolio-os/theme/theme.css";
 */

export { THEMES } from "@portfolio-os/constants";
export type { ThemeConfig } from "@portfolio-os/constants";
export type { ThemeId } from "@portfolio-os/types";

/**
 * Serialized version of the Zustand persist storage key. Must match
 * the `name` option in `providers/theme-store.ts`.
 */
export const THEME_STORAGE_KEY = "portfolio-os-theme";

/** Returns the inline script string for the ThemeInitScript component. */
export function buildThemeInitScript(storageKey: string): string {
  return `(function(){try{var r=localStorage.getItem(${JSON.stringify(storageKey)});if(!r)return;var p=JSON.parse(r);var t=p&&p.state&&p.state.themeId;if(t)document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;
}
