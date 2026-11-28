import { z } from "zod";

export const createExperienceSchema = z.object({
  company: z.string().trim().min(2).max(150),
  role: z.string().trim().min(2).max(150),
  type: z.enum(["internship", "full-time", "part-time", "open-source", "leadership", "freelance"]).default("internship"),
  location: z.string().optional(),
  isRemote: z.boolean().default(false),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional().nullable(),
  isCurrent: z.boolean().default(false),
  responsibilities: z.array(z.string()).default([]),
  achievements: z.array(z.string()).default([]),
  techStack: z.array(z.string()).default([]),
  certificateUrl: z.string().url().optional().or(z.literal("")),
  companyLogo: z.string().optional(),
  order: z.number().default(0),
});

export const updateExperienceSchema = createExperienceSchema.partial();

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
