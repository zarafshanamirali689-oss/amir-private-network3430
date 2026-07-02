"use client";

import { useState, useEffect, useCallback } from "react";

interface VpnStats {
  nodes: number;
  onlineUsers: number;
  totalUsers: number;
  totalTraffic: number;
}

export function useVpnStats() {
  const [stats, setStats] = useState<VpnStats>({ nodes: 0, onlineUsers: 0, totalUsers: 0, totalTraffic: 0 });
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch("/api/vpn/stats");
      if (!response.ok) {
        if (response.status === 401) {
          setStats({ nodes: 0, onlineUsers: 0, totalUsers: 0, totalTraffic: 0 });
          return;
        }
        throw new Error("Failed to fetch VPN stats");
      }
      const result = await response.json();
      setStats(result.data || { nodes: 0, onlineUsers: 0, totalUsers: 0, totalTraffic: 0 });
    } catch {
      setStats({ nodes: 0, onlineUsers: 0, totalUsers: 0, totalTraffic: 0 });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, refetch: fetchStats };
}
