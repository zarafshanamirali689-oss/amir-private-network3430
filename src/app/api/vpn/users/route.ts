import { NextResponse } from "next/server";
import { requireAuth, requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { vpnService } from "@/server/vpn/service";
import { paginationSchema } from "@/lib/validators/common";

export async function GET(request: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const params = paginationSchema.parse(Object.fromEntries(searchParams));
    const result = await vpnService.getUsers(params);
    return NextResponse.json({ data: result.data, success: true, total: result.total, page: result.page, pageSize: result.pageSize, totalPages: result.totalPages });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole("ADMIN");
    const body = await request.json();
    const user = await vpnService.createUser(body, request);
    return NextResponse.json({ data: user, success: true }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
