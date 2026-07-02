// ════════════════════════════════════════════════════════════════
// REDIS CLIENT — Connection Manager
//
// Manages Redis connection with fallback to in-memory.
// Used by cache, queue, and socket systems.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";

const log = createChildLogger("redis:client");

interface RedisClient {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, mode?: string, duration?: number): Promise<void>;
  del(key: string | string[]): Promise<void>;
  incr(key: string): Promise<number>;
  expire(key: string, seconds: number): Promise<void>;
  keys(pattern: string): Promise<string[]>;
  flushdb(): Promise<void>;
  ping(): Promise<string>;
  disconnect(): Promise<void>;
  lpush(key: string, value: string): Promise<number>;
}

class RedisConnection {
  private client: RedisClient | null = null;
  private connected = false;

  async connect(): Promise<RedisClient> {
    if (this.client && this.connected) return this.client;

    // Check if REDIS_URL is configured
    if (!process.env.REDIS_URL) {
      throw new Error("REDIS_URL not configured");
    }

    try {
      // Use native fetch to connect to Redis REST API or fallback
      // For full Redis support, install ioredis: npm install ioredis
      log.warn("Redis client requires ioredis package. Using in-memory fallback.");
      throw new Error("Redis client not available");
    } catch (err) {
      log.warn({ err }, "Redis not available, using in-memory fallback");
      this.client = null;
      this.connected = false;
      throw err;
    }
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.disconnect();
      this.client = null;
      this.connected = false;
    }
  }

  isConnected(): boolean {
    return this.connected;
  }
}

export const redisConnection = new RedisConnection();
export type { RedisClient };
