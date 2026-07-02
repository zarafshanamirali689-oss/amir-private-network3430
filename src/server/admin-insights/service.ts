// ════════════════════════════════════════════════════════════════
// ADMIN INSIGHTS SERVICE — Intelligence Layer
//
// Analyzes metrics and events to generate actionable insights.
// Event-driven — consumes from Event Bus.
// ════════════════════════════════════════════════════════════════

import { eventBus } from "../events/bus";
import { metricsStore } from "../metrics/store";
import { cacheManager } from "../cache/manager";
import { createChildLogger } from "../logging";
import type { AdminInsight, SystemHealthSummary, InsightSeverity, RiskItem } from "./types";

const log = createChildLogger("admin-insights:service");

let insightCounter = 0;

function generateInsightId(): string {
  return `insight_${++insightCounter}_${Date.now()}`;
}

const insights: AdminInsight[] = [];

export const adminInsightsService = {
  init(): void {
    log.info("Initializing admin insights");

    // Monitor for node down events
    eventBus.on("vpn:node.down", (payload) => {
      this.addInsight({
        type: "risk",
        severity: "critical",
        title: "Node Down",
        description: `Node ${payload.nodeName} on server ${payload.serverId} is down.`,
        recommendation: "Check server status and restart if needed.",
      });
    });

    // Monitor for high error rates
    eventBus.on("system.alert", (payload) => {
      if (payload.severity === "critical" || payload.severity === "error") {
        this.addInsight({
          type: "risk",
          severity: payload.severity === "critical" ? "critical" : "high",
          title: "System Alert",
          description: payload.message,
        });
      }
    });

    // Monitor subscription expirations
    eventBus.on("subscription.expired", (payload) => {
      this.addInsight({
        type: "anomaly",
        severity: "medium",
        title: "Subscription Expired",
        description: `Subscription ${payload.subscriptionId} for user ${payload.userId} has expired.`,
        recommendation: "Review user engagement and consider re-engagement campaign.",
      });
    });

    // Monitor provider disconnections
    eventBus.on("vpn:provider.disconnected", (payload) => {
      this.addInsight({
        type: "risk",
        severity: "high",
        title: "Provider Disconnected",
        description: `VPN provider ${payload.provider} disconnected: ${payload.reason}`,
        recommendation: "Check provider status and credentials.",
      });
    });

    log.info("Admin insights initialized");
  },

  addInsight(data: Omit<AdminInsight, "id" | "timestamp" | "acknowledged">): void {
    const insight: AdminInsight = {
      ...data,
      id: generateInsightId(),
      timestamp: new Date(),
      acknowledged: false,
    };

    insights.push(insight);
    cacheManager.invalidate("insights:");
    log.info({ insightId: insight.id, type: insight.type, severity: insight.severity }, "New insight generated");
  },

  getInsights(params: { severity?: InsightSeverity; type?: string; limit?: number } = {}): AdminInsight[] {
    const { severity, type, limit = 50 } = params;

    let filtered = [...insights];

    if (severity) {
      filtered = filtered.filter((i) => i.severity === severity);
    }
    if (type) {
      filtered = filtered.filter((i) => i.type === type);
    }

    return filtered.slice(-limit).reverse();
  },

  acknowledgeInsight(id: string): boolean {
    const insight = insights.find((i) => i.id === id);
    if (insight) {
      insight.acknowledged = true;
      cacheManager.invalidate("insights:");
      return true;
    }
    return false;
  },

  getSystemHealth(): SystemHealthSummary {
    const cacheKey = "insights:health";
    const cached = cacheManager.get<SystemHealthSummary>(cacheKey);
    if (cached) return cached;

    const errorRate = metricsStore.get("error_rate")?.value || 0;

    const risks: RiskItem[] = insights
      .filter((i) => i.type === "risk" && !i.acknowledged)
      .map((i) => ({
        id: i.id,
        category: i.type,
        severity: i.severity,
        description: i.description,
        detectedAt: i.timestamp,
      }));

    const healthScore = Math.max(0, 100 - errorRate * 5 - risks.length * 10);

    const summary: SystemHealthSummary = {
      overall: healthScore > 80 ? "healthy" : healthScore > 50 ? "degraded" : "down",
      score: healthScore,
      components: [
        { name: "VPN Provider", status: "healthy", latencyMs: 45, lastChecked: new Date() },
        { name: "Database", status: "healthy", latencyMs: 12, lastChecked: new Date() },
        { name: "API Gateway", status: "healthy", latencyMs: 8, lastChecked: new Date() },
      ],
      risks,
    };

    cacheManager.set(cacheKey, summary, 30 * 1000);
    return summary;
  },

  getUnacknowledgedCount(): number {
    return insights.filter((i) => !i.acknowledged).length;
  },
};
