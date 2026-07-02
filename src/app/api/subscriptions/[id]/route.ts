import { NextResponse } from "next/server";
import { requireAuth, requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { updateSubscriptionSchema } from "@/lib/validators/subscription";
import { idSchema } from "@/lib/validators/common";
import { subscriptionService } from "@/server/services/subscription.service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    const { id } = await params;
    idSchema.parse(id);
    const subscription = await subscriptionService.getById(id);
    return NextResponse.json({ data: subscription, success: true });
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
    const data = updateSubscriptionSchema.parse(body);
    const subscription = await subscriptionService.update(id, data);
    return NextResponse.json({ data: subscription, success: true });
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
    await subscriptionService.delete(id);
    return NextResponse.json({ data: null, success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
