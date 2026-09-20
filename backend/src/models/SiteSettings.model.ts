import { Schema, model, Document, Model } from "mongoose";

export interface ISeoSettings {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  twitterHandle: string;
}

export interface ISiteSettings extends Document {
  singletonKey: string; // always "site_settings" — enforces a single document
  siteName: string;
  tagline: string;
  defaultTheme: string;
  maintenanceMode: boolean;
  seo: ISeoSettings;
  socialLinks: Record<string, string>;
  contactEmail: string;
  resumeUrl: string;
  githubUsername: string;
  updatedAt: Date;
  createdAt: Date;
}

const seoSettingsSchema = new Schema<ISeoSettings>(
  {
    metaTitle: { type: String, default: "Aman Tyagi — Portfolio OS" },
    metaDescription: {
      type: String,
      default: "Engineering ideas into intelligent digital products.",
    },
    ogImage: { type: String, default: "" },
    twitterHandle: { type: String, default: "" },
  },
  { _id: false }
);

const siteSettingsSchema = new Schema<ISiteSettings>(
  {
    singletonKey: { type: String, default: "site_settings", unique: true },
    siteName: { type: String, default: "Portfolio OS" },
    tagline: { type: String, default: "Engineering Ideas Into Intelligent Digital Products" },
    defaultTheme: { type: String, default: "auroraPurple" },
    maintenanceMode: { type: Boolean, default: false },
    seo: { type: seoSettingsSchema, default: () => ({}) },
    socialLinks: { type: Schema.Types.Mixed, default: {} },
    contactEmail: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    githubUsername: { type: String, default: "" },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> = model<ISiteSettings>("SiteSettings", siteSettingsSchema);
