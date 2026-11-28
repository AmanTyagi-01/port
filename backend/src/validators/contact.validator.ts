import { z } from "zod";

export const submitContactMessageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  subject: z.string().max(200).optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
});

export const replyContactMessageSchema = z.object({
  reply: z.string().trim().min(1).max(5000),
});

export const updateContactStatusSchema = z.object({
  status: z.enum(["new", "read", "replied", "archived"]),
});

export type SubmitContactMessageInput = z.infer<typeof submitContactMessageSchema>;
