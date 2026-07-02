"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { SubscriptionItem } from "@/types";

export function useSubscriptions(params?: { page?: number; pageSize?: number; search?: string }) {
  const [data, setData] = useState<SubscriptionItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const paramsRef = useRef(params);

  // Update ref without triggering re-render
  useEffect(() => {
    paramsRef.current = params;
  }, [params?.page, params?.pageSize, params?.search]);

  const fetchSubscriptions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const p = paramsRef.current;
      const query = new URLSearchParams();
      if (p?.page) query.set("page", String(p.page));
      if (p?.pageSize) query.set("pageSize", String(p.pageSize));
      if (p?.search) query.set("search", p.search);

      const url = `/api/subscriptions${query.toString() ? "?" + query.toString() : ""}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to load subscriptions");
      const result = await response.json();
      setData(result.data || []);
      setTotal(result.total || 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load subscriptions");
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSubscriptions();
  }, [fetchSubscriptions]);

  return {
    data,
    loading,
    error,
    total,
    refetch: fetchSubscriptions,
  };
}
