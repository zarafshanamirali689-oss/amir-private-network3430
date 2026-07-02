// ════════════════════════════════════════════════════════════════
// PROVIDER FACTORY — Creates Providers from Settings
//
// Reads VpnProviderConfig from Settings, delegates to Registry.
// No hardcoded provider selection.
// ════════════════════════════════════════════════════════════════

import type { IVpnProvider } from "./base/interfaces";
import type { VpnProviderConfig, VpnProviderName } from "./types";
import { providerRegistry } from "./registry";
import { MarzbanAdapter } from "./providers/marzban/adapter";
import { createChildLogger } from "../logging";

const log = createChildLogger("vpn:factory");

// Register built-in providers
providerRegistry.register("marzban", (config) => {
  const c = config as { apiUrl: string; apiToken: string; timeout: number; retryAttempts: number };
  return new MarzbanAdapter(c);
});

let cachedProvider: IVpnProvider | null = null;
let cachedProviderName: VpnProviderName | null = null;

function getConfigForProvider(config: VpnProviderConfig): Record<string, unknown> {
  switch (config.provider) {
    case "marzban":
      return config.marzban as unknown as Record<string, unknown>;
    case "hiddify":
      return config.hiddify as unknown as Record<string, unknown>;
    case "3x-ui":
      return config.threeXUi as unknown as Record<string, unknown>;
    case "xray":
      return config.xray as unknown as Record<string, unknown>;
    default:
      return {};
  }
}

export function getProvider(config: VpnProviderConfig): IVpnProvider {
  if (cachedProvider && cachedProviderName === config.provider) {
    return cachedProvider;
  }

  log.info({ provider: config.provider }, "Creating VPN provider");

  const providerConfig = getConfigForProvider(config);
  cachedProvider = providerRegistry.create(config.provider, providerConfig);
  cachedProviderName = config.provider;

  return cachedProvider;
}

export function resetProvider(): void {
  cachedProvider = null;
  cachedProviderName = null;
  log.info("VPN provider cache reset");
}
