import { z } from "zod";

export const createGallerySchema = z.object({
  title: z.string().trim().min(2).max(150),
  description: z.string().max(500).optional(),
  mediaType: z.enum(["image", "video"]).default("image"),
  url: z.string().min(1, "URL is required"),
  thumbnail: z.string().optional(),
  tags: z.array(z.string()).default([]),
  relatedProject: z.string().optional().nullable(),
  order: z.number().default(0),
});

export const updateGallerySchema = createGallerySchema.partial();

export type CreateGalleryInput = z.infer<typeof createGallerySchema>;
export type UpdateGalleryInput = z.infer<typeof updateGallerySchema>;
