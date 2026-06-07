import { NextResponse } from "next/server";
import { ZodError, type ZodSchema } from "zod";
import type { ApiResult } from "@/lib/types";

/** Build a typed JSON response carrying the standard ApiResult envelope. */
export function apiResponse<TData>(
  result: ApiResult<TData>,
  status: number,
): NextResponse<ApiResult<TData>> {
  return NextResponse.json(result, { status });
}

/** Flatten a ZodError into a `{ field: message }` map for the client. */
export function zodErrorsToMap(error: ZodError): Record<string, string> {
  const map: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!map[key]) map[key] = issue.message;
  }
  return map;
}

/**
 * Parse + validate a request body against a Zod schema.
 * Returns either the typed data or a ready-to-send 422 response.
 */
export async function parseBody<T>(
  request: Request,
  schema: ZodSchema<T>,
): Promise<
  | { success: true; data: T }
  | { success: false; response: NextResponse<ApiResult> }
> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return {
      success: false,
      response: apiResponse(
        { ok: false, message: "Request body must be valid JSON." },
        400,
      ),
    };
  }

  try {
    const data = schema.parse(raw);
    return { success: true, data };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        success: false,
        response: apiResponse(
          {
            ok: false,
            message: "Please correct the highlighted fields and try again.",
            errors: zodErrorsToMap(error),
          },
          422,
        ),
      };
    }
    return {
      success: false,
      response: apiResponse(
        { ok: false, message: "Unable to process the request." },
        400,
      ),
    };
  }
}

/** Simulate realistic network/processing latency for the demo. */
export function simulateLatency(min = 350, max = 900): Promise<void> {
  const ms = Math.floor(min + Math.random() * (max - min));
  return new Promise((resolve) => setTimeout(resolve, ms));
}
