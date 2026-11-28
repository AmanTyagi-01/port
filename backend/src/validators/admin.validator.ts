import { z } from "zod";

export const updateUserRoleSchema = z.object({
  role: z.enum(["admin", "editor", "visitor"]),
});

export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
