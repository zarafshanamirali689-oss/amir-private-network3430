// ════════════════════════════════════════════════════════════════
// SERVER INDEX — Application Bootstrap
//
// Initializes all systems in correct order.
// Called once at application startup.
// ════════════════════════════════════════════════════════════════

import { registerAllJobHandlers } from "./jobs";
import { setupEventIntegrations } from "./events/integrations";
import { initMetricsPipeline } from "./metrics/pipeline";
import { adminInsightsService } from "./admin-insights/service";
import { createChildLogger } from "./logging";

const log = createChildLogger("server");

let initialized = false;

export function initializeServer(): void {
  if (initialized) {
    log.debug("Server already initialized");
    return;
  }

  log.info("Initializing server systems");

  // 1. Register job handlers
  registerAllJobHandlers();

  // 2. Wire event integrations
  setupEventIntegrations();

  // 3. Initialize metrics pipeline
  initMetricsPipeline();

  // 4. Initialize admin insights
  adminInsightsService.init();

  initialized = true;
  log.info("Server systems initialized");
}
