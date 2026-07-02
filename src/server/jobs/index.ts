export { jobQueue } from "./queue";
export type { JobName, JobPayload, JobHandler, JobStatus } from "./types";

import { jobQueue } from "./queue";
import {
  sendNotificationHandler,
  syncVpnUserHandler,
  cleanupExpiredSubscriptionsHandler,
  emailSendHandler,
  telegramSendHandler,
  healthCheckHandler,
} from "./handlers";

export function registerAllJobHandlers(): void {
  jobQueue.registerHandler("send_notification", sendNotificationHandler);
  jobQueue.registerHandler("sync_vpn_user", syncVpnUserHandler);
  jobQueue.registerHandler("cleanup_expired_subscriptions", cleanupExpiredSubscriptionsHandler);
  jobQueue.registerHandler("email_send", emailSendHandler);
  jobQueue.registerHandler("telegram_send", telegramSendHandler);
  jobQueue.registerHandler("health_check", healthCheckHandler);
}
