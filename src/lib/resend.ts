import { Resend } from "resend";

let resendInstance: Resend | null = null;

/**
 * Lazily instantiates the Resend client at runtime so builds succeed without API keys configured.
 */
export function getResendClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured in the environment.");
  }

  if (!resendInstance) {
    resendInstance = new Resend(apiKey);
  }

  return resendInstance;
}
