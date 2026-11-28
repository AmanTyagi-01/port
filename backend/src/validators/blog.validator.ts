import { z } from "zod";

export const createBlogSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only")
    .optional(),
  content: z.string().min(10),
  excerpt: z.string().max(300).optional(),
  tags: z.array(z.string()).default([]),
  thumbnail: z.string().optional(),
  readTimeMinutes: z.number().min(1).default(1),
  isPublished: z.boolean().default(false),
});

export const updateBlogSchema = createBlogSchema.partial();

export type CreateBlogInput = z.infer<typeof createBlogSchema>;
export type UpdateBlogInput = z.infer<typeof updateBlogSchema>;
