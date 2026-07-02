import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { adminInsightsService } from "@/server/admin-insights";

export async function GET() {
  try {
    await requireRole("ADMIN");
    const health = adminInsightsService.getSystemHealth();
    return NextResponse.json({ data: health, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
