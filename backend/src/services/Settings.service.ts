import { siteSettingsRepository } from "../repositories/SiteSettings.repository";
import { UpdateSettingsInput } from "../validators/settings.validator";

export class SettingsService {
  async get() {
    return siteSettingsRepository.get();
  }

  async update(data: UpdateSettingsInput) {
    return siteSettingsRepository.update(data);
  }
}

export const settingsService = new SettingsService();
