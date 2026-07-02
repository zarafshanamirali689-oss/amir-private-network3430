import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { vpnService } from "@/server/vpn/service";

export async function GET() {
  try {
    await requireAuth();
    const health = await vpnService.health();
    return NextResponse.json({ data: health, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
