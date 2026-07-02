import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { auditService } from "@/server/audit/service";

export async function GET(request: Request) {
  try {
    await requireRole("ADMIN");
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page")) || 1;
    const pageSize = Number(searchParams.get("pageSize")) || 20;
    const userId = searchParams.get("userId") || undefined;
    const action = searchParams.get("action") || undefined;
    const resource = searchParams.get("resource") || undefined;
    const startDate = searchParams.get("startDate") ? new Date(searchParams.get("startDate")!) : undefined;
    const endDate = searchParams.get("endDate") ? new Date(searchParams.get("endDate")!) : undefined;

    const result = await auditService.list({
      page,
      pageSize,
      userId,
      action,
      resource,
      startDate,
      endDate,
    });

    return NextResponse.json({ data: result.data, success: true, total: result.total, page: result.page, pageSize: result.pageSize, totalPages: result.totalPages });
  } catch (error) {
    return handleApiError(error);
  }
}
