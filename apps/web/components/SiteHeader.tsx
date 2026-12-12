"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MoreVertical } from "lucide-react";
import { ThreeDotMenu, NAV_SECTIONS } from "./ThreeDotMenu";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const pathname = usePathname();
  const router = useRouter();

  // Scroll detection for header background blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver for tracking active section on the single-page view
  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-section");
            if (id) setActiveSection(id);
          }
        });
      },
      {
        rootMargin: "-20% 0% -60% 0%",
        threshold: 0,
      }
    );

    const sectionElements = document.querySelectorAll("section[data-section]");
    sectionElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  const handleNavigate = (sectionId: string) => {
    if (pathname === "/") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setActiveSection(sectionId);
        window.history.replaceState(null, "", `#${sectionId}`);
      }
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(5, 6, 6, 0.75)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255, 255, 255, 0.06)"
            : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* LEFT: AT Aman Tyagi */}
          <Link
            href="/#home"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                handleNavigate("home");
              }
            }}
            className="group flex items-center gap-2.5 transition-transform hover:opacity-90"
            aria-label="Aman Tyagi — Home"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded font-mono text-xs font-bold text-black shadow-sm transition-all duration-300 group-hover:scale-105"
              style={{
                background: "var(--theme-accent, #C6A779)",
                boxShadow: "0 0 12px var(--theme-glow, rgba(198, 167, 121, 0.35))",
              }}
            >
              AT
            </span>
            <span
              className="text-base font-bold tracking-tight text-white transition-colors"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Aman Tyagi
            </span>
          </Link>

          {/* RIGHT: Three-dot (⋮) menu button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-stone-300 backdrop-blur-md transition-all duration-200 hover:border-[#C6A779]/40 hover:bg-white/[0.08] hover:text-white"
              style={{
                borderColor: menuOpen ? "var(--theme-accent, #C6A779)" : undefined,
              }}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <MoreVertical className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Floating Three-Dot Menu Overlay */}
      <ThreeDotMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
    </>
  );
}
