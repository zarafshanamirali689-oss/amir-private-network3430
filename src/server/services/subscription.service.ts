import { db } from "@/server/db/client";
import { NotFoundError } from "@/lib/errors/http-errors";
import type { CreateSubscriptionInput, UpdateSubscriptionInput, SubscriptionQueryInput } from "@/lib/validators/subscription";

export const subscriptionService = {
  async list(params: SubscriptionQueryInput) {
    const { page, pageSize, search, sortBy, sortOrder, userId, status } = params;
    const skip = (page - 1) * pageSize;

    const where = {
      ...(userId && { userId }),
      ...(status && { status }),
      ...(search && {
        plan: { contains: search, mode: "insensitive" as const },
      }),
    };

    const [subscriptions, total] = await Promise.all([
      db.subscription.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: "desc" },
        include: { user: { select: { id: true, name: true, email: true } } },
      }),
      db.subscription.count({ where }),
    ]);

    return {
      data: subscriptions,
      success: true as const,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  },

  async getById(id: string) {
    const subscription = await db.subscription.findUnique({
      where: { id },
      include: { user: { select: { id: true, name: true, email: true } } },
    });

    if (!subscription) throw new NotFoundError("Subscription");
    return subscription;
  },

  async create(data: CreateSubscriptionInput) {
    const user = await db.user.findUnique({ where: { id: data.userId } });
    if (!user) throw new NotFoundError("User");

    const subscription = await db.subscription.create({
      data: {
        userId: data.userId,
        plan: data.plan,
        startDate: data.startDate ?? new Date(),
        endDate: data.endDate,
      },
    });

    return subscription;
  },

  async update(id: string, data: UpdateSubscriptionInput) {
    const existing = await db.subscription.findUnique({ where: { id } });
    if (!existing) throw new NotFoundError("Subscription");

    const subscription = await db.subscription.update({
      where: { id },
      data: {
        ...(data.plan && { plan: data.plan }),
        ...(data.status && { status: data.status }),
        ...(data.endDate && { endDate: data.endDate }),
      },
    });

    return subscription;
  },

  async delete(id: string) {
    const existing = await db.subscription.findUnique({ where: { id } });
    if (!existing) throw new NotFoundError("Subscription");

    await db.subscription.delete({ where: { id } });
  },
};
