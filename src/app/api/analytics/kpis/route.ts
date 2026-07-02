import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { analyticsAggregator } from "@/server/analytics";

export async function GET() {
  try {
    await requireAuth();
    const kpis = await analyticsAggregator.getKpis();
    return NextResponse.json({ data: kpis, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
