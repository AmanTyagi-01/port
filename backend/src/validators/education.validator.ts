import { z } from "zod";

export const createEducationSchema = z.object({
  institution: z.string().trim().min(2).max(200),
  degree: z.string().trim().min(2).max(150),
  fieldOfStudy: z.string().optional(),
  location: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional().nullable(),
  isCurrent: z.boolean().default(false),
  grade: z.string().optional(),
  description: z.string().max(1000).optional(),
  logo: z.string().optional(),
  order: z.number().default(0),
});

export const updateEducationSchema = createEducationSchema.partial();

export type CreateEducationInput = z.infer<typeof createEducationSchema>;
export type UpdateEducationInput = z.infer<typeof updateEducationSchema>;
