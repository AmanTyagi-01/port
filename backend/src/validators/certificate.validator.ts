import { z } from "zod";

export const createCertificateSchema = z.object({
  title: z.string().trim().min(2).max(200),
  organization: z.string().trim().min(2).max(150),
  credentialId: z.string().optional(),
  issueDate: z.coerce.date(),
  expiryDate: z.coerce.date().optional().nullable(),
  skills: z.array(z.string()).default([]),
  image: z.string().min(1, "Image is required"),
  verificationUrl: z.string().url().optional().or(z.literal("")),
  category: z.string().default("general"),
  order: z.number().default(0),
});

export const updateCertificateSchema = createCertificateSchema.partial();

export type CreateCertificateInput = z.infer<typeof createCertificateSchema>;
export type UpdateCertificateInput = z.infer<typeof updateCertificateSchema>;
