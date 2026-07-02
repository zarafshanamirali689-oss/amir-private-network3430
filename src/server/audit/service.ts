import { db } from "@/server/db/client";
import { createChildLogger } from "@/server/logging";
import type { AuditLogParams } from "./types";
import type { Prisma } from "@prisma/client";

const log = createChildLogger("audit");

function extractRequestInfo(request?: Request): {
  ipAddress?: string;
  userAgent?: string;
} {
  if (!request) return {};
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0] || request.headers.get("x-real-ip") || undefined;
  const userAgent = request.headers.get("user-agent") || undefined;
  return { ipAddress: ip, userAgent };
}

export const auditService = {
  async log(params: AuditLogParams): Promise<void> {
    try {
      const { ipAddress, userAgent } = extractRequestInfo(params.request);
      await db.auditLog.create({
        data: {
          userId: params.userId,
          action: params.action,
          resource: params.resource,
          resourceId: params.resourceId,
          details: params.details ? JSON.stringify(params.details) : null,
          ipAddress,
          userAgent,
        },
      });
      log.debug({ action: params.action, resource: params.resource }, "Audit log recorded");
    } catch (err) {
      log.error({ err }, "Failed to write audit log");
    }
  },

  async list(params: {
    page?: number;
    pageSize?: number;
    userId?: string;
    action?: string;
    resource?: string;
    startDate?: Date;
    endDate?: Date;
  }) {
    const { page = 1, pageSize = 20, userId, action, resource, startDate, endDate } = params;
    const skip = (page - 1) * pageSize;

    const where = {
      ...(userId && { userId }),
      ...(action && { action }),
      ...(resource && { resource }),
      ...(startDate || endDate
        ? {
            createdAt: {
              ...(startDate && { gte: startDate }),
              ...(endDate && { lte: endDate }),
            },
          }
        : {}),
    };

    const [logs, total] = await Promise.all([
      db.auditLog.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { id: true, name: true, email: true } } },
      }),
      db.auditLog.count({ where }),
    ]);

    return {
      data: logs,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  },
};
