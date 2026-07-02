// ════════════════════════════════════════════════════════════════
// VPN EVENTS — Event System for Analytics Hooks
//
// Emits events for user provisioning, traffic updates, etc.
// Handlers can be registered for future analytics integration.
// ════════════════════════════════════════════════════════════════

import type { VpnEvent } from "./types";
import { createChildLogger } from "../logging";

const log = createChildLogger("vpn:events");

type VpnEventHandler = (event: VpnEvent) => void | Promise<void>;

class VpnEventEmitter {
  private handlers: VpnEventHandler[] = [];

  on(handler: VpnEventHandler): void {
    this.handlers.push(handler);
  }

  off(handler: VpnEventHandler): void {
    this.handlers = this.handlers.filter((h) => h !== handler);
  }

  async emit(event: VpnEvent): Promise<void> {
    log.debug({ eventType: event.type }, "VPN event emitted");
    for (const handler of this.handlers) {
      try {
        await handler(event);
      } catch (err) {
        log.error({ err, eventType: event.type }, "VPN event handler error");
      }
    }
  }
}

export const vpnEvents = new VpnEventEmitter();
