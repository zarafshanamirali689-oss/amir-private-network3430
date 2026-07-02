// ════════════════════════════════════════════════════════════════
// NOTIFICATION SERVICE — Unified Notification Dispatcher
//
// One trigger → multiple channels (in-app, email, telegram).
// All operations async. Fail-safe with logging.
// ════════════════════════════════════════════════════════════════

import { db } from "../db/client";
import { createChildLogger } from "../logging";
import { eventBus } from "../events/bus";
import type { NotificationPayload, NotificationChannel, NotificationRecord } from "./types";
import type { Prisma } from "@prisma/client";

const log = createChildLogger("notifications:service");

// Channel handlers — lazy loaded to avoid circular deps
let emailHandler: ((payload: NotificationPayload) => Promise<void>) | null = null;
let telegramHandler: ((payload: NotificationPayload) => Promise<void>) | null = null;

function setEmailHandler(handler: (payload: NotificationPayload) => Promise<void>): void {
  emailHandler = handler;
}

function setTelegramHandler(handler: (payload: NotificationPayload) => Promise<void>): void {
  telegramHandler = handler;
}

async function saveToDatabase(payload: NotificationPayload): Promise<string> {
  const record = await db.notification.create({
    data: {
      userId: payload.userId,
      type: payload.type,
      title: payload.title,
      message: payload.message,
      severity: payload.priority,
      actionUrl: payload.actionUrl,
      metadata: payload.metadata ? JSON.stringify(payload.metadata) : null,
    },
  });
  return record.id;
}

async function deliverToChannel(
  channel: NotificationChannel,
  payload: NotificationPayload
): Promise<void> {
  try {
    switch (channel) {
      case "in-app":
        // Already saved to DB — emit event for real-time
        break;
      case "email":
        if (emailHandler) {
          await emailHandler(payload);
        } else {
          log.debug("Email handler not configured, skipping");
        }
        break;
      case "telegram":
        if (telegramHandler) {
          await telegramHandler(payload);
        } else {
          log.debug("Telegram handler not configured, skipping");
        }
        break;
    }
  } catch (err) {
    log.error({ err, channel, type: payload.type }, "Notification channel delivery failed");
  }
}

export const notificationService = {
  setEmailHandler,
  setTelegramHandler,

  async send(payload: NotificationPayload): Promise<string> {
    log.info({ type: payload.type, channels: payload.channels, priority: payload.priority }, "Sending notification");

    // 1. Save to database (in-app)
    const recordId = await saveToDatabase(payload);

    // 2. Emit event for real-time (Socket.io will pick this up)
    await eventBus.emit("audit.log.created", {
      auditId: recordId,
      action: "notification.created",
      resource: "notification",
    });

    // 3. Deliver to other channels (non-blocking)
    const otherChannels = payload.channels.filter((c) => c !== "in-app");
    if (otherChannels.length > 0) {
      // Don't await — fire and forget for external channels
      Promise.allSettled(
        otherChannels.map((channel) => deliverToChannel(channel, payload))
      ).catch((err) => {
        log.error({ err }, "Background channel delivery failed");
      });
    }

    return recordId;
  },

  async sendBatch(payloads: NotificationPayload[]): Promise<void> {
    log.info({ count: payloads.length }, "Sending batch notifications");
    for (const payload of payloads) {
      try {
        await this.send(payload);
      } catch (err) {
        log.error({ err, type: payload.type }, "Batch notification failed");
      }
    }
  },

  async getUserNotifications(
    userId: string,
    params: { page?: number; pageSize?: number; unreadOnly?: boolean } = {}
  ): Promise<{ data: NotificationRecord[]; total: number; unreadCount: number }> {
    const { page = 1, pageSize = 20, unreadOnly = false } = params;
    const skip = (page - 1) * pageSize;

    const where = {
      userId,
      ...(unreadOnly && { read: false }),
    };

    const [notifications, total, unreadCount] = await Promise.all([
      db.notification.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" },
      }),
      db.notification.count({ where }),
      db.notification.count({ where: { userId, read: false } }),
    ]);

    const mapped: NotificationRecord[] = notifications.map((n) => ({
      id: n.id,
      userId: n.userId ?? undefined,
      type: n.type as NotificationRecord["type"],
      title: n.title,
      message: n.message,
      priority: n.severity as NotificationRecord["priority"],
      read: n.read,
      actionUrl: n.actionUrl ?? undefined,
      metadata: n.metadata ? JSON.parse(n.metadata) : undefined,
      createdAt: n.createdAt,
    }));

    return { data: mapped, total, unreadCount };
  },

  async markAsRead(notificationId: string): Promise<void> {
    await db.notification.update({
      where: { id: notificationId },
      data: { read: true },
    });
  },

  async markAllAsRead(userId: string): Promise<void> {
    await db.notification.updateMany({
      where: { userId, read: false },
      data: { read: true },
    });
  },

  async getUnreadCount(userId: string): Promise<number> {
    return db.notification.count({
      where: { userId, read: false },
    });
  },

  async delete(notificationId: string): Promise<void> {
    await db.notification.delete({ where: { id: notificationId } });
  },
};
