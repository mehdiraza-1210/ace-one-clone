export interface ApiFormResponse {
  ok?: boolean;
  message?: string;
  error?: string;
  leadId?: string;
  emailSent?: boolean;
}

export type SubmitJsonResult = { ok: true; data: ApiFormResponse } | { ok: false; error: string };

/**
 * Shared client helper for submitting validated JSON payloads to internal API routes.
 */
export async function submitJsonForm(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<SubmitJsonResult> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as ApiFormResponse;

    if (!response.ok || data.ok === false) {
      return {
        ok: false,
        error: data.error || "Something went wrong. Please check your details and try again.",
      };
    }

    return { ok: true, data };
  } catch {
    return {
      ok: false,
      error: "Network error while sending your request. Please check your connection and retry.",
    };
  }
}
