import { NextResponse } from "next/server";
import { requireAuth, requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { userQuerySchema, createUserSchema } from "@/lib/validators/user";
import { userService } from "@/server/services/user.service";

export async function GET(request: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const params = userQuerySchema.parse(Object.fromEntries(searchParams));
    const result = await userService.list(params);
    return NextResponse.json(result);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole("ADMIN");
    const body = await request.json();
    const data = createUserSchema.parse(body);
    const user = await userService.create(data);
    return NextResponse.json({ data: user, success: true }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
