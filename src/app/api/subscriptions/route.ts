import { NextResponse } from "next/server";
import { requireAuth, requireRole } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { subscriptionQuerySchema, createSubscriptionSchema } from "@/lib/validators/subscription";
import { subscriptionService } from "@/server/services/subscription.service";

export async function GET(request: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const params = subscriptionQuerySchema.parse(Object.fromEntries(searchParams));
    const result = await subscriptionService.list(params);
    return NextResponse.json(result);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole("ADMIN");
    const body = await request.json();
    const data = createSubscriptionSchema.parse(body);
    const subscription = await subscriptionService.create(data);
    return NextResponse.json({ data: subscription, success: true }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
