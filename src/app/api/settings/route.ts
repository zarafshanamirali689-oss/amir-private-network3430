import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { settingsService } from "@/server/settings/service";
import type { SettingsCategory } from "@/server/settings/types";

export async function GET() {
  try {
    const settings = await settingsService.getAll();
    return NextResponse.json({ data: settings, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request) {
  try {
    await requireRole("ADMIN");
    const body = await request.json();
    const { category, data } = body as { category: SettingsCategory; data: Record<string, unknown> };

    if (!category || !data) {
      return NextResponse.json(
        { error: "Category and data are required", code: "VALIDATION_ERROR" },
        { status: 422 }
      );
    }

    await settingsService.setMany(category, data);
    return NextResponse.json({ data: null, success: true, message: "Settings updated" });
  } catch (error) {
    return handleApiError(error);
  }
}
