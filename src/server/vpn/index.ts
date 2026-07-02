// ════════════════════════════════════════════════════════════════
// VPN MODULE — Public API
//
// Only vpnService should be imported by the rest of the app.
// ════════════════════════════════════════════════════════════════

export { vpnService } from "./service";
export { vpnEvents } from "./events";
export { healthMonitor } from "./monitoring/health";
export { syncEngine } from "./sync/engine";
export { getProvider, resetProvider } from "./factory";
export { providerRegistry } from "./registry";

// Types (for external consumers that need type annotations)
export type {
  VpnProviderConfig,
  VpnProviderName,
  VpnRemoteUser,
  VpnNode,
  VpnOnlineUser,
  ProviderHealth,
  VpnSystemInfo,
  SyncResult,
  PaginationParams,
  PaginatedResult,
} from "./types";

// Errors (for catch blocks in API routes)
export {
  VpnProviderError,
  ProviderAuthError,
  ProviderNotFoundError,
  ProviderValidationError,
  ProviderRateLimitError,
  ProviderNetworkError,
  ProviderTimeoutError,
  ProviderCircuitOpenError,
} from "./errors";
