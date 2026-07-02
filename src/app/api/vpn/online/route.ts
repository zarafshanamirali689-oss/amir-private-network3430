import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { vpnService } from "@/server/vpn/service";

export async function GET() {
  try {
    await requireAuth();
    const users = await vpnService.getOnlineUsers();
    return NextResponse.json({ data: users, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
