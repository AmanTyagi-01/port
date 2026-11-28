import { api } from "@/lib/api";
import { SiteSettings } from "@/types/api";

export const settingsService = {
  async get(): Promise<SiteSettings> {
    return api.get<SiteSettings>("/settings", { next: { revalidate: 600 } });
  },

  async update(data: Partial<SiteSettings>, accessToken: string): Promise<SiteSettings> {
    return api.patch<SiteSettings>("/settings", data, { accessToken });
  },
};
