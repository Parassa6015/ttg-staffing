import type { NextRequest } from "next/server";
import { requestTalentSchema } from "@/lib/validation/schemas";
import { db, TransactionError } from "@/lib/db/mock-db";
import {
  apiResponse,
  parseBody,
  simulateLatency,
} from "@/lib/api/server";

export const runtime = "nodejs";

/**
 * POST /api/employers
 * Records an employer "Request Talent" intake atomically.
 */
export async function POST(request: NextRequest) {
  const parsed = await parseBody(request, requestTalentSchema);
  if (!parsed.success) return parsed.response;

  await simulateLatency();

  try {
    const transactionId = await db.runTransaction((tx) =>
      tx.insert("talentRequests", { ...parsed.data, status: "received" }),
    );

    return apiResponse(
      {
        ok: true,
        message:
          "Your talent request has been received. A TTG recruiter will reach out within one business day.",
        transactionId,
      },
      201,
    );
  } catch (error) {
    const message =
      error instanceof TransactionError
        ? "We couldn't save your request and rolled it back safely. Please try again."
        : "Something went wrong on our end. Please try again.";
    return apiResponse({ ok: false, message }, 500);
  }
}
