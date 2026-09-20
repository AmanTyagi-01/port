import { z } from "zod";

const seoSchema = z.object({
  metaTitle: z.string().max(200).optional(),
  metaDescription: z.string().max(300).optional(),
  ogImage: z.string().optional(),
  twitterHandle: z.string().optional(),
});

export const updateSettingsSchema = z.object({
  siteName: z.string().max(100).optional(),
  tagline: z.string().max(200).optional(),
  defaultTheme: z.string().optional(),
  maintenanceMode: z.boolean().optional(),
  seo: seoSchema.optional(),
  socialLinks: z.record(z.string()).optional(),
  contactEmail: z.string().email().optional().or(z.literal("")),
  resumeUrl: z.string().optional(),
  githubUsername: z.string().optional(),
});

export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;
