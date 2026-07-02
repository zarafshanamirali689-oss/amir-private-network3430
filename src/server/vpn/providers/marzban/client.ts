// ════════════════════════════════════════════════════════════════
// MARZBAN CLIENT — Raw HTTP Client for Marzban API
//
// Handles authentication, token refresh, retries, and timeouts.
// Does NOT map types — that's the mapper's job.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../../../logging";
import {
  ProviderAuthError,
  ProviderNetworkError,
  ProviderTimeoutError,
  ProviderRateLimitError,
} from "../../errors";
import type { MarzbanTokenResponse, MarzbanApiError } from "./types";

const log = createChildLogger("vpn:marzban:client");

export interface MarzbanClientConfig {
  apiUrl: string;
  apiToken: string;
  timeout: number;
  retryAttempts: number;
}

export class MarzbanClient {
  private token: string | null = null;
  private tokenExpiry = 0;
  private readonly config: MarzbanClientConfig;

  constructor(config: MarzbanClientConfig) {
    this.config = config;
  }

  private getHeaders(): Record<string, string> {
    return {
      "Content-Type": "application/json",
      ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
    };
  }

  private async ensureToken(): Promise<void> {
    if (this.token && Date.now() < this.tokenExpiry) return;
    await this.authenticate();
  }

  private async authenticate(): Promise<void> {
    log.debug("Authenticating with Marzban");

    const response = await this.rawFetch("POST", "/api/token", {
      body: { username: "admin", password: this.config.apiToken },
      skipAuth: true,
    });

    const data = response as MarzbanTokenResponse;
    this.token = data.access_token;
    this.tokenExpiry = Date.now() + 55 * 60 * 1000; // Refresh at 55min

    log.info("Marzban authentication successful");
  }

  private async rawFetch(
    method: string,
    path: string,
    options: { body?: unknown; skipAuth?: boolean; retryCount?: number } = {}
  ): Promise<unknown> {
    const { body, skipAuth = false, retryCount = 0 } = options;

    if (!skipAuth) {
      await this.ensureToken();
    }

    const url = `${this.config.apiUrl}${path}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

    try {
      const response = await fetch(url, {
        method,
        headers: this.getHeaders(),
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.status === 401 && !skipAuth && retryCount === 0) {
        log.warn("Token expired, refreshing");
        this.token = null;
        this.tokenExpiry = 0;
        return this.rawFetch(method, path, { body, retryCount: 1 });
      }

      if (response.status === 429) {
        const retryAfter = parseInt(response.headers.get("Retry-After") || "60", 10);
        throw new ProviderRateLimitError("marzban", retryAfter);
      }

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null) as MarzbanApiError | null;
        const message = errorBody?.detail || `HTTP ${response.status}`;
        throw new ProviderAuthError("marzban", message);
      }

      return response.json();
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof ProviderRateLimitError || error instanceof ProviderAuthError) {
        throw error;
      }

      if (error instanceof DOMException && error.name === "AbortError") {
        throw new ProviderTimeoutError("marzban", this.config.timeout);
      }

      if (retryCount < this.config.retryAttempts) {
        const delay = Math.pow(2, retryCount) * 1000;
        log.warn({ retryCount, delay }, "Retrying Marzban request");
        await new Promise((resolve) => setTimeout(resolve, delay));
        return this.rawFetch(method, path, { body, retryCount: retryCount + 1 });
      }

      throw new ProviderNetworkError("marzban", String(error));
    }
  }

  async get<T>(path: string): Promise<T> {
    return this.rawFetch("GET", path) as Promise<T>;
  }

  async post<T>(path: string, body?: unknown): Promise<T> {
    return this.rawFetch("POST", path, { body }) as Promise<T>;
  }

  async put<T>(path: string, body?: unknown): Promise<T> {
    return this.rawFetch("PUT", path, { body }) as Promise<T>;
  }

  async delete(path: string): Promise<void> {
    await this.rawFetch("DELETE", path);
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.get("/api/system");
      return true;
    } catch {
      return false;
    }
  }

  getToken(): string | null {
    return this.token;
  }
}
