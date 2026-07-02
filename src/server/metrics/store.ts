// ════════════════════════════════════════════════════════════════
// METRICS STORE — In-Memory Time Series Storage
//
// Stores computed metrics for dashboard consumption.
// Precomputed on events, served from cache.
// ════════════════════════════════════════════════════════════════

import type { MetricName, MetricValue, TimeSeriesPoint, TimeWindow } from "../analytics/types";

interface StoredMetric {
  name: MetricName;
  value: number;
  timestamp: number;
  window: TimeWindow;
}

class MetricsStoreImpl {
  private metrics: Map<MetricName, StoredMetric> = new Map();
  private timeSeries: Map<string, TimeSeriesPoint[]> = new Map();

  set(name: MetricName, value: number, window: TimeWindow = "daily"): void {
    this.metrics.set(name, {
      name,
      value,
      timestamp: Date.now(),
      window,
    });

    // Add to time series
    const key = `${name}:${window}`;
    const points = this.timeSeries.get(key) || [];
    points.push({ timestamp: new Date(), value });
    // Keep last 100 points
    if (points.length > 100) points.shift();
    this.timeSeries.set(key, points);
  }

  get(name: MetricName): MetricValue | undefined {
    const stored = this.metrics.get(name);
    if (!stored) return undefined;

    return {
      name: stored.name,
      value: stored.value,
      timestamp: new Date(stored.timestamp),
      window: stored.window,
    };
  }

  getTimeSeries(name: MetricName, window: TimeWindow, limit = 30): TimeSeriesPoint[] {
    const key = `${name}:${window}`;
    const points = this.timeSeries.get(key) || [];
    return points.slice(-limit);
  }

  increment(name: MetricName, amount = 1): void {
    const current = this.metrics.get(name);
    this.set(name, (current?.value || 0) + amount);
  }

  decrement(name: MetricName, amount = 1): void {
    const current = this.metrics.get(name);
    this.set(name, Math.max(0, (current?.value || 0) - amount));
  }

  getAll(): MetricValue[] {
    return Array.from(this.metrics.values()).map((m) => ({
      name: m.name,
      value: m.value,
      timestamp: new Date(m.timestamp),
      window: m.window,
    }));
  }
}

export const metricsStore = new MetricsStoreImpl();
