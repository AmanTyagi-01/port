"use client";

import React from "react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#141210] py-8 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500">
        {/* Left: AT Aman Tyagi */}
        <div className="flex items-center gap-2">
          <span
            className="flex h-5 w-5 items-center justify-center rounded font-mono text-[9px] font-bold text-black"
            style={{ background: "var(--theme-accent, #C6A779)" }}
          >
            AT
          </span>
          <span className="font-bold text-white tracking-tight">Aman Tyagi</span>
        </div>

        {/* Center: TURNING IDEAS INTO REALITY */}
        <div className="tracking-[0.25em] text-[10px] uppercase text-stone-400 font-semibold text-center">
          TURNING IDEAS INTO REALITY
        </div>

        {/* Right: Copyright */}
        <div className="text-right">
          <span>© 2026 Aman Tyagi. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
