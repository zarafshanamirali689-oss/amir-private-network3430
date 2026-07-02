import { z } from "zod";
import { paginationSchema } from "./common";

const usernameSchema = z
  .string()
  .min(3, "Username must be at least 3 characters")
  .max(30, "Username must be at most 30 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores")
  .transform((val) => val.trim().toLowerCase());

export const createUserSchema = z.object({
  username: usernameSchema,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must be at most 128 characters"),
  role: z.enum(["ADMIN", "EDITOR", "VIEWER"]).default("VIEWER"),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
  username: usernameSchema.optional(),
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters")
    .optional(),
  email: z.string().email("Invalid email address").optional(),
  role: z.enum(["ADMIN", "EDITOR", "VIEWER"]).optional(),
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;

export const userQuerySchema = paginationSchema.extend({
  role: z.enum(["ADMIN", "EDITOR", "VIEWER"]).optional(),
});

export type UserQueryInput = z.infer<typeof userQuerySchema>;
