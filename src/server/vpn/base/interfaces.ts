// ════════════════════════════════════════════════════════════════
// VPN PROVIDER INTERFACES — Split by Responsibility
//
// Small, focused interfaces following Interface Segregation (ISP).
// Each provider implements only what it supports.
// ════════════════════════════════════════════════════════════════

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
} from "../types";

// ── User Provider ───────────────────────────────────────────
// Handles user CRUD and subscription management on the VPN provider.

export interface IVpnUserProvider {
  readonly name: string;

  getUsers(params?: PaginationParams): Promise<PaginatedResult<VpnRemoteUser>>;
  getUser(identifier: string): Promise<VpnRemoteUser>;
  createUser(data: CreateVpnRemoteUserInput): Promise<VpnRemoteUser>;
  updateUser(identifier: string, data: UpdateVpnRemoteUserInput): Promise<VpnRemoteUser>;
  deleteUser(identifier: string): Promise<void>;
  suspendUser(identifier: string): Promise<void>;
  resumeUser(identifier: string): Promise<void>;

  getUsage(identifier: string): Promise<VpnUsageData>;
  resetTraffic(identifier: string): Promise<void>;
  getTrafficHistory(identifier: string, params?: TrafficQueryParams): Promise<TrafficLogEntry[]>;
  getSubscriptionLinks(identifier: string): Promise<VpnSubscriptionLinks>;
}

// ── Node Provider ───────────────────────────────────────────
// Handles server/node information from the VPN provider.

export interface IVpnNodeProvider {
  readonly name: string;

  getNodes(): Promise<import("../types").VpnNode[]>;
  getSystemInfo(): Promise<import("../types").VpnSystemInfo>;
  getOnlineUsers(): Promise<import("../types").VpnOnlineUser[]>;
}

// ── Health Provider ─────────────────────────────────────────
// Handles health checks and connectivity verification.

export interface IVpnHealthProvider {
  readonly name: string;

  health(): Promise<import("../types").ProviderHealth>;
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  isConnected(): boolean;
}

// ── Composite Provider ──────────────────────────────────────
// Combines all sub-interfaces for providers that support everything.

export interface IVpnProvider extends IVpnUserProvider, IVpnNodeProvider, IVpnHealthProvider {}
