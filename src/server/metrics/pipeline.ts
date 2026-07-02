// ════════════════════════════════════════════════════════════════
// METRICS PIPELINE — Event-Driven Aggregation
//
// Consumes events from Event Bus and updates metrics store.
// All metrics derived from events, NOT direct DB queries.
// ════════════════════════════════════════════════════════════════

import { eventBus } from "../events/bus";
import { metricsStore } from "./store";
import { cacheManager } from "../cache/manager";
import { createChildLogger } from "../logging";

const log = createChildLogger("metrics:pipeline");

export function initMetricsPipeline(): void {
  log.info("Initializing metrics pipeline");

  // ── VPN User Events ─────────────────────────────────────
  eventBus.on("vpn:user.created", () => {
    metricsStore.increment("active_users");
    metricsStore.increment("new_users");
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: vpn:user.created");
  });

  eventBus.on("vpn:user.deleted", () => {
    metricsStore.decrement("active_users");
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: vpn:user.deleted");
  });

  eventBus.on("vpn:user.suspended", () => {
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: vpn:user.suspended");
  });

  // ── Traffic Events ──────────────────────────────────────
  eventBus.on("vpn:traffic.updated", (payload) => {
    metricsStore.increment("vpn_usage", payload.upload + payload.download);
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: vpn:traffic.updated");
  });

  // ── Node Events ─────────────────────────────────────────
  eventBus.on("vpn:node.down", () => {
    metricsStore.increment("error_rate");
    cacheManager.invalidate("dashboard:");
    cacheManager.invalidate("health:");
    log.debug("Metrics updated: vpn:node.down");
  });

  eventBus.on("vpn:node.up", () => {
    metricsStore.decrement("error_rate");
    cacheManager.invalidate("dashboard:");
    cacheManager.invalidate("health:");
    log.debug("Metrics updated: vpn:node.up");
  });

  eventBus.on("vpn:health.check", (payload) => {
    if (payload.status === "healthy") {
      metricsStore.set("node_health_ratio", 100);
    } else {
      metricsStore.decrement("node_health_ratio", 10);
    }
    cacheManager.invalidate("health:");
    log.debug("Metrics updated: vpn:health.check");
  });

  // ── Subscription Events ─────────────────────────────────
  eventBus.on("subscription.created", () => {
    metricsStore.increment("subscription_growth");
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: subscription.created");
  });

  eventBus.on("subscription.expired", () => {
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: subscription.expired");
  });

  eventBus.on("subscription.cancelled", () => {
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: subscription.cancelled");
  });

  // ── System Events ───────────────────────────────────────
  eventBus.on("audit.log.created", () => {
    metricsStore.increment("system_activity");
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: audit.log.created");
  });

  eventBus.on("system.alert", () => {
    metricsStore.increment("error_rate");
    cacheManager.invalidate("dashboard:");
    cacheManager.invalidate("health:");
    log.debug("Metrics updated: system.alert");
  });

  // ── User Events ─────────────────────────────────────────
  eventBus.on("user.login", () => {
    metricsStore.increment("online_users");
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: user.login");
  });

  eventBus.on("user.logout", () => {
    metricsStore.decrement("online_users");
    cacheManager.invalidate("dashboard:");
    log.debug("Metrics updated: user.logout");
  });

  // Initialize default values
  metricsStore.set("active_users", 0);
  metricsStore.set("new_users", 0);
  metricsStore.set("subscription_growth", 0);
  metricsStore.set("node_health_ratio", 100);
  metricsStore.set("vpn_usage", 0);
  metricsStore.set("error_rate", 0);
  metricsStore.set("system_activity", 0);
  metricsStore.set("online_users", 0);
  metricsStore.set("total_traffic", 0);

  log.info("Metrics pipeline initialized");
}
