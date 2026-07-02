// ════════════════════════════════════════════════════════════════
// EVENT BUS — Centralized Event System
//
// Single event bus for the entire application.
// Supports async handlers, error isolation, and debugging.
// NO direct coupling between emitter and listener.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";
import type { EventName, EventHandler, EventPayload, AppEvent } from "./types";

const log = createChildLogger("events:bus");

type InternalHandler = (event: AppEvent) => void | Promise<void>;

class EventBusImpl {
  private handlers = new Map<string, InternalHandler[]>();
  private eventHistory: AppEvent[] = [];
  private readonly maxHistory = 100;

  on<T extends EventName>(eventName: T, handler: EventHandler<T>): () => void {
    const wrappedHandler: InternalHandler = (event) => {
      if (event.name === eventName) {
        return handler(event.payload as EventPayload[T]);
      }
    };

    if (!this.handlers.has(eventName)) {
      this.handlers.set(eventName, []);
    }
    this.handlers.get(eventName)!.push(wrappedHandler);

    // Return unsubscribe function
    return () => {
      const list = this.handlers.get(eventName);
      if (list) {
        const idx = list.indexOf(wrappedHandler);
        if (idx > -1) list.splice(idx, 1);
      }
    };
  }

  async emit<T extends EventName>(
    name: T,
    payload: EventPayload[T],
    source?: string
  ): Promise<void> {
    const event: AppEvent<T> = {
      name,
      payload,
      timestamp: new Date(),
      source,
    };

    // Store in history
    this.eventHistory.push(event as AppEvent);
    if (this.eventHistory.length > this.maxHistory) {
      this.eventHistory.shift();
    }

    log.debug({ eventName: name, source }, "Event emitted");

    const handlers = this.handlers.get(name) || [];
    if (handlers.length === 0) {
      log.debug({ eventName: name }, "No handlers registered");
      return;
    }

    // Execute all handlers — isolate errors
    const results = await Promise.allSettled(
      handlers.map(async (handler) => {
        try {
          await handler(event as AppEvent);
        } catch (err) {
          log.error({ err, eventName: name }, "Event handler error");
        }
      })
    );

    const failures = results.filter((r) => r.status === "rejected");
    if (failures.length > 0) {
      log.warn({ eventName: name, failures: failures.length }, "Some event handlers failed");
    }
  }

  getHistory(eventName?: EventName): AppEvent[] {
    if (eventName) {
      return this.eventHistory.filter((e) => e.name === eventName);
    }
    return [...this.eventHistory];
  }

  getHandlerCount(eventName: EventName): number {
    return this.handlers.get(eventName)?.length || 0;
  }

  clear(): void {
    this.handlers.clear();
    this.eventHistory = [];
  }
}

export const eventBus = new EventBusImpl();
