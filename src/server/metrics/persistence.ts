// ════════════════════════════════════════════════════════════════
// METRICS PERSISTENCE — Database-backed Metrics Storage
//
// Persists aggregated metrics to PostgreSQL for historical analysis.
// Complements in-memory store for real-time dashboards.
// ════════════════════════════════════════════════════════════════

import { db } from "../db/client";
import { createChildLogger } from "../logging";
import { eventBus } from "../events/bus";

const log = createChildLogger("metrics:persistence");

async function persistMetric(
  eventType: string,
  metricName: string,
  value: number,
  metadata?: Record<string, unknown>
): Promise<void> {
  try {
    await db.analyticsMetric.create({
      data: {
        eventType,
        metricName,
        value,
        metadata: metadata as never,
      },
    });
  } catch (err) {
    log.debug({ err, metricName }, "Failed to persist metric");
  }
}

export function initMetricsPersistence(): void {
  log.info("Initializing metrics persistence");

  // Persist VPN events as metrics
  eventBus.on("vpn:user.created", async (payload) => {
    await persistMetric("vpn:user.created", "user_count", 1, { userId: payload.userId });
  });

  eventBus.on("vpn:user.deleted", async (payload) => {
    await persistMetric("vpn:user.deleted", "user_count", -1, { userId: payload.userId });
  });

  eventBus.on("vpn:traffic.updated", async (payload) => {
    const total = payload.upload + payload.download;
    await persistMetric("vpn:traffic.updated", "traffic_bytes", total, { userId: payload.userId });
  });

  eventBus.on("subscription.created", async (payload) => {
    await persistMetric("subscription.created", "subscription_count", 1, {
      subscriptionId: payload.subscriptionId,
      plan: payload.plan,
    });
  });

  eventBus.on("subscription.expired", async (payload) => {
    await persistMetric("subscription.expired", "subscription_count", -1, {
      subscriptionId: payload.subscriptionId,
    });
  });

  eventBus.on("vpn:node.down", async (payload) => {
    await persistMetric("vpn:node.down", "node_health", 0, {
      serverId: payload.serverId,
      nodeName: payload.nodeName,
    });
  });

  eventBus.on("vpn:node.up", async (payload) => {
    await persistMetric("vpn:node.up", "node_health", 1, {
      serverId: payload.serverId,
      nodeName: payload.nodeName,
    });
  });

  log.info("Metrics persistence initialized");
}
