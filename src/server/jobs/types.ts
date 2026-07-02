// ════════════════════════════════════════════════════════════════
// JOB TYPES — Background Job Definitions
// ════════════════════════════════════════════════════════════════

export type JobName =
  | "send_notification"
  | "sync_vpn_user"
  | "sync_vpn_nodes"
  | "cleanup_expired_subscriptions"
  | "audit_processing"
  | "health_check"
  | "email_send"
  | "telegram_send";

export interface JobPayload {
  send_notification: { notificationId: string; channels: string[] };
  sync_vpn_user: { userId: string; serverId: string };
  sync_vpn_nodes: { serverId: string };
  cleanup_expired_subscriptions: Record<string, never>;
  audit_processing: { auditId: string };
  health_check: { serverId: string };
  email_send: { to: string; subject: string; html: string };
  telegram_send: { text: string; chatId?: string };
}

export interface JobConfig {
  priority?: number;
  delay?: number;
  attempts?: number;
  backoff?: { type: "exponential" | "fixed"; delay: number };
}

export interface JobStatus {
  id: string;
  name: string;
  status: "waiting" | "active" | "completed" | "failed" | "delayed";
  data: unknown;
  progress?: number;
  createdAt: Date;
  completedAt?: Date;
  failedReason?: string;
}

export type JobHandler<T extends JobName = JobName> = (payload: JobPayload[T]) => Promise<void>;
