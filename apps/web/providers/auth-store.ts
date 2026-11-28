import { create } from "zustand";
import { AuthUser } from "@/types/api";
import { authService } from "@/services/auth.service";
import { registerAuthHandlers } from "@/lib/api";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  /** Attempts to restore a session from the refresh-token cookie on app load. */
  initialize: () => Promise<void>;
}

/**
 * The access token deliberately lives only in memory (this store),
 * never in localStorage — it's short-lived by design, and the
 * longer-lived refresh token is an httpOnly cookie the JS layer
 * never touches directly. Losing the in-memory token on a hard
 * refresh is expected; `initialize()` silently restores it via the
 * refresh cookie.
 */
export const useAuthStore = create<AuthState>((set) => {
  registerAuthHandlers({
    onTokenRefreshed: (accessToken) => set({ accessToken }),
    onAuthFailure: () => set({ user: null, accessToken: null }),
  });

  return {
    user: null,
    accessToken: null,
    isLoading: false,
    isInitialized: false,

    login: async (email, password) => {
      set({ isLoading: true });
      try {
        const result = await authService.login(email, password);
        set({ user: result.user, accessToken: result.accessToken, isLoading: false });
      } catch (err) {
        set({ isLoading: false });
        throw err;
      }
    },

    register: async (name, email, password) => {
      set({ isLoading: true });
      try {
        const result = await authService.register(name, email, password);
        set({ user: result.user, accessToken: result.accessToken, isLoading: false });
      } catch (err) {
        set({ isLoading: false });
        throw err;
      }
    },

    logout: async () => {
      await authService.logout().catch(() => undefined);
      set({ user: null, accessToken: null });
    },

    initialize: async () => {
      if (typeof window === "undefined") return;
      set({ isLoading: true });
      try {
        const refreshed = await authService.refresh();
        if (!refreshed) {
          set({ isLoading: false, isInitialized: true });
          return;
        }
        const user = await authService.me(refreshed.accessToken);
        set({ user, accessToken: refreshed.accessToken, isLoading: false, isInitialized: true });
      } catch {
        set({ isLoading: false, isInitialized: true });
      }
    },
  };
});
