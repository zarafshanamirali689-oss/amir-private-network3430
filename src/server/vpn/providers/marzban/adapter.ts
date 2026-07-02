// ════════════════════════════════════════════════════════════════
// MARZBAN ADAPTER — Implements VPN Provider Interfaces
//
// This is the ONLY file that knows about Marzban's API.
// It implements IVpnUserProvider, IVpnNodeProvider, IVpnHealthProvider.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../../../logging";
import { CircuitBreaker } from "../../base/circuit-breaker";
import { ProviderNotFoundError, ProviderValidationError } from "../../errors";
import type { IVpnUserProvider, IVpnNodeProvider, IVpnHealthProvider } from "../../base/interfaces";
import type {
  VpnRemoteUser,
  CreateVpnRemoteUserInput,
  UpdateVpnRemoteUserInput,
  PaginationParams,
  PaginatedResult,
  VpnUsageData,
  TrafficLogEntry,
  TrafficQueryParams,
  VpnSubscriptionLinks,
  VpnNode,
  VpnSystemInfo,
  VpnOnlineUser,
  ProviderHealth,
} from "../../types";

import { MarzbanClient, type MarzbanClientConfig } from "./client";
import * as mapper from "./mapper";
import type { MarzbanUser, MarzbanUsersResponse } from "./types";

const log = createChildLogger("vpn:marzban:adapter");

export class MarzbanAdapter implements IVpnUserProvider, IVpnNodeProvider, IVpnHealthProvider {
  readonly name = "marzban";

  private client: MarzbanClient;
  private circuit: CircuitBreaker;
  private connected = false;

  constructor(config: MarzbanClientConfig) {
    this.client = new MarzbanClient(config);
    this.circuit = new CircuitBreaker("marzban", {
      failureThreshold: 5,
      recoveryTimeoutMs: 30000,
    });
  }

  // ── IVpnHealthProvider ──────────────────────────────────

  async connect(): Promise<void> {
    log.info("Connecting to Marzban");
    const healthy = await this.client.testConnection();
    if (!healthy) {
      throw new Error("Failed to connect to Marzban");
    }
    this.connected = true;
    log.info("Connected to Marzban");
  }

  disconnect(): Promise<void> {
    this.connected = false;
    log.info("Disconnected from Marzban");
    return Promise.resolve();
  }

  isConnected(): boolean {
    return this.connected;
  }

  async health(): Promise<ProviderHealth> {
    const start = Date.now();
    try {
      const info = await this.circuit.execute(() =>
        this.client.get<import("./types").MarzbanSystemInfo>("/api/system")
      );
      const latencyMs = Date.now() - start;
      const mapped = mapper.mapSystemInfo(info);
      return {
        status: "healthy",
        latencyMs,
        lastChecked: new Date(),
        version: mapped.version,
        uptime: mapped.uptime,
      };
    } catch (error) {
      return {
        status: "down",
        latencyMs: Date.now() - start,
        lastChecked: new Date(),
      };
    }
  }

  // ── IVpnUserProvider ────────────────────────────────────

