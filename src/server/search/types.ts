// ════════════════════════════════════════════════════════════════
// SEARCH TYPES — Search System Type Definitions
// ════════════════════════════════════════════════════════════════

export type SearchableResource = "users" | "subscriptions" | "vpn_nodes" | "audit_logs" | "notifications";

export interface SearchQuery {
  q: string;
  resources?: SearchableResource[];
  filters?: SearchFilters;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface SearchFilters {
  dateFrom?: Date;
  dateTo?: Date;
  status?: string;
  role?: string;
  type?: string;
}

export interface SearchResult<T = unknown> {
  resource: SearchableResource;
  items: T[];
  total: number;
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  total: number;
  page: number;
  pageSize: number;
  tookMs: number;
}
