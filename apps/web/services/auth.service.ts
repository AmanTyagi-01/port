import { api, API_BASE_URL } from "@/lib/api";
import { getCsrfToken } from "@/lib/csrf";
import { refreshAccessToken } from "@/lib/refreshAccessToken";
import { AuthUser } from "@/types/api";

export interface AuthResult {
  user: AuthUser;
  accessToken: string;
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResult> {
    return api.post<AuthResult>("/auth/login", { email, password });
  },

  async register(name: string, email: string, password: string): Promise<AuthResult> {
    return api.post<AuthResult>("/auth/register", { name, email, password });
  },

  /** Silent-refresh on app load — see lib/refreshAccessToken.ts, also used by lib/api.ts's 401-retry interceptor. */
  async refresh(): Promise<{ accessToken: string } | null> {
    const accessToken = await refreshAccessToken();
    return accessToken ? { accessToken } : null;
  },

  async logout(): Promise<void> {
    const csrfToken = getCsrfToken();
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
      headers: csrfToken ? { "X-CSRF-Token": csrfToken } : undefined,
    });
  },

  async me(accessToken: string): Promise<AuthUser> {
    return api.get<AuthUser>("/auth/me", { accessToken });
  },
};
