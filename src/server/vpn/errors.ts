// ════════════════════════════════════════════════════════════════
// VPN ERRORS — Unified Provider Error Model
//
// All provider errors extend VpnProviderError.
// Application code catches VpnProviderError and maps to HTTP.
// ════════════════════════════════════════════════════════════════

export class VpnProviderError extends Error {
  public readonly provider: string;
  public readonly statusCode: number;
  public readonly code: string;

  constructor(message: string, provider: string, statusCode: number, code: string) {
    super(message);
    this.name = "VpnProviderError";
    this.provider = provider;
    this.statusCode = statusCode;
    this.code = code;
  }
}

export class ProviderAuthError extends VpnProviderError {
  constructor(provider: string, message = "Authentication failed with VPN provider") {
    super(message, provider, 401, "PROVIDER_AUTH_ERROR");
    this.name = "ProviderAuthError";
  }
}

export class ProviderNotFoundError extends VpnProviderError {
  constructor(provider: string, resource: string, identifier: string) {
    super(`${resource} "${identifier}" not found on ${provider}`, provider, 404, "PROVIDER_NOT_FOUND");
    this.name = "ProviderNotFoundError";
  }
}

export class ProviderValidationError extends VpnProviderError {
  public readonly details: Record<string, string>[];

  constructor(provider: string, message: string, details: Record<string, string>[] = []) {
    super(message, provider, 422, "PROVIDER_VALIDATION_ERROR");
    this.name = "ProviderValidationError";
    this.details = details;
  }
}

export class ProviderRateLimitError extends VpnProviderError {
  public readonly retryAfter: number;

  constructor(provider: string, retryAfter: number) {
    super(`Rate limited by ${provider}. Retry after ${retryAfter}s`, provider, 429, "PROVIDER_RATE_LIMIT");
    this.name = "ProviderRateLimitError";
    this.retryAfter = retryAfter;
  }
}

export class ProviderNetworkError extends VpnProviderError {
  constructor(provider: string, message = "Network error communicating with VPN provider") {
    super(message, provider, 502, "PROVIDER_NETWORK_ERROR");
    this.name = "ProviderNetworkError";
  }
}

export class ProviderTimeoutError extends VpnProviderError {
  constructor(provider: string, timeoutMs: number) {
    super(`Request to ${provider} timed out after ${timeoutMs}ms`, provider, 504, "PROVIDER_TIMEOUT");
    this.name = "ProviderTimeoutError";
  }
}

export class ProviderCircuitOpenError extends VpnProviderError {
  public readonly cooldownMs: number;

  constructor(provider: string, cooldownMs: number) {
    super(`Circuit breaker open for ${provider}. Retry in ${cooldownMs}ms`, provider, 503, "PROVIDER_CIRCUIT_OPEN");
    this.name = "ProviderCircuitOpenError";
    this.cooldownMs = cooldownMs;
  }
}
