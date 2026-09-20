import { z } from "zod";

export const recordEventSchema = z.object({
  type: z.enum([
    "page_view",
    "project_click",
    "resume_download",
    "contact_submit",
    "social_click",
    "theme_change",
    "search",
  ]),
  path: z.string().default(""),
  visitorId: z.string().min(1, "visitorId is required"),
  sessionId: z.string().min(1, "sessionId is required"),
  country: z.string().optional(),
  device: z.string().optional(),
  browser: z.string().optional(),
  os: z.string().optional(),
  referrer: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const summaryQuerySchema = z.object({
  days: z.string().optional(),
});

export type RecordEventInput = z.infer<typeof recordEventSchema>;
