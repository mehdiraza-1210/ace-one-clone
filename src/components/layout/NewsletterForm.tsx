"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { SITE_CONFIG } from "@/data/site";

/**
 * Footer newsletter capture form (UI-only in Phase 1; database & Resend wired in Phase 6).
 */
export function NewsletterForm() {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
    setEmail("");
  };

  return (
    <div className="rounded-xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
      <h2 className="font-display text-lg font-bold text-white">
        {SITE_CONFIG.newsletter.heading}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-white/75">
        {SITE_CONFIG.newsletter.description}
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
        <label htmlFor={inputId} className="sr-only">
          Email address for monthly growth notes
        </label>
        <Input
          id={inputId}
          name="newsletterEmail"
          type="email"
          autoComplete="email"
          required
          surface="dark"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (submittedEmail) setSubmittedEmail(null);
          }}
          placeholder={SITE_CONFIG.newsletter.placeholder}
        />

        <Button type="submit" fullWidth size="md" rightIcon={<Send className="size-4" />}>
          {SITE_CONFIG.newsletter.buttonLabel}
        </Button>

        {submittedEmail ? (
          <p
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 rounded-md border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs leading-snug text-emerald-200"
          >
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              {SITE_CONFIG.newsletter.confirmationMessage} ({submittedEmail})
            </span>
          </p>
        ) : null}
      </form>
    </div>
  );
}
