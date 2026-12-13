"use client";

import { useEffect, useState } from "react";
import { LoadingScreen } from "./LoadingScreen";
import { GenerativeBackground } from "./GenerativeBackground";
import { CursorGlow } from "./CursorGlow";
import { CustomCursor } from "./CustomCursor";
import { SmoothScroll } from "./SmoothScroll";
import { PageTransition } from "./PageTransition";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { GlobalShortcuts } from "./GlobalShortcuts";
import { useAuthStore } from "@/providers/auth-store";
import { usePathname } from "next/navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [booted, setBooted] = useState(false);
  const initialize = useAuthStore((s) => s.initialize);
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    initialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!booted) {
    return <LoadingScreen onComplete={() => setBooted(true)} />;
  }

  return (
    <GlobalShortcuts>
      <div className="relative min-h-screen overflow-x-hidden bg-[#060807] text-white">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <GenerativeBackground />
        </div>
        <SmoothScroll />
        <CursorGlow />
        <CustomCursor />
        <SiteHeader />
        <main className="relative z-10"><PageTransition>{children}</PageTransition></main>
        {!isAdmin && <SiteFooter />}
      </div>
    </GlobalShortcuts>
  );
}
