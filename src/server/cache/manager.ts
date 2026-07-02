// ════════════════════════════════════════════════════════════════
// CACHE MANAGER — In-Memory Cache (Redis-Ready Interface)
//
// Provides TTL-based caching with automatic expiration.
// Swappable to Redis by implementing the same interface.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";

const log = createChildLogger("cache:manager");

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

export interface CacheConfig {
  defaultTtlMs: number;
  maxEntries: number;
}

const DEFAULT_CONFIG: CacheConfig = {
  defaultTtlMs: 60 * 1000, // 1 minute
  maxEntries: 1000,
};

class CacheManager {
  private store = new Map<string, CacheEntry<unknown>>();
  private config: CacheConfig;
  private hitCount = 0;
  private missCount = 0;

  constructor(config?: Partial<CacheConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config };

    // Cleanup expired entries every 30 seconds
    setInterval(() => this.cleanup(), 30000);
  }

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) {
      this.missCount++;
      return null;
    }

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      this.missCount++;
      return null;
    }

    this.hitCount++;
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs?: number): void {
    // Evict if at capacity
    if (this.store.size >= this.config.maxEntries) {
      this.evictOldest();
    }

    this.store.set(key, {
      value,
      expiresAt: Date.now() + (ttlMs || this.config.defaultTtlMs),
    });
  }

  delete(key: string): boolean {
    return this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
    log.info("Cache cleared");
  }

  invalidate(pattern: string): number {
    let count = 0;
    const regex = new RegExp(pattern);
    for (const key of this.store.keys()) {
      if (regex.test(key)) {
        this.store.delete(key);
        count++;
      }
    }
    log.debug({ pattern, count }, "Cache entries invalidated");
    return count;
  }

  getStats(): { size: number; hits: number; misses: number; hitRate: number } {
    const total = this.hitCount + this.missCount;
    return {
      size: this.store.size,
      hits: this.hitCount,
      misses: this.missCount,
      hitRate: total > 0 ? this.hitCount / total : 0,
    };
  }

  private cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (now > entry.expiresAt) {
        this.store.delete(key);
      }
    }
  }

  private evictOldest(): void {
    const firstKey = this.store.keys().next().value;
    if (firstKey) {
      this.store.delete(firstKey);
    }
  }
}

export const cacheManager = new CacheManager();
