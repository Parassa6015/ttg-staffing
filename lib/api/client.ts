import type { ApiResult } from "@/lib/types";

/**
 * Thin, typed wrapper around `fetch` for the mock transactional API routes.
 * Centralizing this keeps form components presentation-focused (SRP) and
 * guarantees every caller handles the same `ApiResult` envelope.
 */
export async function postJson<TData = unknown>(
  endpoint: string,
  payload: unknown,
): Promise<ApiResult<TData>> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // The API routes always return an ApiResult body, even on 4xx/5xx.
    const body = (await res.json()) as ApiResult<TData>;
    return body;
  } catch {
    return {
      ok: false,
      message:
        "We couldn't reach the server. Please check your connection and try again.",
    };
  }
}
