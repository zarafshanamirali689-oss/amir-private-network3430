export interface AuditLogParams {
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  request?: Request;
}

export type AuditAction =
  | "user.login"
  | "user.logout"
  | "user.create"
  | "user.update"
  | "user.delete"
  | "subscription.create"
  | "subscription.update"
  | "subscription.delete"
  | "settings.update"
  | "vpn.server.create"
  | "vpn.server.update"
  | "vpn.server.delete"
  | "vpn.user.sync"
  | "notification.create"
  | "backup.create"
  | "backup.restore";
