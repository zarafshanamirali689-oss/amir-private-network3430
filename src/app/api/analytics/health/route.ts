import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { analyticsAggregator } from "@/server/analytics";

export async function GET() {
  try {
    await requireAuth();
    const health = await analyticsAggregator.getHealth();
    return NextResponse.json({ data: health, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
