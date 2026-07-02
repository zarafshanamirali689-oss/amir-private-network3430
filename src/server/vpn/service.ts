// ════════════════════════════════════════════════════════════════
// VPN SERVICE — Application-Facing Facade
//
// This is the ONLY entry point for VPN operations.
// Never import providers directly elsewhere.
// Orchestrates: provider calls, audit logging, events.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";
import { auditService } from "../audit/service";
import { getProvider, resetProvider } from "./factory";
import { vpnEvents } from "./events";
import { healthMonitor } from "./monitoring/health";
import type { IVpnUserProvider, IVpnNodeProvider, IVpnHealthProvider } from "./base/interfaces";
import type {
  VpnProviderConfig,
  VpnRemoteUser,
  CreateVpnRemoteUserInput,
  UpdateVpnRemoteUserInput,
  PaginationParams,
  PaginatedResult,
  VpnUsageData,
  VpnNode,
  VpnSystemInfo,
  VpnOnlineUser,
  ProviderHealth,
  SyncResult,
} from "./types";
import { VpnProviderError } from "./errors";

const log = createChildLogger("vpn:service");

class VpnServiceClass {
  private provider: IVpnUserProvider & IVpnNodeProvider & IVpnHealthProvider | null = null;
  private config: VpnProviderConfig | null = null;

  private getProvider(): IVpnUserProvider & IVpnNodeProvider & IVpnHealthProvider {
    if (!this.config) {
      throw new VpnProviderError("VPN not configured", "system", 500, "VPN_NOT_CONFIGURED");
    }
    if (!this.provider) {
      this.provider = getProvider(this.config);
    }
    return this.provider;
  }

  configure(config: VpnProviderConfig): void {
    this.config = config;
    resetProvider();
    this.provider = null;
    log.info({ provider: config.provider }, "VPN service configured");
  }

  // ── Connection ─────────────────────────────────────────

  async connect(): Promise<void> {
    const p = this.getProvider();
    await p.connect();
    await vpnEvents.emit({ type: "provider.connected", provider: p.name });
    await auditService.log({ action: "vpn.provider.connect", resource: "vpn", details: { provider: p.name } });
  }

  async disconnect(): Promise<void> {
    const p = this.getProvider();
    await p.disconnect();
    await vpnEvents.emit({ type: "provider.disconnected", provider: p.name, reason: "manual" });
  }

  async health(): Promise<ProviderHealth> {
    const p = this.getProvider();
    const health = await p.health();
    healthMonitor.record("default", p.name, health);
    await vpnEvents.emit({ type: "health.check", serverId: "default", health });
    return health;
  }

  // ── User Operations ────────────────────────────────────

  async getUsers(params?: PaginationParams): Promise<PaginatedResult<VpnRemoteUser>> {
    return this.getProvider().getUsers(params);
  }

  async getUser(identifier: string): Promise<VpnRemoteUser> {
    return this.getProvider().getUser(identifier);
  }

  async createUser(
    data: CreateVpnRemoteUserInput,
    request?: Request
  ): Promise<VpnRemoteUser> {
    const p = this.getProvider();
    const user = await p.createUser(data);
    await auditService.log({
      action: "vpn.user.create",
      resource: "vpn_user",
      resourceId: user.identifier,
      details: { username: user.username },
      request,
    });
    await vpnEvents.emit({ type: "user.provisioned", userId: user.identifier, serverId: "default", identifier: user.identifier });
    return user;
  }

  async updateUser(
    identifier: string,
    data: UpdateVpnRemoteUserInput,
    request?: Request
  ): Promise<VpnRemoteUser> {
    const p = this.getProvider();
    const user = await p.updateUser(identifier, data);
    await auditService.log({
      action: "vpn.user.update",
      resource: "vpn_user",
      resourceId: identifier,
      details: data as Record<string, unknown>,
      request,
    });
    return user;
  }

  async deleteUser(identifier: string, request?: Request): Promise<void> {
    const p = this.getProvider();
    await p.deleteUser(identifier);
    await auditService.log({
      action: "vpn.user.delete",
      resource: "vpn_user",
      resourceId: identifier,
      request,
    });
    await vpnEvents.emit({ type: "user.deprovisioned", userId: identifier, serverId: "default" });
  }

  async suspendUser(identifier: string, request?: Request): Promise<void> {
    const p = this.getProvider();
    await p.suspendUser(identifier);
    await auditService.log({ action: "vpn.user.suspend", resource: "vpn_user", resourceId: identifier, request });
  }

  async resumeUser(identifier: string, request?: Request): Promise<void> {
    const p = this.getProvider();
    await p.resumeUser(identifier);
    await auditService.log({ action: "vpn.user.resume", resource: "vpn_user", resourceId: identifier, request });
  }

  async getUsage(identifier: string): Promise<VpnUsageData> {
    return this.getProvider().getUsage(identifier);
  }

  async resetTraffic(identifier: string, request?: Request): Promise<void> {
    const p = this.getProvider();
    await p.resetTraffic(identifier);
    await auditService.log({ action: "vpn.user.reset_traffic", resource: "vpn_user", resourceId: identifier, request });
  }

  // ── Node Operations ────────────────────────────────────

  async getNodes(): Promise<VpnNode[]> {
    return this.getProvider().getNodes();
  }

  async getSystemInfo(): Promise<VpnSystemInfo> {
    return this.getProvider().getSystemInfo();
  }

  async getOnlineUsers(): Promise<VpnOnlineUser[]> {
    return this.getProvider().getOnlineUsers();
  }

  // ── Sync ───────────────────────────────────────────────

  async syncNow(): Promise<SyncResult> {
    const start = Date.now();
    log.info("Starting manual sync");

    const p = this.getProvider();
    await p.getUsers({ page: 1, pageSize: 1000 });

    const result: SyncResult = {
      created: 0,
      updated: 0,
      deleted: 0,
      errors: [],
      duration: Date.now() - start,
      strategy: "manual",
    };

    await vpnEvents.emit({ type: "sync.completed", serverId: "default", result });
    await auditService.log({ action: "vpn.sync.manual", resource: "vpn", details: result as unknown as Record<string, unknown> });

    log.info({ result }, "Manual sync completed");
    return result;
  }
}

export const vpnService = new VpnServiceClass();
