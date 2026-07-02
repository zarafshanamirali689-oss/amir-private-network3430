// ════════════════════════════════════════════════════════════════
// MARZBAN MAPPER — Translates Marzban types ↔ Internal types
//
// Isolates all Marzban-specific field names and transformations.
// ════════════════════════════════════════════════════════════════

import type { VpnRemoteUser, VpnNode, VpnSystemInfo, VpnOnlineUser, VpnUsageData, TrafficLogEntry } from "../../types";
import type { MarzbanUser, MarzbanNode, MarzbanSystemInfo, MarzbanOnlineUser, MarzbanTrafficLog } from "./types";

function unixToDateTime(unix: number | null): Date | undefined {
  if (!unix || unix <= 0) return undefined;
  return new Date(unix * 1000);
}

function bytesToNumber(bytes: unknown): number {
  if (typeof bytes === "number") return bytes;
  if (typeof bytes === "string") return parseInt(bytes, 10) || 0;
  return 0;
}

export function mapUser(remote: MarzbanUser): VpnRemoteUser {
  return {
    identifier: remote.username,
    username: remote.username,
    email: remote.note || undefined,
    status: remote.status,
    trafficUsed: bytesToNumber(remote.used_traffic),
    trafficLimit: bytesToNumber(remote.data_limit),
    expireAt: unixToDateTime(remote.expire),
    createdAt: new Date(remote.created_at),
    sub: remote.sub || undefined,
  };
}

export function mapNode(remote: MarzbanNode): VpnNode {
  return {
    id: String(remote.id),
    name: remote.name,
    address: remote.address,
    port: remote.port,
    protocol: remote.protocol,
    status: remote.status === "connected" ? "online" : "offline",
    usersCount: remote.users_count,
    trafficUsed: bytesToNumber(remote.traffic_used) + bytesToNumber(remote.uplink) + bytesToNumber(remote.downlink),
    uptime: 0,
  };
}

export function mapSystemInfo(remote: MarzbanSystemInfo): VpnSystemInfo {
  return {
    version: remote.version,
    hostname: remote.hostname,
    os: remote.os,
    cpu: remote.cpu_usage,
    memory: remote.memory_total > 0 ? (remote.memory_used / remote.memory_total) * 100 : 0,
    disk: remote.disk_total > 0 ? (remote.disk_used / remote.disk_total) * 100 : 0,
    uptime: remote.uptime,
  };
}

export function mapOnlineUser(remote: MarzbanOnlineUser): VpnOnlineUser {
  return {
    identifier: remote.username,
    username: remote.username,
    nodeName: remote.node,
    connectedAt: new Date(remote.connected_at),
    ip: remote.user_ip,
  };
}

export function mapUsage(remote: MarzbanUser): VpnUsageData {
  return {
    upload: 0,
    download: bytesToNumber(remote.used_traffic),
    total: bytesToNumber(remote.used_traffic),
    lastUpdated: new Date(),
  };
}

export function mapTrafficLog(remote: MarzbanTrafficLog): TrafficLogEntry {
  return {
    date: remote.record_date,
    upload: bytesToNumber(remote.upload),
    download: bytesToNumber(remote.download),
  };
}

export function toCreateRequest(data: {
  username: string;
  email?: string;
  trafficLimit?: number;
  expireAt?: Date;
}) {
  return {
    username: data.username,
    note: data.email || null,
    data_limit: data.trafficLimit || null,
    expire: data.expireAt ? Math.floor(data.expireAt.getTime() / 1000) : null,
    status: "active",
  };
}

export function toUpdateRequest(data: {
  email?: string;
  status?: string;
  trafficLimit?: number;
  expireAt?: Date;
}) {
  const request: Record<string, unknown> = {};
  if (data.email !== undefined) request.note = data.email;
  if (data.status !== undefined) request.status = data.status;
  if (data.trafficLimit !== undefined) request.data_limit = data.trafficLimit;
  if (data.expireAt !== undefined) request.expire = data.expireAt ? Math.floor(data.expireAt.getTime() / 1000) : null;
  return request;
}
