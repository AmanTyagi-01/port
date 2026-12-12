"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MoreVertical } from "lucide-react";
import { ThreeDotMenu } from "./ThreeDotMenu";
import { scrollToSection } from "./SmoothScroll";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  // Header glides away while scrolling down, floats back on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (reduced || menuOpen) { setHidden(false); return; }
    setHidden((was) => (y > 420 && y > prev + 4 ? true : y < prev - 4 || y <= 420 ? false : was));
  });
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
      if (scrollToSection(sectionId)) setActiveSection(sectionId);
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%", opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-40 will-change-transform"
        style={{
          background: scrolled ? "rgba(247,245,240,0.82)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          transition: "background-color 0.7s ease, border-color 0.7s ease, backdrop-filter 0.7s ease",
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
              className="flex h-8 w-8 shrink-0 rotate-45 sm:h-9 sm:w-9 items-center justify-center rounded-[10px] font-mono text-xs font-bold text-black shadow-sm transition-all duration-500 group-hover:rotate-[135deg]"
              style={{
                background: "var(--theme-accent, #C6A779)",
                boxShadow: "0 0 12px var(--theme-glow, rgba(198, 167, 121, 0.35))",
              }}
            >
              AT
            </span>
            <span className="leading-none">
              <span
                className="block font-serif text-xl italic tracking-tight text-[#F7F5F0] mix-blend-difference transition-colors sm:text-2xl"
                style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}
              >
                Aman Tyagi
              </span>
              <span className="mt-1 hidden text-[10px] uppercase tracking-[0.22em] text-[#A6A39D] mix-blend-difference sm:block">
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
                      ? "border-[#C6A779] bg-[#C6A779]/25 text-[#E6D3AE]"
                      : "border-white/15 bg-[#171717]/60 text-[#EFECE5] hover:border-[#C6A779]/70 hover:text-[#E6D3AE]"
                  }`}
                >
                  {label}
                </button>
              )
            )}
            <button
              type="button"
              onClick={() => handleNavigate("contact")}
              className="rounded-full bg-[#C6A779] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171310] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D8BE96]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A779]/50 bg-[#171717]/70 text-[#E6D3AE] backdrop-blur-md transition-all duration-300 hover:bg-[#C6A779] hover:text-[#171717] md:hidden"
              style={{
                borderColor: menuOpen ? "var(--theme-accent, #C6A779)" : undefined,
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
