// ════════════════════════════════════════════════════════════════
// SEARCH SERVICE — Unified Search Across All Resources
//
// Searches users, subscriptions, VPN nodes, audit logs.
// Uses Prisma for full-text search with case-insensitive matching.
// ════════════════════════════════════════════════════════════════

import { db } from "../db/client";
import { cacheManager } from "../cache/manager";
import { createChildLogger } from "../logging";
import type { SearchQuery, SearchResponse, SearchResult, SearchableResource } from "./types";

const log = createChildLogger("search:service");

const ALL_RESOURCES: SearchableResource[] = ["users", "subscriptions", "vpn_nodes", "audit_logs", "notifications"];

async function searchUsers(query: string, limit: number) {
  const where = {
    OR: [
      { name: { contains: query, mode: "insensitive" as const } },
      { email: { contains: query, mode: "insensitive" as const } },
    ],
  };

  const [items, total] = await Promise.all([
    db.user.findMany({ where, take: limit, select: { id: true, name: true, email: true, role: true, createdAt: true } }),
    db.user.count({ where }),
  ]);

  return { resource: "users" as const, items, total };
}

async function searchSubscriptions(query: string, limit: number) {
  const where = {
    OR: [
      { plan: { contains: query, mode: "insensitive" as const } },
      { user: { email: { contains: query, mode: "insensitive" as const } } },
    ],
  };

  const [items, total] = await Promise.all([
    db.subscription.findMany({
      where,
      take: limit,
      include: { user: { select: { id: true, name: true, email: true } } },
    }),
    db.subscription.count({ where }),
  ]);

  return { resource: "subscriptions" as const, items, total };
}

async function searchAuditLogs(query: string, limit: number) {
  const where = {
    OR: [
      { action: { contains: query, mode: "insensitive" as const } },
      { resource: { contains: query, mode: "insensitive" as const } },
    ],
  };

  const [items, total] = await Promise.all([
    db.auditLog.findMany({
      where,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { id: true, name: true, email: true } } },
    }),
    db.auditLog.count({ where }),
  ]);

  return { resource: "audit_logs" as const, items, total };
}

async function searchNotifications(query: string, limit: number) {
  const where = {
    OR: [
      { title: { contains: query, mode: "insensitive" as const } },
      { message: { contains: query, mode: "insensitive" as const } },
    ],
  };

  const [items, total] = await Promise.all([
    db.notification.findMany({ where, take: limit, orderBy: { createdAt: "desc" } }),
    db.notification.count({ where }),
  ]);

  return { resource: "notifications" as const, items, total };
}

const searchHandlers: Record<SearchableResource, (query: string, limit: number) => Promise<SearchResult>> = {
  users: searchUsers,
  subscriptions: searchSubscriptions,
  vpn_nodes: async () => ({ resource: "vpn_nodes", items: [], total: 0 }),
  audit_logs: searchAuditLogs,
  notifications: searchNotifications,
};

export const searchService = {
  async search(params: SearchQuery): Promise<SearchResponse> {
    const start = Date.now();
    const { q, resources = ALL_RESOURCES, page = 1, pageSize = 20 } = params;

    if (!q || q.trim().length === 0) {
      return { query: q, results: [], total: 0, page, pageSize, tookMs: 0 };
    }

    // Check cache
    const cacheKey = `search:${q}:${resources.join(",")}:${page}`;
    const cached = cacheManager.get<SearchResponse>(cacheKey);
    if (cached) {
      log.debug({ query: q }, "Search served from cache");
      return cached;
    }

    const results: SearchResult[] = [];
    let total = 0;

    // Search each resource in parallel
    const searches = resources.map(async (resource) => {
      const handler = searchHandlers[resource];
      if (handler) {
        return handler(q, pageSize);
      }
      return { resource, items: [], total: 0 };
    });

    const searchResults = await Promise.allSettled(searches);

    for (const result of searchResults) {
      if (result.status === "fulfilled" && result.value.total > 0) {
        results.push(result.value);
        total += result.value.total;
      }
    }

    const response: SearchResponse = {
      query: q,
      results,
      total,
      page,
      pageSize,
      tookMs: Date.now() - start,
    };

    // Cache for 30 seconds
    cacheManager.set(cacheKey, response, 30 * 1000);

    log.info({ query: q, total, tookMs: response.tookMs }, "Search completed");
    return response;
  },
};
