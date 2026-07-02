// ════════════════════════════════════════════════════════════════
// EVENT INTEGRATIONS — Wire Event Bus to All Systems
//
// Connects: Event Bus → Notifications, Email, Telegram, Socket, Jobs
// Called once at application startup.
// ════════════════════════════════════════════════════════════════

import { eventBus } from "./bus";
import { notificationService } from "../notifications/service";
import { socketGateway } from "../socket/gateway";
import { createChildLogger } from "../logging";

const log = createChildLogger("events:integrations");

export function setupEventIntegrations(): void {
  log.info("Setting up event integrations");

  // ── Notification triggers ────────────────────────────────
  // When VPN events happen, send notifications

  eventBus.on("vpn:user.created", async (payload) => {
    await notificationService.send({
      type: "vpn",
      title: "VPN User Created",
      message: `VPN user ${payload.username} has been created.`,
      priority: "low",
      channels: ["in-app"],
      metadata: { userId: payload.userId, serverId: payload.serverId },
    });
  });

  eventBus.on("vpn:user.suspended", async (payload) => {
    await notificationService.send({
      type: "vpn",
      title: "VPN User Suspended",
      message: `VPN user ${payload.userId} has been suspended.`,
      priority: "medium",
      channels: ["in-app", "email"],
      metadata: { userId: payload.userId, serverId: payload.serverId },
    });
  });

  eventBus.on("vpn:node.down", async (payload) => {
    await notificationService.send({
      type: "server_alert",
      title: "Server Down",
      message: `Node ${payload.nodeName} is down.`,
      priority: "critical",
      channels: ["in-app", "email", "telegram"],
      metadata: { serverId: payload.serverId, nodeName: payload.nodeName },
    });
  });

  eventBus.on("vpn:provider.disconnected", async (payload) => {
    await notificationService.send({
      type: "server_alert",
      title: "VPN Provider Disconnected",
      message: `Provider disconnected: ${payload.reason}`,
      priority: "high",
      channels: ["in-app", "email"],
      metadata: { provider: payload.provider, reason: payload.reason },
    });
  });

  eventBus.on("subscription.expired", async (payload) => {
    await notificationService.send({
      type: "subscription_expiry",
      title: "Subscription Expired",
      message: `Subscription ${payload.subscriptionId} has expired.`,
      priority: "medium",
      channels: ["in-app", "email"],
      metadata: { subscriptionId: payload.subscriptionId, userId: payload.userId },
    });
  });

  eventBus.on("user.login", async (payload) => {
    await notificationService.send({
      type: "security",
      title: "User Login",
      message: `User ${payload.userId} logged in${payload.ip ? ` from ${payload.ip}` : ""}.`,
      priority: "low",
      channels: ["in-app"],
      metadata: { userId: payload.userId, ip: payload.ip },
    });
  });

  // ── Socket broadcasting ──────────────────────────────────
  // Relay events to connected WebSocket clients

  eventBus.on("vpn:health.check", (payload) => {
    socketGateway.broadcast("vpn:status:update", payload);
  });

  eventBus.on("system.alert", (payload) => {
    socketGateway.broadcast("system:alert", payload);
  });

  eventBus.on("user.login", (payload) => {
    socketGateway.broadcast("user:online", { userId: payload.userId, username: "" });
  });

  eventBus.on("user.logout", (payload) => {
    socketGateway.broadcast("user:offline", { userId: payload.userId, username: "" });
  });

  log.info("Event integrations configured");
}
