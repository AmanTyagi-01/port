import { ApiResponse } from "@/types/api";
import { refreshAccessToken } from "./refreshAccessToken";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5000/api/v1";

export class ApiClientError extends Error {
  constructor(public code: string, message: string, public status: number, public details?: unknown) {
    super(message);
  }
}

interface RequestOptions extends RequestInit {
  accessToken?: string;
  next?: { revalidate?: number | false; tags?: string[] };
  _isRetry?: boolean;
}

// --- 401 -> refresh -> retry -----------------------------------------
// registerAuthHandlers() is called once by auth-store.ts so a
// successful silent refresh here updates the same in-memory access
// token the rest of the app reads from, and a failed refresh logs the
// person out cleanly. refreshPromise dedupes concurrent 401s so
// several requests failing around the same moment share one
// /auth/refresh call instead of each firing their own.
let onTokenRefreshed: ((accessToken: string) => void) | null = null;
let onAuthFailure: (() => void) | null = null;
let refreshPromise: Promise<string | null> | null = null;

export function registerAuthHandlers(handlers: { onTokenRefreshed: (accessToken: string) => void; onAuthFailure: () => void }) {
  onTokenRefreshed = handlers.onTokenRefreshed;
  onAuthFailure = handlers.onAuthFailure;
}

function refreshOnce(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

/**
 * Thin wrapper around fetch that talks to the Portfolio OS backend.
 * Unwraps the `{ success, data }` envelope and throws ApiClientError
 * on failure so callers can use plain try/catch instead of checking
 * `success` everywhere.
 */
async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { accessToken, headers, next, _isRetry, ...rest } = options;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
    credentials: "include",
    next,
  });

  const body = (await res.json()) as ApiResponse<T>;

  if (!body.success) {
    const isExpiredTokenCase = res.status === 401 && !!accessToken && !_isRetry;

    if (isExpiredTokenCase) {
      const newToken = await refreshOnce();
      if (newToken) {
        onTokenRefreshed?.(newToken);
        return request<T>(path, { ...options, accessToken: newToken, _isRetry: true });
      }
      onAuthFailure?.();
    }

    throw new ApiClientError(body.error.code, body.error.message, res.status, body.error.details);
  }

  return body.data;
}

export const api = {
  get: <T>(path: string, options?: RequestOptions) => request<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, data?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "POST", body: data ? JSON.stringify(data) : undefined }),
  patch: <T>(path: string, data?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "PATCH", body: data ? JSON.stringify(data) : undefined }),
  delete: <T>(path: string, options?: RequestOptions) => request<T>(path, { ...options, method: "DELETE" }),
};

export { API_BASE_URL };
