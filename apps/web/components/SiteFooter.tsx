"use client";
import React from "react";
import Link from "next/link";
import { Mail, Github, Linkedin, ArrowUp } from "lucide-react";
import { MarqueeStrip } from "@/components/Editorial";

export function SiteFooter() {
  return (
    <footer className="relative z-10 bg-[#050706] text-[#F2F5F1]">
      <MarqueeStrip items={["Aman Tyagi", "Full-Stack", "Flutter", "AI Builder", "Jaipur → Remote"]} />
      <div className="mx-auto max-w-[1300px] px-5 py-16 sm:px-10 lg:px-16">
        <p className="font-serif text-5xl italic leading-tight sm:text-7xl" style={{ fontFamily: "var(--font-serif, Georgia, serif)" }}>
          Aman <span className="text-[#34C08D]">Tyagi</span>
        </p>
        <div className="mt-12 flex flex-col gap-8 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">© 2026 · Built with intent in Jaipur</p>
          <div className="flex items-center gap-3">
            {[
              { href: "mailto:tyagiaman202@gmail.com", label: "Email", icon: Mail, ext: false },
              { href: "https://github.com/AmanTyagi-01", label: "GitHub", icon: Github, ext: true },
              { href: "https://www.linkedin.com/in/aman-tyagi-3b59b5321", label: "LinkedIn", icon: Linkedin, ext: true },
            ].map(({ href, label, icon: Icon, ext }) => (
              <a key={label} href={href} aria-label={label} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-all duration-500 hover:-translate-y-1 hover:border-[#34C08D] hover:bg-[#34C08D] hover:text-[#0A0D0B]">
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
            <Link href="/#home" aria-label="Back to top" className="ml-2 flex h-11 items-center gap-2 rounded-full border border-[#34C08D]/50 px-5 font-mono text-[11px] uppercase tracking-[0.25em] text-[#A7E8CC] transition-all duration-500 hover:bg-[#34C08D] hover:text-[#0A0D0B]">
              Top <ArrowUp className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
