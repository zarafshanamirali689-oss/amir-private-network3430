import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AppError } from "./http-errors";

export function handleApiError(error: unknown): NextResponse {
  // Zod validation errors
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        data: null,
        success: false,
        error: "Validation failed",
        code: "VALIDATION_ERROR",
        details: error.issues.map((e) => ({
          path: e.path.join("."),
          message: e.message,
        })),
      },
      { status: 422 }
    );
  }

  // Application errors
  if (error instanceof AppError) {
    const body: Record<string, unknown> = {
      data: null,
      success: false,
      error: error.message,
      code: error.code,
    };

    if (error instanceof AppError && "details" in error) {
      body.details = (error as { details: unknown }).details;
    }

    return NextResponse.json(body, { status: error.statusCode });
  }

  // Unknown errors — never leak internals
  console.error("[API Error]", error);
  return NextResponse.json(
    {
      data: null,
      success: false,
      error: "Internal server error",
      code: "INTERNAL_ERROR",
    },
    { status: 500 }
  );
}
