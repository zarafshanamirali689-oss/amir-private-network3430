import { NextResponse } from "next/server";
import { requireAuth, requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { updateUserSchema } from "@/lib/validators/user";
import { idSchema } from "@/lib/validators/common";
import { userService } from "@/server/services/user.service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    const { id } = await params;
    idSchema.parse(id);
    const user = await userService.getById(id);
    return NextResponse.json({ data: user, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    idSchema.parse(id);
    const body = await request.json();
    const data = updateUserSchema.parse(body);
    const user = await userService.update(id, data);
    return NextResponse.json({ data: user, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    idSchema.parse(id);
    await userService.delete(id);
    return NextResponse.json({ data: null, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
