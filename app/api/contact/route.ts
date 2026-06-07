import type { NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation/schemas";
import { db, TransactionError } from "@/lib/db/mock-db";
import {
  apiResponse,
  parseBody,
  simulateLatency,
} from "@/lib/api/server";

export const runtime = "nodejs";

/**
 * POST /api/contact
 * Persists a contact request through the ACID mock transaction layer.
 * Returns 201 on commit, 422 on validation failure, 500 on rollback.
 */
export async function POST(request: NextRequest) {
  const parsed = await parseBody(request, contactSchema);
  if (!parsed.success) return parsed.response;

  await simulateLatency();

  try {
    const transactionId = await db.runTransaction((tx) =>
      tx.insert("contacts", { ...parsed.data, source: "contact-page" }),
    );

    return apiResponse(
      {
        ok: true,
        message:
          "Thanks for reaching out! Your message is in — we'll be in touch shortly.",
        transactionId,
      },
      201,
    );
  } catch (error) {
    const message =
      error instanceof TransactionError
        ? "We hit a snag saving your message and safely rolled it back. Please try again."
        : "Something went wrong on our end. Please try again.";
    return apiResponse({ ok: false, message }, 500);
  }
}
