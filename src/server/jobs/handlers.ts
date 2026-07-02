// ════════════════════════════════════════════════════════════════
// JOB HANDLERS — Background Job Implementations
//
// Each handler processes one job type.
// Handlers are registered with the job queue at startup.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";
import { emailService } from "../email/service";
import { telegramService } from "../telegram/service";
import type { JobHandler } from "./types";

const log = createChildLogger("jobs:handlers");

export const sendNotificationHandler: JobHandler<"send_notification"> = async (payload) => {
  log.info({ notificationId: payload.notificationId }, "Processing notification job");
  // Notification is already saved — this job handles external channels
};

export const syncVpnUserHandler: JobHandler<"sync_vpn_user"> = async (payload) => {
  log.info({ userId: payload.userId, serverId: payload.serverId }, "Syncing VPN user");
  // VPN sync is handled by VpnService
};

export const cleanupExpiredSubscriptionsHandler: JobHandler<"cleanup_expired_subscriptions"> = async () => {
  log.info("Cleaning up expired subscriptions");
  // Cleanup logic
};

export const emailSendHandler: JobHandler<"email_send"> = async (payload) => {
  log.info({ to: payload.to, subject: payload.subject }, "Sending email via job");
  try {
    await emailService.send({
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
    });
  } catch (err) {
    log.error({ err }, "Email job failed");
    throw err;
  }
};

export const telegramSendHandler: JobHandler<"telegram_send"> = async (payload) => {
  log.info("Sending Telegram message via job");
  try {
    await telegramService.sendMessage(payload.text, payload.chatId);
  } catch (err) {
    log.error({ err }, "Telegram job failed");
    throw err;
  }
};

export const healthCheckHandler: JobHandler<"health_check"> = async (payload) => {
  log.debug({ serverId: payload.serverId }, "Running health check job");
  // Health check is handled by monitoring system
};
