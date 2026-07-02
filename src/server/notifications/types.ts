// ════════════════════════════════════════════════════════════════
// NOTIFICATION TYPES — Notification System Types
// ════════════════════════════════════════════════════════════════

export type NotificationChannel = "in-app" | "email" | "telegram";
export type NotificationPriority = "low" | "medium" | "high" | "critical";
export type NotificationType =
  | "subscription_expiry"
  | "server_alert"
  | "user_event"
  | "system"
  | "security"
  | "vpn";

export interface NotificationPayload {
  userId?: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  channels: NotificationChannel[];
  actionUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationRecord {
  id: string;
  userId?: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  read: boolean;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

export interface NotificationTemplate {
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
}
