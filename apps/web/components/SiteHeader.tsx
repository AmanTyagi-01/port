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
          background: scrolled ? "rgba(247,245,240,0.82)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(23,23,23,0.08)"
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
              className="flex h-9 w-9 rotate-45 items-center justify-center rounded-[10px] font-mono text-xs font-bold text-black shadow-sm transition-all duration-500 group-hover:rotate-[135deg]"
              style={{
                background: "var(--theme-accent, #C6A779)",
                boxShadow: "0 0 12px var(--theme-glow, rgba(198, 167, 121, 0.35))",
              }}
            >
              AT
            </span>
            <span
              className="font-serif text-2xl italic tracking-tight text-[#F7F5F0] mix-blend-difference transition-colors"
              style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
            >
              Aman Tyagi
            </span>
          </Link>

          {/* RIGHT: Three-dot (⋮) menu button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="relative flex h-11 items-center gap-2 rounded-full border border-[#C6A779]/50 bg-[#171717]/70 px-5 font-mono text-[11px] uppercase tracking-[0.25em] text-[#E6D3AE] backdrop-blur-md transition-all duration-500 hover:bg-[#C6A779] hover:text-[#171717]"
              style={{
                borderColor: menuOpen ? "var(--theme-accent, #C6A779)" : undefined,
              }}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              Menu<MoreVertical className="h-4 w-4" />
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