  async getUsers(params?: PaginationParams): Promise<PaginatedResult<VpnRemoteUser>> {
    log.debug({ params }, "Fetching users from Marzban");

    const result = await this.circuit.execute(() =>
      this.client.get<MarzbanUsersResponse>("/api/users")
    );

    const users = result.users.map(mapper.mapUser);
    const total = result.total;
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 20;

    return {
      data: users.slice((page - 1) * pageSize, page * pageSize),
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  async getUser(identifier: string): Promise<VpnRemoteUser> {
    log.debug({ identifier }, "Fetching user from Marzban");

    try {
      const result = await this.circuit.execute(() =>
        this.client.get<MarzbanUser>(`/api/user/${identifier}`)
      );
      return mapper.mapUser(result);
    } catch {
      throw new ProviderNotFoundError("marzban", "User", identifier);
    }
  }

  async createUser(data: CreateVpnRemoteUserInput): Promise<VpnRemoteUser> {
    log.info({ username: data.username }, "Creating user on Marzban");

    const request = mapper.toCreateRequest(data);

    try {
      const result = await this.circuit.execute(() =>
        this.client.post<MarzbanUser>("/api/users", request)
      );
      return mapper.mapUser(result);
    } catch (error) {
      if (error instanceof ProviderValidationError) throw error;
      throw new ProviderValidationError("marzban", `Failed to create user: ${String(error)}`);
    }
  }

  async updateUser(identifier: string, data: UpdateVpnRemoteUserInput): Promise<VpnRemoteUser> {
    log.info({ identifier }, "Updating user on Marzban");

    const request = mapper.toUpdateRequest(data);

    try {
      const result = await this.circuit.execute(() =>
        this.client.put<MarzbanUser>(`/api/user/${identifier}`, request)
      );
      return mapper.mapUser(result);
    } catch (error) {
      if (error instanceof ProviderNotFoundError) throw error;
      throw new ProviderValidationError("marzban", `Failed to update user: ${String(error)}`);
    }
  }

  async deleteUser(identifier: string): Promise<void> {
    log.info({ identifier }, "Deleting user from Marzban");

    await this.circuit.execute(() =>
      this.client.delete(`/api/user/${identifier}`)
    );
  }

  async suspendUser(identifier: string): Promise<void> {
    log.info({ identifier }, "Suspending user on Marzban");

    await this.circuit.execute(() =>
      this.client.post(`/api/user/${identifier}/suspend`)
    );
  }

  async resumeUser(identifier: string): Promise<void> {
    log.info({ identifier }, "Resuming user on Marzban");

    await this.circuit.execute(() =>
      this.client.post(`/api/user/${identifier}/activate`)
    );
  }

  async getUsage(identifier: string): Promise<VpnUsageData> {
    const user = await this.getUser(identifier);
    return mapper.mapUsage(user as unknown as MarzbanUser);
  }

  async resetTraffic(identifier: string): Promise<void> {
    log.info({ identifier }, "Resetting traffic on Marzban");

    await this.circuit.execute(() =>
      this.client.post(`/api/user/${identifier}/reset`)
    );
  }

  async getTrafficHistory(identifier: string, params?: TrafficQueryParams): Promise<TrafficLogEntry[]> {
    log.debug({ identifier, params }, "Fetching traffic history from Marzban");

    const result = await this.circuit.execute(() =>
      this.client.get<import("./types").MarzbanTrafficLog[]>(`/api/user/${identifier}/traffic`)
    );

    return result.map(mapper.mapTrafficLog);
  }

  async getSubscriptionLinks(identifier: string): Promise<VpnSubscriptionLinks> {
    log.debug({ identifier }, "Fetching subscription links from Marzban");

    const result = await this.circuit.execute(() =>
      this.client.get<{ sub_token: string; links: string[] }>(`/api/user/${identifier}/token`)
    );

    return {
      configLinks: result.links.map((link) => ({ protocol: "subscription", link })),
      subToken: result.sub_token,
    };
  }

  // ── IVpnNodeProvider ────────────────────────────────────

  async getNodes(): Promise<VpnNode[]> {
    log.debug("Fetching nodes from Marzban");

    const result = await this.circuit.execute(() =>
      this.client.get<{ nodes: import("./types").MarzbanNode[] }>("/api/nodes")
    );

    return result.nodes.map(mapper.mapNode);
  }

  async getSystemInfo(): Promise<VpnSystemInfo> {
    log.debug("Fetching system info from Marzban");

    const result = await this.circuit.execute(() =>
      this.client.get<import("./types").MarzbanSystemInfo>("/api/system")
    );

    return mapper.mapSystemInfo(result);
  }

  async getOnlineUsers(): Promise<VpnOnlineUser[]> {
    log.debug("Fetching online users from Marzban");

    const result = await this.circuit.execute(() =>
      this.client.get<import("./types").MarzbanOnlineUser[]>("/api/online-users")
    );

    return result.map(mapper.mapOnlineUser);
  }
}
