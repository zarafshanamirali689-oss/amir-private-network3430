"use client";

import { useState, useEffect, useCallback } from "react";

interface KpiCard {
  id: string;
  title: string;
  value: string | number;
  change?: number;
  trend?: "up" | "down" | "neutral";
  icon?: string;
}

interface ChartData {
  id: string;
  title: string;
  type: string;
  data: { timestamp: Date; value: number }[];
}

interface SystemHealth {
  status: "healthy" | "degraded" | "down";
  uptime: number;
  errorRate: number;
  activeNodes: number;
  totalNodes: number;
}

interface DashboardMetrics {
  kpis: KpiCard[];
  charts: ChartData[];
  health: SystemHealth;
}

export function useAnalytics() {
  const [data, setData] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/analytics/dashboard");
      if (!response.ok) {
        if (response.status === 401) {
          setError("Authentication required");
          return;
        }
        throw new Error("Failed to fetch dashboard");
      }
      const result = await response.json();
      setData(result.data || { kpis: [], charts: [], health: { status: "down", uptime: 0, errorRate: 0, activeNodes: 0, totalNodes: 0 } });
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  return { data, loading, error, refetch: fetchDashboard };
}

export function useKpis() {
  const [kpis, setKpis] = useState<KpiCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/analytics/kpis")
      .then((r) => {
        if (!r.ok) return { data: [] };
        return r.json();
      })
      .then((result) => setKpis(result?.data || []))
      .catch(() => setKpis([]))
      .finally(() => setLoading(false));
  }, []);

  return { kpis, loading };
}

export function useSystemHealth() {
  const [health, setHealth] = useState<SystemHealth | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchHealth = useCallback(async () => {
    try {
      const response = await fetch("/api/analytics/health");
      if (!response.ok) {
        setHealth(null);
        return;
      }
      const result = await response.json();
      setHealth(result.data || null);
    } catch {
      setHealth(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealth();
  }, [fetchHealth]);

  return { health, loading, refetch: fetchHealth };
}
