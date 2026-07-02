// ════════════════════════════════════════════════════════════════
// VPN TYPES — Provider-Agnostic Type Definitions
//
// No provider-specific types leak outside this file.
// ════════════════════════════════════════════════════════════════

// ── Provider Types ──────────────────────────────────────────

export type VpnProviderName = "marzban" | "hiddify" | "3x-ui" | "xray";

export interface VpnProviderConfig {
  provider: VpnProviderName;
  marzban: MarzbanConfig;
  hiddify: HiddifyConfig;
  threeXUi: ThreeXUIConfig;
  xray: XrayConfig;
}

export interface MarzbanConfig {
  apiUrl: string;
  apiToken: string;
  timeout: number;
  retryAttempts: number;
}

export interface HiddifyConfig {
  apiUrl: string;
  apiKey: string;
  timeout: number;
  retryAttempts: number;
}

export interface ThreeXUIConfig {
  apiUrl: string;
  sessionKey: string;
  timeout: number;
  retryAttempts: number;
}

export interface XrayConfig {
  configPath: string;
  apiPort: number;
  timeout: number;
  retryAttempts: number;
}

// ── Remote User ─────────────────────────────────────────────

export interface VpnRemoteUser {
  identifier: string;
  username: string;
  email?: string;
  status: VpnUserStatus;
  trafficUsed: number;
  trafficLimit: number;
  expireAt?: Date;
  createdAt: Date;
  sub?: string;
  protocols?: string[];
}

export type VpnUserStatus = "active" | "disabled" | "expired";

export interface CreateVpnRemoteUserInput {
  username: string;
  email?: string;
  trafficLimit?: number;
  expireAt?: Date;
  protocols?: string[];
}

export interface UpdateVpnRemoteUserInput {
  email?: string;
  status?: VpnUserStatus;
  trafficLimit?: number;
  expireAt?: Date;
}

// ── Node / Server ───────────────────────────────────────────

export interface VpnNode {
  id: string;
  name: string;
  address: string;
  port: number;
  protocol: string;
  status: VpnNodeStatus;
  usersCount: number;
  trafficUsed: number;
  uptime: number;
}

export type VpnNodeStatus = "online" | "offline" | "degraded";

// ── Health ──────────────────────────────────────────────────

export interface ProviderHealth {
  status: "healthy" | "degraded" | "down";
  latencyMs: number;
  lastChecked: Date;
  version?: string;
  uptime?: number;
}

export interface VpnSystemInfo {
  version: string;
  hostname: string;
  os: string;
  cpu: number;
  memory: number;
  disk: number;
  uptime: number;
}

// ── Traffic & Usage ─────────────────────────────────────────

export interface VpnUsageData {
  upload: number;
  download: number;
  total: number;
  lastUpdated: Date;
}

export interface TrafficLogEntry {
  date: string;
  upload: number;
  download: number;
}

export interface TrafficQueryParams {
  startDate?: Date;
  endDate?: Date;
}

// ── Online Users ────────────────────────────────────────────

export interface VpnOnlineUser {
  identifier: string;
  username: string;
  nodeName: string;
  connectedAt: Date;
  ip: string;
}

// ── Subscription Links ──────────────────────────────────────

export interface VpnSubscriptionLinks {
  configLinks: { protocol: string; link: string }[];
  subToken?: string;
}

// ── Pagination ──────────────────────────────────────────────

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ── Sync ────────────────────────────────────────────────────

export type SyncStrategy = "full" | "incremental" | "manual";

export interface SyncResult {
  created: number;
  updated: number;
  deleted: number;
  errors: string[];
  duration: number;
  strategy: SyncStrategy;
}

export interface ConflictResolution {
  localExists: boolean;
  remoteExists: boolean;
  resolution: "use-remote" | "use-local" | "skip" | "manual";
}

// ── Circuit Breaker ─────────────────────────────────────────

export type CircuitState = "closed" | "open" | "half-open";

export interface CircuitBreakerConfig {
  failureThreshold: number;
  recoveryTimeoutMs: number;
  halfOpenMaxAttempts: number;
}

// ── Events ──────────────────────────────────────────────────

export type VpnEvent =
  | { type: "user.provisioned"; userId: string; serverId: string; identifier: string }
  | { type: "user.deprovisioned"; userId: string; serverId: string }
  | { type: "traffic.updated"; identifier: string; upload: number; download: number }
  | { type: "subscription.synced"; userId: string; serverId: string; status: string }
  | { type: "node.down"; serverId: string; nodeName: string }
  | { type: "node.restored"; serverId: string; nodeName: string }
  | { type: "provider.connected"; provider: string }
  | { type: "provider.disconnected"; provider: string; reason: string }
  | { type: "health.check"; serverId: string; health: ProviderHealth }
  | { type: "sync.completed"; serverId: string; result: SyncResult };
