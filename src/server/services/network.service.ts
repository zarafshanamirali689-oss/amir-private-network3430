import { db } from "@/server/db/client";

export const networkService = {
  async getStatus() {
    const [totalUsers, activeSubscriptions] = await Promise.all([
      db.user.count(),
      db.subscription.count({ where: { status: "ACTIVE" } }),
    ]);

    return {
      totalUsers,
      activeSubscriptions,
      status: "operational" as const,
      timestamp: new Date().toISOString(),
    };
  },
};
