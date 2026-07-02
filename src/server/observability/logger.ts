// ════════════════════════════════════════════════════════════════
// OBSERVABILITY LOGGER — Request & Performance Tracking
//
// Logs API requests, tracks performance, and monitors errors.
// Integrates with Event Bus for metrics.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";
import { eventBus } from "../events/bus";

const log = createChildLogger("observability");

class ObservabilityLogger {
  private requestCount = 0;
  private errorCount = 0;
  private totalDuration = 0;

  async logRequest(
    method: string,
    path: string,
    statusCode: number,
    duration: number
  ): Promise<void> {
    this.requestCount++;
    this.totalDuration += duration;

    if (statusCode >= 400) {
      this.errorCount++;
    }

    // Log slow requests
    if (duration > 1000) {
      log.warn({ method, path, statusCode, duration }, "Slow request detected");
    }

    // Emit metric event
    await eventBus.emit("audit.log.created", {
      auditId: "",
      action: "api.request",
      resource: path,
    });
  }

  getMetrics(): {
    requests: number;
    errors: number;
    avgDuration: number;
    errorRate: number;
  } {
    return {
      requests: this.requestCount,
      errors: this.errorCount,
      avgDuration: this.requestCount > 0 ? this.totalDuration / this.requestCount : 0,
      errorRate: this.requestCount > 0 ? (this.errorCount / this.requestCount) * 100 : 0,
    };
  }

  reset(): void {
    this.requestCount = 0;
    this.errorCount = 0;
    this.totalDuration = 0;
  }
}

export const observabilityLogger = new ObservabilityLogger();
