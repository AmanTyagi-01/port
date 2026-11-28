"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/providers/auth-store";

/**
 * Client-side route guard for /admin/* pages. Auth state is
 * established asynchronously on app load (AppShell calls
 * initialize(), which exchanges the refresh cookie for a fresh
 * access token) — this guard waits for that to finish
 * (`isInitialized`) before deciding whether to redirect, so a
 * logged-in admin doing a hard refresh on /admin/dashboard isn't
 * incorrectly bounced to /admin/login during the brief window
 * before initialize() resolves.
 *
 * This is a client-side gate only — it improves UX (no flash of
 * protected content, friendly redirect) but is NOT the security
 * boundary. The backend independently enforces RBAC on every
 * admin-only endpoint regardless of what the frontend does, so even
 * if someone bypassed this guard entirely, no protected data or
 * mutation would be reachable without a valid admin access token.
 */
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  useEffect(() => {
    if (!isInitialized) return;
    if (!user || (user.role !== "admin" && user.role !== "editor")) {
      router.replace("/admin/login");
    }
  }, [isInitialized, user, router]);

  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-mono text-sm text-zinc-500">Checking session...</p>
      </div>
    );
  }

  if (!user || (user.role !== "admin" && user.role !== "editor")) {
    return null; // redirect is in-flight
  }

  return <>{children}</>;
}
