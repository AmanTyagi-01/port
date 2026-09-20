import { AdminGuard } from "@/components/AdminGuard";
import { QueryProvider } from "@/providers/query-provider";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

/**
 * Everything under app/admin/(protected)/ — dashboard, content editors,
 * etc. — is gated by AdminGuard and gets a QueryClientProvider, since
 * this is where React Query is actually used (see the comment in
 * providers/query-provider.tsx for why public pages don't need it).
 * app/admin/login/page.tsx lives OUTSIDE this route group on purpose,
 * so the login page itself is never behind its own auth check.
 */
export default function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <QueryProvider>
        <div className="flex min-h-screen pt-16">
          <AdminSidebar />
          <main className="flex-1 px-6 py-8 sm:px-10">{children}</main>
        </div>
      </QueryProvider>
    </AdminGuard>
  );
}
