import type { ApiResponse, PaginatedResponse, PaginationParams } from "@/types";

class ApiError extends Error {
  public readonly status: number;
  public readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message = body?.error || `Request failed with status ${response.status}`;
    const code = body?.code;
    throw new ApiError(message, response.status, code);
  }

  return body as T;
}

function paramsToQuery(params?: Record<string, unknown>): string {
  if (!params) return "";
  const entries = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== null && v !== ""
  );
  return new URLSearchParams(entries.map(([k, v]) => [k, String(v)])).toString();
}

export const api = {
  get: <T>(url: string) => fetchApi<ApiResponse<T>>(url),

  getPaginated: <T>(url: string, params?: PaginationParams) => {
    const query = paramsToQuery(params as Record<string, unknown>);
    const separator = url.includes("?") ? "&" : "?";
    return fetchApi<PaginatedResponse<T>>(query ? `${url}${separator}${query}` : url);
  },

  post: <T>(url: string, data: unknown) =>
    fetchApi<ApiResponse<T>>(url, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  put: <T>(url: string, data: unknown) =>
    fetchApi<ApiResponse<T>>(url, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (url: string) =>
    fetchApi<ApiResponse<null>>(url, { method: "DELETE" }),
};

export { ApiError };
