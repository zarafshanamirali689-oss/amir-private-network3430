import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { vpnService } from "@/server/vpn/service";

export async function POST() {
  try {
    await requireRole("ADMIN");
    const result = await vpnService.syncNow();
    return NextResponse.json({ data: result, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
