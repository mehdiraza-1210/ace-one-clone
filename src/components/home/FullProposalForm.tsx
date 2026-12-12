"use client";

import { useId, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { BUDGET_CURRENCIES, FINAL_CTA_DATA, type BudgetCurrencyCode } from "@/data/faq";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/cn";
import { submitJsonForm } from "@/lib/form-submit";
import { fullProposalSchema, type FullProposalValues } from "@/lib/validations";

const CURRENCY_CODES: readonly BudgetCurrencyCode[] = ["PKR", "AED", "USD"];

const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => ({ value: service.slug, label: service.title })),
  FINAL_CTA_DATA.notSureServiceOption,
];

function formatBudgetValue(currency: BudgetCurrencyCode, amount: number): string {
  const config = BUDGET_CURRENCIES[currency];
  return `${config.symbol}${amount.toLocaleString("en-US")}`;
}

export interface FullProposalFormProps {
  source?: "final-cta" | "get-proposal";
}

/**
 * Full proposal lead capture form with +92 country code, PKR/AED/USD budget slider, and API persistence.
 */
export function FullProposalForm({ source = "final-cta" }: FullProposalFormProps) {
  const sliderId = useId();
  const honeypotId = useId();
  const [submittedData, setSubmittedData] = useState<FullProposalValues | null>(null);
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FullProposalValues>({
    resolver: zodResolver(fullProposalSchema),
    defaultValues: {
      fullName: "",
      email: "",
      countryCode: "+92",
      phone: "",
      location: "",
      service: "",
      currency: "PKR",
      budgetAmount: BUDGET_CURRENCIES.PKR.defaultValue,
      goals: "",
      website: "",
    },
  });

  const activeCurrency = useWatch({ control, name: "currency" }) ?? "PKR";
  const activeBudget =
    useWatch({ control, name: "budgetAmount" }) ?? BUDGET_CURRENCIES[activeCurrency].defaultValue;
  const currencyConfig = BUDGET_CURRENCIES[activeCurrency];

  const handleCurrencyChange = (nextCurrency: BudgetCurrencyCode) => {
    setValue("currency", nextCurrency, { shouldValidate: true });
    setValue("budgetAmount", BUDGET_CURRENCIES[nextCurrency].defaultValue, {
      shouldValidate: true,
    });
  };

  const onSubmit = async (values: FullProposalValues) => {
    setSubmitError(null);
    const formattedBudget = formatBudgetValue(values.currency, values.budgetAmount);

    const result = await submitJsonForm("/api/proposal", {
      name: values.fullName,
      email: values.email,
      phone: `${values.countryCode} ${values.phone}`,
      city: values.location,
      service: values.service,
      budget: formattedBudget,
      currency: values.currency,
      message: values.goals,
      source,
      website: values.website ?? "",
    });

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }

    setServerMessage(result.data.message ?? FINAL_CTA_DATA.form.successBody);
    setSubmittedData(values);
  };

  const submittedServiceLabel = submittedData
    ? (SERVICE_OPTIONS.find((item) => item.value === submittedData.service)?.label ??
      submittedData.service)
    : "";

  return (
    <div className="rounded-xl border border-border-default bg-surface p-6 text-fg shadow-2xl sm:p-8">
      <div className="mb-6">
        <p className="font-display text-[11px] font-extrabold tracking-[0.22em] text-accent uppercase">
          {FINAL_CTA_DATA.form.eyebrow}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-extrabold text-fg">
          {FINAL_CTA_DATA.form.heading}
        </h3>
        <p className="mt-1 text-sm text-fg-secondary">{FINAL_CTA_DATA.form.subtext}</p>
      </div>

      {submittedData ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col gap-5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success" />
            <div>
              <h4 className="font-display text-lg font-bold text-fg">Proposal request received</h4>
              <p className="mt-1 text-sm leading-relaxed text-fg-secondary">
                {serverMessage ?? "Our team has received your proposal request."}
              </p>
            </div>
          </div>

          <dl className="grid gap-2 border-t border-border-subtle pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-fg-muted">Full name</dt>
              <dd className="font-semibold text-fg">{submittedData.fullName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-fg-muted">WhatsApp / Phone</dt>
              <dd className="font-semibold text-fg">
                {submittedData.countryCode} {submittedData.phone}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-fg-muted">Location</dt>
              <dd className="font-semibold text-fg">{submittedData.location}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-fg-muted">Service</dt>
              <dd className="font-semibold text-fg">{submittedServiceLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-fg-muted">Estimated budget</dt>
              <dd className="font-bold text-accent">
                {formatBudgetValue(submittedData.currency, submittedData.budgetAmount)}
              </dd>
            </div>
          </dl>

          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              reset();
              setSubmittedData(null);
              setServerMessage(null);
              setSubmitError(null);
            }}
          >
            Submit another proposal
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
              placeholder="Amina Tariq"
              autoComplete="name"
              required
              error={errors.fullName?.message}
              {...register("fullName")}
            />

            <Input
              type="email"
              label="Work email"
              placeholder="amina@company.com"
              autoComplete="email"
              required
              error={errors.email?.message}
              {...register("email")}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <Select
                label="Country code"
                options={FINAL_CTA_DATA.countryCodes}
                required
                error={errors.countryCode?.message}
                {...register("countryCode")}
              />
            </div>

            <div className="sm:col-span-7">
              <Input
                type="tel"
                label="Phone (WhatsApp)"
                placeholder="300 1234567"
                autoComplete="tel-national"
                required
                error={errors.phone?.message}
                {...register("phone")}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="City & Country"
              placeholder="Lahore, Pakistan"
              autoComplete="address-level2"
              required
              error={errors.location?.message}
              {...register("location")}
            />

            <Select
              label="Service"
              placeholder="Choose a discipline..."
              options={SERVICE_OPTIONS}
              required
              error={errors.service?.message}
              {...register("service")}
            />
          </div>

          {/* Currency Toggle + Budget Range Slider */}
          <div className="rounded-lg border border-border-default bg-lavender/65 p-4 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <label htmlFor={sliderId} className="text-sm font-semibold text-fg">
                  Estimated Budget
                  <span aria-hidden="true" className="ml-1 text-accent">
                    *
                  </span>
                </label>
                <p className="font-display text-xl font-extrabold text-accent tabular-nums">
                  {formatBudgetValue(activeCurrency, activeBudget)}
                </p>
              </div>

              <div
                role="group"
                aria-label="Budget currency"
                className="inline-flex rounded-md border border-border-default bg-surface p-1"
              >
                {CURRENCY_CODES.map((code) => {
                  const selected = code === activeCurrency;
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleCurrencyChange(code)}
                      className={cn(
                        "min-h-8 rounded-sm px-3 py-1 font-display text-xs font-bold transition-colors motion-reduce:transition-none",
                        selected
                          ? "bg-brand-gradient text-white shadow-sm"
                          : "text-fg-secondary hover:text-fg"
                      )}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>
            </div>

            <input
              id={sliderId}
              type="range"
              min={currencyConfig.min}
              max={currencyConfig.max}
              step={currencyConfig.step}
              value={activeBudget}
              aria-valuetext={formatBudgetValue(activeCurrency, activeBudget)}
              onChange={(event) =>
                setValue("budgetAmount", Number(event.target.value), { shouldValidate: true })
              }
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-border-default accent-magenta"
            />

            <div className="mt-2 flex justify-between text-xs font-medium text-fg-muted tabular-nums">
              <span>{formatBudgetValue(activeCurrency, currencyConfig.min)}</span>
              <span>{formatBudgetValue(activeCurrency, currencyConfig.max)}+</span>
            </div>
          </div>

          <Textarea
            label="Project goals & context"
            placeholder="Tell us what you are launching, key metrics, or target go-live date..."
            rows={3}
            error={errors.goals?.message}
            {...register("goals")}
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
            {isSubmitting ? "Submitting Request..." : FINAL_CTA_DATA.form.submitLabel}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-fg-muted">
            <Lock aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
            <span>{FINAL_CTA_DATA.form.privacyNote}</span>
          </p>
        </form>
      )}
    </div>
  );
}
