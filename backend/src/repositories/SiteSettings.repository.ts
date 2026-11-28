import { SiteSettings, ISiteSettings } from "../models/SiteSettings.model";
import { UpdateQuery } from "mongoose";

export class SiteSettingsRepository {
  private readonly SINGLETON_KEY = "site_settings";

  async get(): Promise<ISiteSettings> {
    let settings = await SiteSettings.findOne({ singletonKey: this.SINGLETON_KEY });
    if (!settings) {
      settings = await SiteSettings.create({ singletonKey: this.SINGLETON_KEY });
    }
    return settings;
  }

  async update(data: UpdateQuery<ISiteSettings> | Partial<ISiteSettings>): Promise<ISiteSettings> {
    const settings = await SiteSettings.findOneAndUpdate(
      { singletonKey: this.SINGLETON_KEY },
      { $set: data },
      { new: true, upsert: true, runValidators: true }
    );
    return settings as ISiteSettings;
  }
}

export const siteSettingsRepository = new SiteSettingsRepository();
