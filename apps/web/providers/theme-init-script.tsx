/**
 * Renders a tiny inline <script> that runs before paint to read the
 * persisted theme out of localStorage (written by the Zustand
 * `persist` middleware in providers/theme-store.ts) and set
 * `data-theme` on <html> immediately — avoiding a flash of the
 * default theme on reload for a returning visitor. This duplicates
 * the storage key/shape of the Zustand store on purpose; it must
 * stay a plain script (no imports) since it runs before any JS
 * bundle loads.
 */
export function ThemeInitScript() {
  const script = `
    (function () {
      try {
        var raw = localStorage.getItem("portfolio-os-theme");
        if (!raw) return;
        var parsed = JSON.parse(raw);
        var themeId = parsed && parsed.state && parsed.state.themeId;
        if (themeId) {
          document.documentElement.setAttribute("data-theme", themeId);
        }
      } catch (e) {}
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
