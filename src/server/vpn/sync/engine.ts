// ════════════════════════════════════════════════════════════════
// SYNC ENGINE — Background Synchronization Architecture
//
// Defines sync strategies and conflict resolution.
// Does NOT implement scheduled jobs — that's BullMQ's job.
// ════════════════════════════════════════════════════════════════

import type { SyncResult, SyncStrategy, ConflictResolution } from "../types";
import { createChildLogger } from "../../logging";

const log = createChildLogger("vpn:sync");

export interface SyncTask {
  id: string;
  serverId: string;
  strategy: SyncStrategy;
  status: "pending" | "running" | "completed" | "failed";
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  result?: SyncResult;
  error?: string;
}

export interface ISyncQueue {
  enqueue(task: Omit<SyncTask, "id" | "status" | "createdAt">): Promise<string>;
  dequeue(): Promise<SyncTask | null>;
  getTask(id: string): Promise<SyncTask | null>;
}

export interface IConflictResolver {
  resolve(local: Record<string, unknown> | null, remote: Record<string, unknown> | null, strategy: SyncStrategy): ConflictResolution;
}

export class DefaultConflictResolver implements IConflictResolver {
  resolve(
    local: Record<string, unknown> | null,
    remote: Record<string, unknown> | null,
    strategy: SyncStrategy
  ): ConflictResolution {
    if (strategy === "manual") {
      return { localExists: !!local, remoteExists: !!remote, resolution: "manual" };
    }

    if (local && remote) {
      return { localExists: true, remoteExists: true, resolution: "use-remote" };
    }

    if (local && !remote) {
      return { localExists: true, remoteExists: false, resolution: strategy === "incremental" ? "skip" : "use-remote" };
    }

    if (!local && remote) {
      return { localExists: false, remoteExists: true, resolution: "use-remote" };
    }

    return { localExists: false, remoteExists: false, resolution: "skip" };
  }
}

export class SyncEngine {
  private queue: ISyncQueue | null = null;
  private resolver: IConflictResolver = new DefaultConflictResolver();

  setQueue(queue: ISyncQueue): void {
    this.queue = queue;
  }

  setResolver(resolver: IConflictResolver): void {
    this.resolver = resolver;
  }

  async enqueueSync(serverId: string, strategy: SyncStrategy): Promise<string> {
    if (!this.queue) {
      throw new Error("Sync queue not configured");
    }

    log.info({ serverId, strategy }, "Enqueuing sync task");
    return this.queue.enqueue({ serverId, strategy });
  }

  resolveConflict(
    local: Record<string, unknown> | null,
    remote: Record<string, unknown> | null,
    strategy: SyncStrategy
  ): ConflictResolution {
    return this.resolver.resolve(local, remote, strategy);
  }
}

export const syncEngine = new SyncEngine();
