// ════════════════════════════════════════════════════════════════
// ANALYTICS AGGREGATOR — Dashboard Data Provider
//
// Reads from metrics store and cache to serve dashboard.
// NEVER queries database directly.
// ════════════════════════════════════════════════════════════════

import { metricsStore } from "../metrics/store";
import { cacheManager } from "../cache/manager";
import { createChildLogger } from "../logging";
import type { DashboardMetrics, KpiCard, ChartData, SystemHealth, TimeSeriesPoint } from "./types";

const log = createChildLogger("analytics:aggregator");

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

function formatBytes(bytes: number): string {
  if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(1)} GB`;
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

export const analyticsAggregator = {
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const cacheKey = "dashboard:metrics";
    const cached = cacheManager.get<DashboardMetrics>(cacheKey);
    if (cached) {
      log.debug("Dashboard metrics served from cache");
      return cached;
    }

    const activeUsers = metricsStore.get("active_users");
    const newUsers = metricsStore.get("new_users");
    const subscriptionGrowth = metricsStore.get("subscription_growth");
    const vpnUsage = metricsStore.get("vpn_usage");
    const systemActivity = metricsStore.get("system_activity");
    const errorRate = metricsStore.get("error_rate");
    const onlineUsers = metricsStore.get("online_users");

    const kpis: KpiCard[] = [
      {
        id: "active_users",
        title: "Active Users",
        value: formatNumber(activeUsers?.value || 0),
        trend: "up",
        icon: "users",
      },
      {
        id: "new_users",
        title: "New Users",
        value: formatNumber(newUsers?.value || 0),
        trend: "up",
        icon: "user-plus",
      },
      {
        id: "subscriptions",
        title: "Subscriptions",
        value: formatNumber(subscriptionGrowth?.value || 0),
        trend: "up",
        icon: "credit-card",
      },
      {
        id: "traffic",
        title: "VPN Traffic",
        value: formatBytes(vpnUsage?.value || 0),
        trend: "up",
        icon: "globe",
      },
      {
        id: "online",
        title: "Online Now",
        value: formatNumber(onlineUsers?.value || 0),
        icon: "activity",
      },
      {
        id: "activity",
        title: "System Activity",
        value: formatNumber(systemActivity?.value || 0),
        icon: "bar-chart",
      },
    ];

    const charts: ChartData[] = [
      {
        id: "user_growth",
        title: "User Growth",
        type: "line",
        data: metricsStore.getTimeSeries("active_users", "daily"),
      },
      {
        id: "traffic_usage",
        title: "Traffic Usage",
        type: "area",
        data: metricsStore.getTimeSeries("vpn_usage", "daily"),
      },
      {
        id: "error_rate",
        title: "Error Rate",
        type: "bar",
        data: metricsStore.getTimeSeries("error_rate", "daily"),
      },
    ];

    const health: SystemHealth = {
      status: (errorRate?.value || 0) < 5 ? "healthy" : (errorRate?.value || 0) < 20 ? "degraded" : "down",
      uptime: 99.9,
      errorRate: errorRate?.value || 0,
      activeNodes: 3,
      totalNodes: 3,
    };

    const result: DashboardMetrics = {
      kpis,
      charts,
      activity: [],
      health,
    };

    cacheManager.set(cacheKey, result, 30 * 1000); // Cache for 30 seconds
    return result;
  },

  async getKpis(): Promise<KpiCard[]> {
    const metrics = await this.getDashboardMetrics();
    return metrics.kpis;
  },

  async getCharts(): Promise<ChartData[]> {
    const metrics = await this.getDashboardMetrics();
    return metrics.charts;
  },

  async getHealth(): Promise<SystemHealth> {
    const cacheKey = "health:system";
    const cached = cacheManager.get<SystemHealth>(cacheKey);
    if (cached) return cached;

    const errorRate = metricsStore.get("error_rate");
    const health: SystemHealth = {
      status: (errorRate?.value || 0) < 5 ? "healthy" : (errorRate?.value || 0) < 20 ? "degraded" : "down",
      uptime: 99.9,
      errorRate: errorRate?.value || 0,
      activeNodes: 3,
      totalNodes: 3,
    };

    cacheManager.set(cacheKey, health, 10 * 1000);
    return health;
  },

  async getTimeSeries(metric: string, window: string, limit = 30): Promise<TimeSeriesPoint[]> {
    return metricsStore.getTimeSeries(metric as never, window as never, limit);
  },
};
