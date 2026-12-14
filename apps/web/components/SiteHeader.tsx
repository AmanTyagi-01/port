"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MoreVertical } from "lucide-react";
import { ThreeDotMenu } from "./ThreeDotMenu";
import { scrollToSection } from "./SmoothScroll";
import { motion } from "framer-motion";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  // Header is ALWAYS visible (no auto-hide on scroll down).
  const pathname = usePathname();
  const router = useRouter();

  // Scroll detection for header background blur
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Deterministic scrollspy: active = last section whose top has
  // passed 40% of the viewport; hero => "home" (no pill lit).
  // Single active state, recomputed on scroll/resize — no observer
  // races leaving two pills green or CONTACT lit at the hero.
  useEffect(() => {
    if (pathname !== "/") return;
    let raf = 0;
    // PERF: cache section tops — was querySelectorAll +
    // getBoundingClientRect on every scroll frame (layout thrash).
    let tops: Array<{ top: number; id: string }> = [];
    const measure = () => {
      tops = Array.from(document.querySelectorAll<HTMLElement>("section[data-section]")).map((el) => ({
        top: el.getBoundingClientRect().top + window.scrollY,
        id: el.getAttribute("data-section") || "",
      }));
    };
    const update = () => {
      raf = 0;
      const probe = window.scrollY + window.innerHeight * 0.4;
      let current = "home";
      // Every section maps to its nearest nav pill so exactly one
      // pill is solid everywhere except the hero (none green).
      const SECTION_TO_PILL: Record<string, string> = {
        home: "home",
        about: "about",
        projects: "projects",
        "live-render": "projects",
        skills: "experience",
        experience: "experience",
        education: "experience",
        certificates: "experience",
        resume: "experience",
        blog: "experience",
        github: "experience",
        contact: "contact",
      };
      for (const { top, id } of tops) {
        if (top <= probe) current = SECTION_TO_PILL[id] ?? current;
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    measure();
    update();
    // Sections settle after fonts/images load — re-measure a few times.
    const timers = [600, 1800, 4000].map((ms) => setTimeout(onResize, ms));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const handleNavigate = (sectionId: string) => {
    if (pathname === "/") {
      if (scrollToSection(sectionId)) setActiveSection(sectionId);
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-40"
        style={{
          background: scrolled ? "rgba(5,10,8,0.92)" : "rgba(5,10,8,0.55)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          transition: "background-color 0.7s ease, border-color 0.7s ease, backdrop-filter 0.7s ease",
          borderBottom: scrolled
            ? "1px solid rgba(52,192,141,0.22)"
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
              className="flex h-8 w-8 shrink-0 rotate-45 sm:h-9 sm:w-9 items-center justify-center rounded-[10px] font-mono text-xs font-bold text-black shadow-sm transition-all duration-500 group-hover:rotate-[135deg]"
              style={{
                background: "var(--theme-accent, #34C08D)",
                boxShadow: "0 0 12px var(--theme-glow, rgba(52, 192, 141, 0.35))",
              }}
            >
              AT
            </span>
            <span className="leading-none">
              <span
                className="block font-serif text-xl italic tracking-tight text-[#F2F5F1] transition-colors sm:text-2xl"
                style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
              >
                Aman Tyagi
              </span>
              <span className="mt-1 hidden text-[10px] uppercase tracking-[0.22em] text-[#A7E8CC]/85 sm:block">
                Jaipur · Open to Remote
              </span>
            </span>
          </Link>

          {/* RIGHT: single nav — About/Projects/Experience pills on
              desktop, Contact always, Menu button mobile-only.
              (The hero no longer renders its own top bar, so nothing
              overlaps this fixed header.) */}
          <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-3">
            {([["About", "about"], ["Projects", "projects"], ["Experience", "experience"]] as const).map(
              ([label, id]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigate(id)}
                  aria-current={activeSection === id ? "true" : undefined}
                  className={`hidden rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 md:inline-block ${
                    activeSection === id
                      ? "border-transparent bg-[#34C08D] font-bold text-[#04120B] shadow-[0_8px_24px_-8px_rgba(52,192,141,0.9)]"
                      : "border-white/25 bg-black/55 text-[#F2F5F1] hover:border-[#34C08D] hover:text-[#A7E8CC]"
                  }`}
                >
                  {label}
                </button>
              )
            )}
            <button
              type="button"
              onClick={() => handleNavigate("contact")}
              aria-current={activeSection === "contact" ? "true" : undefined}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 ${
                activeSection === "contact"
                  ? "border-transparent bg-[#34C08D] font-bold text-[#04120B] shadow-[0_8px_24px_-8px_rgba(52,192,141,0.9)]"
                  : "border-white/25 bg-black/55 text-[#F2F5F1] hover:border-[#34C08D] hover:text-[#A7E8CC]"
              }`}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#34C08D]/50 bg-[#0A0D0B]/70 text-[#A7E8CC] backdrop-blur-md transition-all duration-300 hover:bg-[#34C08D] hover:text-[#0A0D0B] md:hidden"
              style={{
                borderColor: menuOpen ? "var(--theme-accent, #34C08D)" : undefined,
              }}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              title="Menu"
            >
              <MoreVertical className="h-4 w-4" />
              <span className="sr-only">Menu</span>
            </button>
          </nav>
        </div>
      </motion.header>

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
