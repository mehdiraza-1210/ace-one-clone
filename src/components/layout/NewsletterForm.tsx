"use client";

import { useId, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button, Input } from "@/components/ui";
import { SITE_CONFIG } from "@/data/site";
import { submitJsonForm } from "@/lib/form-submit";
import { newsletterSchema, type NewsletterValues } from "@/lib/validations";

/**
 * Footer newsletter capture form wired to POST /api/newsletter.
 */
export function NewsletterForm() {
  const inputId = useId();
  const honeypotId = useId();
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
      website: "",
    },
  });

  const onSubmit = async (values: NewsletterValues) => {
    setSubmitError(null);
    setSubscribedEmail(null);

    const result = await submitJsonForm("/api/newsletter", {
      email: values.email,
      website: values.website ?? "",
    });

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setSubscribedEmail(values.email.trim());
    setServerMessage(result.data.message ?? SITE_CONFIG.newsletter.confirmationMessage);
    reset();
  };

  return (
    <div className="rounded-xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
      <h2 className="font-display text-lg font-bold text-white">
        {SITE_CONFIG.newsletter.heading}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-white/75">
        {SITE_CONFIG.newsletter.description}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 flex flex-col gap-3">
        {/* Honeypot field for bot filtering */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor={honeypotId}>Website</label>
          <input
            id={honeypotId}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <label htmlFor={inputId} className="sr-only">
          Email address for monthly growth notes
        </label>
        <Input
          id={inputId}
          type="email"
          autoComplete="email"
          required
          surface="dark"
          placeholder={SITE_CONFIG.newsletter.placeholder}
          error={errors.email?.message}
          {...register("email")}
        />

        <Button
          type="submit"
          fullWidth
          size="md"
          isLoading={isSubmitting}
          rightIcon={<Send className="size-4" />}
        >
          {isSubmitting ? "Subscribing..." : SITE_CONFIG.newsletter.buttonLabel}
        </Button>

        {submitError ? (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-md border border-rose-300/40 bg-rose-500/20 px-3 py-2 text-xs leading-snug text-rose-100"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>{submitError}</span>
          </p>
        ) : null}

        {subscribedEmail ? (
          <p
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 rounded-md border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs leading-snug text-emerald-200"
          >
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              {serverMessage} ({subscribedEmail})
            </span>
          </p>
        ) : null}
      </form>
    </div>
  );
}
