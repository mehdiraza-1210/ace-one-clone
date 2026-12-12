"use client";

import { useId, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, CheckCircle2, Lock, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { HERO_DATA } from "@/data/home-top";
import { SERVICES } from "@/data/services";
import { submitJsonForm } from "@/lib/form-submit";
import { heroProposalSchema, type HeroProposalValues } from "@/lib/validations";

const SERVICE_OPTIONS = SERVICES.map((service) => ({
  value: service.slug,
  label: service.title,
}));

/**
 * Glassmorphic 24-hour hero proposal form wired to POST /api/proposal.
 */
export function HeroProposalForm() {
  const honeypotId = useId();
  const [submittedData, setSubmittedData] = useState<HeroProposalValues | null>(null);
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HeroProposalValues>({
    resolver: zodResolver(heroProposalSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: HeroProposalValues) => {
    setSubmitError(null);

    const result = await submitJsonForm("/api/proposal", {
      name: values.name,
      email: values.email,
      phone: values.phone,
      service: values.service,
      message: values.message,
      currency: "USD",
      source: "hero",
      website: values.website ?? "",
    });

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setServerMessage(result.data.message ?? HERO_DATA.proposalCard.successBody);
    setSubmittedData(values);
  };

  const selectedServiceTitle = submittedData
    ? (SERVICES.find((item) => item.slug === submittedData.service)?.title ?? submittedData.service)
    : "";

  return (
    <div
      id="hero-proposal"
      className="scroll-mt-24 rounded-xl border border-white/20 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-2xl sm:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.22em] text-magenta-light uppercase">
            {HERO_DATA.proposalCard.eyebrow}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
            {HERO_DATA.proposalCard.heading}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/75">
            {HERO_DATA.proposalCard.subtext}
          </p>
        </div>
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-magenta-light">
          <Sparkles aria-hidden="true" className="size-4" />
        </span>
      </div>

      {submittedData ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-4 rounded-lg border border-emerald-400/35 bg-emerald-500/15 p-5 text-white"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-emerald-300" />
            <div>
              <h3 className="font-display text-lg font-bold text-white">Proposal request sent</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/85">
                {serverMessage ?? "Our team will follow up within 24 hours."}
              </p>
            </div>
          </div>

          <dl className="grid gap-2 border-t border-white/15 pt-3 text-xs text-white/80">
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Name</dt>
              <dd className="font-semibold text-white">{submittedData.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Service</dt>
              <dd className="font-semibold text-white">{selectedServiceTitle}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Phone / WhatsApp</dt>
              <dd className="font-semibold text-white">{submittedData.phone}</dd>
            </div>
          </dl>

          <Button
            type="button"
            variant="secondary"
            surface="dark"
            size="sm"
            onClick={() => {
              reset();
              setSubmittedData(null);
              setServerMessage(null);
              setSubmitError(null);
            }}
          >
            Submit another brief
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-3.5">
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

          <Input
            label="Full name"
            placeholder="Jordan Rivera"
            autoComplete="name"
            surface="dark"
            required
            error={errors.name?.message}
            {...register("name")}
          />

          <div className="grid gap-3.5 sm:grid-cols-2">
            <Input
              type="email"
              label="Work email"
              placeholder="jordan@company.com"
              autoComplete="email"
              surface="dark"
              required
              error={errors.email?.message}
              {...register("email")}
            />

            <Input
              type="tel"
              label="Phone / WhatsApp"
              placeholder="+1 (555) 010-2040"
              autoComplete="tel"
              surface="dark"
              required
              error={errors.phone?.message}
              {...register("phone")}
            />
          </div>

          <Select
            label="Primary service"
            placeholder="Select a capability..."
            options={SERVICE_OPTIONS}
            surface="dark"
            required
            error={errors.service?.message}
            {...register("service")}
          />

          <Textarea
            label="Project goals"
            placeholder="Share your timeline, targets, or URL..."
            surface="dark"
            rows={3}
            error={errors.message?.message}
            {...register("message")}
          />

          {submitError ? (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-md border border-rose-300/40 bg-rose-500/20 px-3 py-2.5 text-xs font-medium text-rose-100"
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
            className="mt-1"
          >
            {isSubmitting ? "Sending Brief..." : HERO_DATA.proposalCard.submitLabel}
          </Button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-white/70">
            <Lock aria-hidden="true" className="size-3.5 shrink-0 text-magenta-light" />
            <span>{HERO_DATA.proposalCard.privacyNote}</span>
          </p>
        </form>
      )}
    </div>
  );
}
