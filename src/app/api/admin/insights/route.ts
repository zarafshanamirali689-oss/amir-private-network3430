import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { adminInsightsService } from "@/server/admin-insights";

export async function GET(request: Request) {
  try {
    await requireRole("ADMIN");
    const { searchParams } = new URL(request.url);
    const severity = searchParams.get("severity") as "low" | "medium" | "high" | "critical" | undefined;
    const type = searchParams.get("type") || undefined;
    const limit = Number(searchParams.get("limit")) || 50;

    const insights = adminInsightsService.getInsights({ severity, type, limit });
    return NextResponse.json({ data: insights, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
