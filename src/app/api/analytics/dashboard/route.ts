import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { analyticsAggregator } from "@/server/analytics";

export async function GET() {
  try {
    await requireAuth();
    const metrics = await analyticsAggregator.getDashboardMetrics();
    return NextResponse.json({ data: metrics, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
