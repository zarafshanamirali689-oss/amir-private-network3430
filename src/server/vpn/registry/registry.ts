// ════════════════════════════════════════════════════════════════
// PROVIDER REGISTRY — Dynamic Provider Registration
//
// Providers register themselves. Business logic never imports
// adapters directly — it uses the registry.
// ════════════════════════════════════════════════════════════════

import type { IVpnProvider } from "../base/interfaces";
import type { VpnProviderName } from "../types";
import { createChildLogger } from "../../logging";

const log = createChildLogger("vpn:registry");

type ProviderFactory = (config: Record<string, unknown>) => IVpnProvider;

class ProviderRegistryImpl {
  private factories = new Map<string, ProviderFactory>();

  register(name: VpnProviderName, factory: ProviderFactory): void {
    this.factories.set(name, factory);
    log.info({ provider: name }, "VPN provider registered");
  }

  create(name: VpnProviderName, config: Record<string, unknown>): IVpnProvider {
    const factory = this.factories.get(name);
    if (!factory) {
      throw new Error(`VPN provider "${name}" not registered. Available: ${this.list().join(", ")}`);
    }
    return factory(config);
  }

  list(): string[] {
    return Array.from(this.factories.keys());
  }

  has(name: string): boolean {
    return this.factories.has(name);
  }
}

export const providerRegistry = new ProviderRegistryImpl();
