"use client";

import { useId, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { SERVICES } from "@/data/services";
import { submitJsonForm } from "@/lib/form-submit";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";

const CONTACT_TOPIC_OPTIONS = [
  ...SERVICES.map((service) => ({ value: service.slug, label: service.title })),
  { value: "general-inquiry", label: "General Inquiry / Partnership" },
];

/**
 * Contact page intake form backed by POST /api/proposal (source: "contact").
 */
export function ContactForm() {
  const honeypotId = useId();
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      city: "",
      service: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError(null);

    const result = await submitJsonForm("/api/proposal", {
      name: values.name,
      email: values.email,
      phone: values.phone,
      city: values.city,
      service: values.service,
      message: values.message,
      currency: "USD",
      source: "contact",
      website: values.website ?? "",
    });

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setServerMessage(result.data.message ?? "Your message has been sent to our studio.");
    setSubmittedData(values);
  };

  return (
    <div className="rounded-xl border border-border-default bg-surface p-6 shadow-card sm:p-8">
      <div className="mb-6">
        <p className="font-display text-[11px] font-extrabold tracking-[0.22em] text-accent uppercase">
          Send a Message
        </p>
        <h2 className="mt-1.5 font-display text-2xl font-extrabold text-fg">
          Tell us how we can help
        </h2>
        <p className="mt-1 text-sm text-fg-secondary">
          Our regional directors reply within one business day.
        </p>
      </div>

      {submittedData ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success" />
            <div>
              <h3 className="font-display text-lg font-bold text-fg">Message received</h3>
              <p className="mt-1 text-sm leading-relaxed text-fg-secondary">{serverMessage}</p>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              reset();
              setSubmittedData(null);
              setServerMessage(null);
              setSubmitError(null);
            }}
          >
            Send another message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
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

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full name"
              placeholder="Samira Khan"
              autoComplete="name"
              required
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              type="email"
              label="Work email"
              placeholder="samira@company.com"
              autoComplete="email"
              required
              error={errors.email?.message}
              {...register("email")}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              type="tel"
              label="Phone / WhatsApp"
              placeholder="+92 300 1234567"
              autoComplete="tel"
              required
              error={errors.phone?.message}
              {...register("phone")}
            />
            <Input
              label="City & Country"
              placeholder="Dubai, UAE"
              autoComplete="address-level2"
              error={errors.city?.message}
              {...register("city")}
            />
          </div>

          <Select
            label="Topic or service"
            placeholder="Select an area..."
            options={CONTACT_TOPIC_OPTIONS}
            required
            error={errors.service?.message}
            {...register("service")}
          />

          <Textarea
            label="How can we help?"
            placeholder="Share context on your project, partnership, or timeline..."
            required
            rows={4}
            error={errors.message?.message}
            {...register("message")}
          />

          {submitError ? (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-md border border-danger/35 bg-danger/10 px-3.5 py-2.5 text-xs font-medium text-danger"
            >
              <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <span>{submitError}</span>
            </p>
          ) : null}

          <Button
            type="submit"
            fullWidth
            size="lg"
            isLoading={isSubmitting}
            rightIcon={<ArrowRight className="size-4" />}
          >
            {isSubmitting ? "Sending Message..." : "Send Message"}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-fg-muted">
            <Lock aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
            <span>Confidential inquiry. Never shared with third parties.</span>
          </p>
        </form>
      )}
    </div>
  );
}
