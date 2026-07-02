// ════════════════════════════════════════════════════════════════
// ADMIN INSIGHTS TYPES — Intelligence Layer Types
// ════════════════════════════════════════════════════════════════

export type InsightType = "risk" | "anomaly" | "pattern" | "recommendation" | "health";

export type InsightSeverity = "low" | "medium" | "high" | "critical";

export interface AdminInsight {
  id: string;
  type: InsightType;
  severity: InsightSeverity;
  title: string;
  description: string;
  metric?: string;
  value?: number;
  threshold?: number;
  recommendation?: string;
  timestamp: Date;
  acknowledged: boolean;
}

export interface SystemHealthSummary {
  overall: "healthy" | "degraded" | "down";
  score: number;
  components: ComponentHealth[];
  risks: RiskItem[];
}

export interface ComponentHealth {
  name: string;
  status: "healthy" | "degraded" | "down";
  latencyMs?: number;
  lastChecked: Date;
}

export interface RiskItem {
  id: string;
  category: string;
  severity: InsightSeverity;
  description: string;
  detectedAt: Date;
}
