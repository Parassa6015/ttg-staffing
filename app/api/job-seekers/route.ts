import type { NextRequest } from "next/server";
import { candidateSchema } from "@/lib/validation/schemas";
import { db, TransactionError } from "@/lib/db/mock-db";
import {
  apiResponse,
  parseBody,
  simulateLatency,
} from "@/lib/api/server";

export const runtime = "nodejs";

/**
 * POST /api/job-seekers
 * Persists a candidate's resume submission / consultation request atomically.
 */
export async function POST(request: NextRequest) {
  const parsed = await parseBody(request, candidateSchema);
  if (!parsed.success) return parsed.response;

  await simulateLatency();

  try {
    const transactionId = await db.runTransaction((tx) =>
      tx.insert("candidates", { ...parsed.data, status: "new" }),
    );

    return apiResponse(
      {
        ok: true,
        message:
          "You're all set! Your consultation request is in — watch your inbox for confirmation.",
        transactionId,
      },
      201,
    );
  } catch (error) {
    const message =
      error instanceof TransactionError
        ? "We couldn't complete your submission and rolled it back safely. Please try again."
        : "Something went wrong on our end. Please try again.";
    return apiResponse({ ok: false, message }, 500);
  }
}
