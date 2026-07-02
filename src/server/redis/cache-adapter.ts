// ════════════════════════════════════════════════════════════════
// REDIS CACHE ADAPTER — Drop-in Replacement for In-Memory Cache
//
// Implements the same interface as CacheManager.
// Falls back to in-memory if Redis is unavailable.
// ════════════════════════════════════════════════════════════════

import { redisConnection, type RedisClient } from "./client";
import { createChildLogger } from "../logging";

const log = createChildLogger("redis:cache");

export class RedisCacheAdapter {
  private client: RedisClient | null = null;
  private memoryFallback = new Map<string, { value: string; expiresAt: number }>();

  async init(): Promise<void> {
    try {
      this.client = await redisConnection.connect();
      log.info("Redis cache adapter initialized");
    } catch {
      log.info("Using in-memory cache fallback");
    }
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      if (this.client) {
        const value = await this.client.get(key);
        if (value) return JSON.parse(value) as T;
        return null;
      }
    } catch (err) {
      log.debug({ err, key }, "Redis get failed, falling back to memory");
    }

    // Memory fallback
    const entry = this.memoryFallback.get(key);
    if (entry && Date.now() < entry.expiresAt) {
      return JSON.parse(entry.value) as T;
    }
    this.memoryFallback.delete(key);
    return null;
  }

  async set<T>(key: string, value: T, ttlMs: number = 60000): Promise<void> {
    const serialized = JSON.stringify(value);
    const ttlSeconds = Math.ceil(ttlMs / 1000);

    try {
      if (this.client) {
        await this.client.set(key, serialized, "EX", ttlSeconds);
        return;
      }
    } catch (err) {
      log.debug({ err, key }, "Redis set failed, falling back to memory");
    }

    // Memory fallback
    this.memoryFallback.set(key, {
      value: serialized,
      expiresAt: Date.now() + ttlMs,
    });
  }

  async del(key: string): Promise<void> {
    try {
      if (this.client) {
        await this.client.del(key);
        return;
      }
    } catch (err) {
      log.debug({ err, key }, "Redis del failed");
    }

    this.memoryFallback.delete(key);
  }

  async invalidate(pattern: string): Promise<number> {
    let count = 0;

    try {
      if (this.client) {
        const keys = await this.client.keys(pattern);
        if (keys.length > 0) {
          await this.client.del(keys);
          count = keys.length;
        }
        return count;
      }
    } catch (err) {
      log.debug({ err, pattern }, "Redis invalidate failed");
    }

    // Memory fallback
    const regex = new RegExp(pattern.replace(/\*/g, ".*"));
    for (const key of this.memoryFallback.keys()) {
      if (regex.test(key)) {
        this.memoryFallback.delete(key);
        count++;
      }
    }
    return count;
  }

  async flush(): Promise<void> {
    try {
      if (this.client) {
        await this.client.flushdb();
      }
    } catch (err) {
      log.debug({ err }, "Redis flush failed");
    }
    this.memoryFallback.clear();
  }

  async getStats(): Promise<{ backend: string; connected: boolean; keys?: number }> {
    if (this.client) {
      try {
        const info = await this.client.ping();
        return { backend: "redis", connected: info === "PONG" };
      } catch {
        return { backend: "redis", connected: false };
      }
    }
    return { backend: "memory", connected: true, keys: this.memoryFallback.size };
  }
}

export const redisCache = new RedisCacheAdapter();
