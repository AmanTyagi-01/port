"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Seamless scrolling engine.
 *
 * Lenis (already a dependency) turns wheel input into a continuous,
 * eased glide so moving through the portfolio never feels like jumping
 * from one page/section to another. Native touch scrolling is left
 * untouched (syncTouch off) and everything is disabled under
 * prefers-reduced-motion.
 *
 * Anchor navigation is routed through the same engine: any same-page
 * hash link (hero nav, footer "Top", menu) glides to its section with
 * the fixed-header offset instead of the browser's jumpy native jump.
 * Programmatic callers can use `scrollToSection(id)`.
 */

type LenisLike = {
  scrollTo: (target: string | number | HTMLElement, options?: Record<string, unknown>) => void;
  destroy: () => void;
  raf: (time: number) => void;
  on: (event: string, cb: (e: { velocity: number }) => void) => void;
};

let lenisInstance: LenisLike | null = null;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -72, duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
  window.history.replaceState(null, "", `#${id}`);
  return true;
}

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1,
    }) as unknown as LenisLike;
    lenisInstance = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Same-page hash links glide through Lenis instead of jumping.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      const id = decodeURIComponent(url.hash.replace(/^#/, ""));
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      scrollToSection(id);
    };
    document.addEventListener("click", onClick);

    // Arriving with a hash (e.g. /#projects from a subpage) glides in
    // after first paint instead of snapping.
    if (window.location.hash.length > 1) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const t = window.setTimeout(() => scrollToSection(id), 350);
      return () => {
        window.clearTimeout(t);
        document.removeEventListener("click", onClick);
        cancelAnimationFrame(raf);
        lenis.destroy();
        lenisInstance = null;
      };
    }

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}
