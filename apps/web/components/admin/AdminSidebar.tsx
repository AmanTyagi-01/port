"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/providers/auth-store";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/dashboard/projects", label: "Projects" },
  { href: "/admin/dashboard/certificates", label: "Certificates" },
  { href: "/admin/dashboard/experience", label: "Experience" },
  { href: "/admin/dashboard/education", label: "Education" },
  { href: "/admin/dashboard/skills", label: "Skills" },
  { href: "/admin/dashboard/blog", label: "Blog" },
  { href: "/admin/dashboard/gallery", label: "Gallery" },
  { href: "/admin/dashboard/messages", label: "Messages" },
  { href: "/admin/dashboard/users", label: "Users" },
  { href: "/admin/dashboard/settings", label: "Settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  async function handleLogout() {
    await logout();
    router.push("/admin/login");
  }

  return (
    <aside className="hidden w-56 shrink-0 border-r border-white/10 px-4 py-6 sm:block">
      <div className="mb-6 px-2">
        <p className="text-sm font-semibold text-zinc-200">{user?.name}</p>
        <p className="text-xs text-zinc-500">{user?.role}</p>
      </div>
      <nav className="space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-sm transition-colors"
              style={{
                background: active ? "color-mix(in srgb, var(--theme-accent) 14%, transparent)" : "transparent",
                color: active ? "var(--theme-accent)" : "#a1a1aa",
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <button
        onClick={handleLogout}
        className="mt-6 w-full rounded-lg border border-white/10 px-3 py-2 text-left text-sm text-zinc-400 transition-colors hover:text-zinc-200"
      >
        Log out
      </button>
    </aside>
  );
}
