"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api";

interface NetworkStatus {
  totalUsers: number;
  activeSubscriptions: number;
  status: "operational" | "degraded" | "down";
  timestamp: string;
}

export function useNetwork() {
  const [data, setData] = useState<NetworkStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNetwork = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await api.get<NetworkStatus>("/api/network");
      setData(result.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load network status"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNetwork();
  }, [fetchNetwork]);

  return { data, loading, error, refetch: fetchNetwork };
}
