import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { searchService } from "@/server/search";
import { rateLimit, getRateLimitHeaders, getClientIp } from "@/server/security/rate-limiter";

export async function GET(request: Request) {
  try {
    await requireAuth();

    // Rate limit search: 30 requests per minute
    const ip = getClientIp(request);
    const limit = rateLimit(`search:${ip}`, { windowMs: 60 * 1000, maxRequests: 30 });
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many search requests" },
        { status: 429, headers: getRateLimitHeaders(limit) }
      );
    }

    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "";
    const resources = searchParams.get("resources")?.split(",") as ("users" | "subscriptions" | "audit_logs" | "notifications")[] | undefined;
    const page = Number(searchParams.get("page")) || 1;
    const pageSize = Number(searchParams.get("pageSize")) || 20;

    const result = await searchService.search({ q, resources, page, pageSize });
    return NextResponse.json({ data: result, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
