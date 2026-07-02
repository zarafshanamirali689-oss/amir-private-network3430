import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { networkService } from "@/server/services/network.service";

export async function GET() {
  try {
    await requireAuth();
    const status = await networkService.getStatus();
    return NextResponse.json({ data: status, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
