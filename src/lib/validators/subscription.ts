import { z } from "zod";
import { idSchema, paginationSchema } from "./common";

export const createSubscriptionSchema = z.object({
  userId: idSchema,
  plan: z.string().min(1, "Plan is required").max(100, "Plan must be at most 100 characters"),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
});

export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;

export const updateSubscriptionSchema = z.object({
  plan: z.string().min(1).max(100).optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "CANCELLED", "EXPIRED"]).optional(),
  endDate: z.coerce.date().optional(),
});

export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;

export const subscriptionQuerySchema = paginationSchema.extend({
  userId: idSchema.optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "CANCELLED", "EXPIRED"]).optional(),
});

export type SubscriptionQueryInput = z.infer<typeof subscriptionQuerySchema>;
