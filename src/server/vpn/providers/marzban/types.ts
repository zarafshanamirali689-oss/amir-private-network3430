// ════════════════════════════════════════════════════════════════
// MARZBAN TYPES — Marzban API Response Shapes
//
// These types are INTERNAL to the Marzban adapter only.
// They never leak outside src/server/vpn/providers/marzban/.
// ════════════════════════════════════════════════════════════════

export interface MarzbanTokenResponse {
  access_token: string;
  token_type: string;
}

export interface MarzbanUser {
  username: string;
  proxies: Record<string, unknown>;
  expire: number | null;
  data_limit: number | null;
  data_limit_reset_strategy: string;
  status: "active" | "disabled" | "expired";
  used_traffic: number;
  created_at: string;
  sub: string;
  sub_last_update: string | null;
  note: string | null;
  admin: string | null;
  group: string | null;
}

export interface MarzbanCreateUserRequest {
  username: string;
  proxies?: Record<string, unknown>;
  expire?: number | null;
  data_limit?: number | null;
  data_limit_reset_strategy?: string;
  status?: string;
  note?: string;
}

export interface MarzbanUpdateUserRequest {
  proxies?: Record<string, unknown>;
  expire?: number | null;
  data_limit?: number | null;
  data_limit_reset_strategy?: string;
  status?: string;
  note?: string;
}

export interface MarzbanUsersResponse {
  users: MarzbanUser[];
  total: number;
}

export interface MarzbanNode {
  id: number;
  name: string;
  address: string;
  port: number;
  protocol: string;
  status: string;
  users_count: number;
  traffic_used: number;
  last_check: string;
  created_at: string;
  uplink: string;
  downlink: string;
}

export interface MarzbanSystemInfo {
  version: string;
  hostname: string;
  os: string;
  cpu_cores: number;
  cpu_usage: number;
  memory_total: number;
  memory_used: number;
  disk_total: number;
  disk_used: number;
  uptime: number;
}

export interface MarzbanOnlineUser {
  username: string;
  user_ip: string;
  protocol: string;
  connection_type: string;
  node: string;
  connected_at: string;
  download: number;
  upload: number;
}

export interface MarzbanTrafficLog {
  record_date: string;
  upload: number;
  download: number;
}

export interface MarzbanApiError {
  detail: string;
}
