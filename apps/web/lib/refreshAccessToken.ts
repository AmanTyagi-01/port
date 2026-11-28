import { getCsrfToken } from "./csrf";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";

/**
 * Raw fetch against /auth/refresh — has no dependency on lib/api.ts
 * (or vice versa) so this one function can be shared by both
 * auth.service.ts (silent refresh on app load) and lib/api.ts's
 * 401-retry interceptor without an import cycle. Resolves to `null`
 * on any failure rather than throwing.
 */
export async function refreshAccessToken(): Promise<string | null> {
  const csrfToken = getCsrfToken();
  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: csrfToken ? { "X-CSRF-Token": csrfToken } : undefined,
    });
    const body = await res.json();
    if (!body.success) return null;
    return (body.data as { accessToken: string }).accessToken;
  } catch {
    return null;
  }
}
