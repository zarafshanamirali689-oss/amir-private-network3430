// ════════════════════════════════════════════════════════════════
// EVENT TYPES — Centralized Event Definitions
//
// All event types for the entire system.
// Add new events here — never create ad-hoc event shapes.
// ════════════════════════════════════════════════════════════════

export type EventName =
  // VPN events
  | "vpn:user.created"
  | "vpn:user.deleted"
  | "vpn:user.suspended"
  | "vpn:user.resumed"
  | "vpn:traffic.updated"
  | "vpn:node.down"
  | "vpn:node.up"
  | "vpn:provider.connected"
  | "vpn:provider.disconnected"
  | "vpn:health.check"
  | "vpn:sync.completed"
  // Subscription events
  | "subscription.created"
  | "subscription.updated"
  | "subscription.expired"
  | "subscription.cancelled"
  // User events
  | "user.login"
  | "user.logout"
  | "user.created"
  | "user.deleted"
  // System events
  | "audit.log.created"
  | "system.alert"
  | "system.maintenance";

export interface EventPayload {
  "vpn:user.created": { userId: string; username: string; serverId: string };
  "vpn:user.deleted": { userId: string; serverId: string };
  "vpn:user.suspended": { userId: string; serverId: string };
  "vpn:user.resumed": { userId: string; serverId: string };
  "vpn:traffic.updated": { userId: string; upload: number; download: number };
  "vpn:node.down": { serverId: string; nodeName: string };
  "vpn:node.up": { serverId: string; nodeName: string };
  "vpn:provider.connected": { provider: string };
  "vpn:provider.disconnected": { provider: string; reason: string };
  "vpn:health.check": { serverId: string; status: string; latencyMs: number };
  "vpn:sync.completed": { serverId: string; created: number; updated: number; deleted: number };
  "subscription.created": { subscriptionId: string; userId: string; plan: string };
  "subscription.updated": { subscriptionId: string; userId: string; status: string };
  "subscription.expired": { subscriptionId: string; userId: string };
  "subscription.cancelled": { subscriptionId: string; userId: string };
  "user.login": { userId: string; ip?: string };
  "user.logout": { userId: string };
  "user.created": { userId: string; email: string };
  "user.deleted": { userId: string };
  "audit.log.created": { auditId: string; action: string; resource: string };
  "system.alert": { severity: string; message: string; details?: Record<string, unknown> };
  "system.maintenance": { enabled: boolean; message?: string };
}

export type EventHandler<T extends EventName = EventName> = (
  payload: EventPayload[T]
) => void | Promise<void>;

export interface AppEvent<T extends EventName = EventName> {
  name: T;
  payload: EventPayload[T];
  timestamp: Date;
  source?: string;
}
