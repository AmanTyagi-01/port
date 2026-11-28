import { z } from "zod";

export const createSkillSchema = z.object({
  name: z.string().trim().min(1).max(100),
  category: z.enum([
    "programming",
    "frontend",
    "backend",
    "database",
    "cloud",
    "devops",
    "ai",
    "tools",
    "soft-skills",
  ]),
  icon: z.string().optional(),
  yearsExperience: z.number().min(0).default(0),
  proficiency: z.number().min(0).max(100).default(50),
  projectsUsedIn: z.array(z.string()).default([]),
  order: z.number().default(0),
});

export const updateSkillSchema = createSkillSchema.partial();

export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
