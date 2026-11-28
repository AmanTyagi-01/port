import { z } from "zod";

const mediaSchema = z.object({
  thumbnail: z.string().min(1, "Thumbnail is required"),
  banner: z.string().optional(),
  gallery: z.array(z.string()).default([]),
  video: z.string().optional(),
});

const linksSchema = z.object({
  github: z.string().url().optional().or(z.literal("")),
  liveDemo: z.string().url().optional().or(z.literal("")),
});

const detailsSchema = z.object({
  architecture: z.string().optional(),
  database: z.string().optional(),
  workflow: z.string().optional(),
  api: z.string().optional(),
  challenges: z.string().optional(),
  solutions: z.string().optional(),
  futureScope: z.string().optional(),
});

export const createProjectSchema = z.object({
  title: z.string().trim().min(2).max(150),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only")
    .optional(),
  description: z.string().trim().min(10).max(2000),
  media: mediaSchema,
  links: linksSchema.optional(),
  techStack: z.array(z.string()).default([]),
  category: z.enum(["ai", "web", "mobile", "iot", "data", "tooling", "other"]).default("other"),
  status: z.enum(["draft", "in-progress", "completed", "archived"]).default("draft"),
  details: detailsSchema.optional(),
  features: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  version: z.string().default("1.0.0"),
  completionPercent: z.number().min(0).max(100).default(0),
  isFeatured: z.boolean().default(false),
  order: z.number().default(0),
  timeline: z
    .object({
      startedAt: z.coerce.date().optional(),
      completedAt: z.coerce.date().optional(),
    })
    .optional(),
});

export const updateProjectSchema = createProjectSchema.partial();

export const listProjectsQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  sort: z.string().optional(),
  search: z.string().optional(),
  category: z.string().optional(),
  status: z.string().optional(),
  isFeatured: z.string().optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
