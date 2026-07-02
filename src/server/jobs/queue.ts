// ════════════════════════════════════════════════════════════════
// JOB QUEUE — Redis-backed or In-Memory Queue
//
// Automatically uses Redis when available, falls back to in-memory.
// Same interface regardless of backend.
// ════════════════════════════════════════════════════════════════

import { redisConnection } from "../redis/client";
import { createChildLogger } from "../logging";
import type { JobName, JobPayload, JobConfig, JobStatus, JobHandler } from "./types";

const log = createChildLogger("jobs:queue");

interface QueuedJob {
  id: string;
  name: JobName;
  payload: unknown;
  config: JobConfig;
  status: JobStatus["status"];
  createdAt: Date;
  attempts: number;
  handler?: JobHandler;
  failedReason?: string;
}

class JobQueueImpl {
  private queue: QueuedJob[] = [];
  private handlers = new Map<string, JobHandler>();
  private processing = false;
  private idCounter = 0;
  private useRedis = false;

  constructor() {
    // Check if Redis is available
    this.checkRedis().catch(() => {});
  }

  private async checkRedis(): Promise<void> {
    try {
      await redisConnection.connect();
      this.useRedis = true;
      log.info("Job queue using Redis backend");
    } catch {
      this.useRedis = false;
      log.info("Job queue using in-memory backend");
    }
  }

  registerHandler<T extends JobName>(name: T, handler: JobHandler<T>): void {
    this.handlers.set(name, handler as JobHandler);
    log.info({ jobName: name }, "Job handler registered");
  }

  async add<T extends JobName>(
    name: T,
    payload: JobPayload[T],
    config: JobConfig = {}
  ): Promise<string> {
    const id = `job_${++this.idCounter}_${Date.now()}`;
    const job: QueuedJob = {
      id,
      name,
      payload,
      config,
      status: config.delay ? "delayed" : "waiting",
      createdAt: new Date(),
      attempts: 0,
      handler: this.handlers.get(name),
    };

    // Try Redis persistence
    if (this.useRedis) {
      try {
        const client = await redisConnection.connect();
        await client.set(`job:${id}`, JSON.stringify(job), "EX", 3600);
        await client.lpush("jobs:waiting", id);
      } catch (err) {
        log.debug({ err }, "Redis job persistence failed, using memory");
      }
    }

    this.queue.push(job);
    log.debug({ jobId: id, jobName: name }, "Job added to queue");

    // Process immediately if no delay
    if (!config.delay) {
      this.processNext();
    } else {
      setTimeout(() => {
        job.status = "waiting";
        this.processNext();
      }, config.delay);
    }

    return id;
  }

  private async processNext(): Promise<void> {
    if (this.processing) return;

    const job = this.queue.find((j) => j.status === "waiting");
    if (!job) return;

    this.processing = true;
    job.status = "active";

    try {
      if (job.handler) {
        await job.handler(job.payload as never);
        job.status = "completed";
        log.debug({ jobId: job.id, jobName: job.name }, "Job completed");
      } else {
        log.warn({ jobId: job.id, jobName: job.name }, "No handler for job");
        job.status = "completed";
      }
    } catch (err) {
      job.attempts++;
      const maxAttempts = job.config.attempts || 3;

      if (job.attempts < maxAttempts) {
        job.status = "waiting";
        log.warn({ jobId: job.id, attempt: job.attempts }, "Job failed, retrying");
      } else {
        job.status = "failed";
        job.failedReason = err instanceof Error ? err.message : String(err);
        log.error({ jobId: job.id, err }, "Job failed permanently");
      }
    } finally {
      this.processing = false;
      // Process next job
      if (this.queue.some((j) => j.status === "waiting")) {
        this.processNext();
      }
    }
  }

  getStatus(jobId: string): JobStatus | undefined {
    const job = this.queue.find((j) => j.id === jobId);
    if (!job) return undefined;

    return {
      id: job.id,
      name: job.name,
      status: job.status,
      data: job.payload,
      createdAt: job.createdAt,
      failedReason: job.failedReason,
    };
  }

  getStats(): { waiting: number; active: number; completed: number; failed: number } {
    return {
      waiting: this.queue.filter((j) => j.status === "waiting").length,
      active: this.queue.filter((j) => j.status === "active").length,
      completed: this.queue.filter((j) => j.status === "completed").length,
      failed: this.queue.filter((j) => j.status === "failed").length,
    };
  }

  clear(): void {
    this.queue = [];
  }
}

export const jobQueue = new JobQueueImpl();
