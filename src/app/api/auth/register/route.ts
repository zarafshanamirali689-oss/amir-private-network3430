import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/errors/error-handler";
import { registerSchema } from "@/lib/validators/auth";
import { userService } from "@/server/services/user.service";
import { rateLimit, getRateLimitHeaders, getClientIp } from "@/server/security/rate-limiter";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = rateLimit(`register:${ip}`, { windowMs: 60 * 60 * 1000, maxRequests: 5 });

    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many registration attempts. Please try again later." },
        { status: 429, headers: getRateLimitHeaders(limit) }
      );
    }

    const body = await request.json();
    const data = registerSchema.parse(body);
    const user = await userService.create({
      username: data.username,
      password: data.password,
      role: "VIEWER",
    });
    return NextResponse.json({ data: user, success: true }, { status: 201, headers: getRateLimitHeaders(limit) });
  } catch (error) {
    return handleApiError(error);
  }
}
