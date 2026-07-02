// ════════════════════════════════════════════════════════════════
// ANALYTICS TYPES — Analytics Engine Type Definitions
// ════════════════════════════════════════════════════════════════

export type MetricName =
  | "active_users"
  | "new_users"
  | "subscription_growth"
  | "node_health_ratio"
  | "vpn_usage"
  | "error_rate"
  | "system_activity"
  | "online_users"
  | "total_traffic";

export type TimeWindow = "hourly" | "daily" | "weekly" | "monthly";

export interface MetricValue {
  name: MetricName;
  value: number;
  previousValue?: number;
  change?: number;
  changePercent?: number;
  timestamp: Date;
  window: TimeWindow;
}

export interface TimeSeriesPoint {
  timestamp: Date;
  value: number;
}

export interface TimeSeriesData {
  metric: MetricName;
  points: TimeSeriesPoint[];
  window: TimeWindow;
}

export interface DashboardMetrics {
  kpis: KpiCard[];
  charts: ChartData[];
  activity: ActivityFeedItem[];
  health: SystemHealth;
}

export interface KpiCard {
  id: string;
  title: string;
  value: string | number;
  change?: number;
  trend?: "up" | "down" | "neutral";
  icon?: string;
}

export interface ChartData {
  id: string;
  title: string;
  type: "line" | "bar" | "area" | "donut";
  data: TimeSeriesPoint[];
}

export interface ActivityFeedItem {
  id: string;
  type: string;
  title: string;
  description?: string;
  timestamp: Date;
  severity: "info" | "warning" | "error" | "success";
}

export interface SystemHealth {
  status: "healthy" | "degraded" | "down";
  uptime: number;
  errorRate: number;
  activeNodes: number;
  totalNodes: number;
}

export interface AggregationJob {
  id: string;
  window: TimeWindow;
  status: "pending" | "running" | "completed" | "failed";
  startedAt?: Date;
  completedAt?: Date;
  metricsProcessed: number;
}
