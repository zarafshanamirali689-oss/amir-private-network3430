// ════════════════════════════════════════════════════════════════
// HEALTH MONITOR — Tracks Provider Health Over Time
//
// Records health check results, tracks consecutive failures,
// and provides health status for the dashboard.
// ════════════════════════════════════════════════════════════════

import type { ProviderHealth } from "../types";
import { createChildLogger } from "../../logging";

const log = createChildLogger("vpn:health");

export interface HealthRecord {
  serverId: string;
  provider: string;
  status: "healthy" | "degraded" | "down";
  latencyMs: number;
  lastChecked: Date;
  lastHealthy: Date | null;
  consecutiveFailures: number;
  version?: string;
}

class HealthMonitor {
  private records = new Map<string, HealthRecord>();

  record(serverId: string, provider: string, health: ProviderHealth): void {
    const existing = this.records.get(serverId);
    const consecutiveFailures = health.status === "healthy" ? 0 : (existing?.consecutiveFailures || 0) + 1;

    this.records.set(serverId, {
      serverId,
      provider,
      status: health.status,
      latencyMs: health.latencyMs,
      lastChecked: health.lastChecked,
      lastHealthy: health.status === "healthy" ? health.lastChecked : (existing?.lastHealthy || null),
      consecutiveFailures,
      version: health.version,
    });

    if (health.status !== "healthy") {
      log.warn({ serverId, status: health.status, consecutiveFailures }, "Provider health degraded");
    }
  }

  get(serverId: string): HealthRecord | undefined {
    return this.records.get(serverId);
  }

  getAll(): HealthRecord[] {
    return Array.from(this.records.values());
  }

  isHealthy(serverId: string): boolean {
    const record = this.records.get(serverId);
    return record?.status === "healthy";
  }

  getOverallStatus(): "healthy" | "degraded" | "down" {
    const records = this.getAll();
    if (records.length === 0) return "down";
    if (records.every((r) => r.status === "healthy")) return "healthy";
    if (records.some((r) => r.status === "down")) return "degraded";
    return "degraded";
  }
}

export const healthMonitor = new HealthMonitor();
