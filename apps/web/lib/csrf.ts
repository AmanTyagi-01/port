/**
 * Reads the CSRF token out of the (deliberately non-httpOnly)
 * portfolio_os_csrf cookie set by the backend alongside the refresh
 * cookie — see backend/src/middleware/csrf.middleware.ts. This is
 * the one place the frontend is allowed to read a cookie value
 * directly; the refresh token itself remains httpOnly.
 */
export function getCsrfToken(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)portfolio_os_csrf=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}
