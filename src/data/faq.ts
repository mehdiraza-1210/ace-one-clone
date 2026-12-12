// PLACEHOLDER - replace FAQ copy, quote, and default currency ranges before launch.

import type { AccordionItem } from "@/components/ui";

export const FAQ_DATA = {
  eyebrow: "COMMON QUESTIONS",
  heading: "Still deciding?",
  subtext:
    "Clear answers on how we scope, ship, and support high-stakes digital products without agency bloat.",
  ctaLabel: "Get a Free Proposal",
  ctaHref: "#get-proposal",
  phonePrompt: "Prefer a quick call?",
  items: [
    {
      id: "scoping",
      question: "How do you scope projects and prevent surprise cost overruns?",
      answer:
        "Every engagement begins with a concise technical and conversion discovery brief within 24 hours. We define fixed sprint deliverables, acceptance criteria, and clear milestone pricing up front—so you know exact deliverables and budget before writing a single line of code.",
    },
    {
      id: "timeline",
      question: "What does a typical launch timeline look like?",
      answer:
        "High-converting marketing sites and design system refreshes typically ship in 3 to 5 weeks. Full-stack SaaS MVPs, headless commerce builds, and custom AI agent workflows ship in 6 to 10 weeks with weekly staged demos from week one.",
    },
    {
      id: "process",
      question: "How does your team collaborate with our internal stakeholders?",
      answer:
        "You work directly in a shared Slack channel and weekly sprint review with one dedicated senior pod—no account-manager telephone game. Every Friday includes a live staging link, measurable KPI notes, and next week's priorities.",
    },
    {
      id: "post-launch",
      question: "Do you provide post-launch support, optimization, and growth retainers?",
      answer:
        "Yes. Every launch includes a post-release warranty window for bug fixes and telemetry checks. Afterwards, teams can transition into a flexible monthly growth retainer covering CRO testing, SEO sprints, feature releases, and AI workflow tuning.",
    },
    {
      id: "ownership",
      question: "Who owns the source code, design files, and trained workflows?",
      answer:
        "You retain 100% ownership of all custom source code, Figma design systems, documentation, prompts, and cloud accounts upon milestone completion. Zero proprietary lock-in or licensing traps.",
    },
    {
      id: "existing-stack",
      question: "Can you integrate with our existing CRM, ERP, or legacy codebase?",
      answer:
        "Yes. Our engineers regularly ship modular upgrades alongside existing HubSpot, Salesforce, NetSuite, Shopify, Stripe, and PostgreSQL stacks—allowing progressive modernization without disrupting live revenue operations.",
    },
  ] satisfies readonly AccordionItem[],
} as const;

export type BudgetCurrencyCode = "PKR" | "AED" | "USD";

export interface BudgetCurrencyConfig {
  readonly code: BudgetCurrencyCode;
  readonly symbol: string;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly defaultValue: number;
}

export const BUDGET_CURRENCIES: Record<BudgetCurrencyCode, BudgetCurrencyConfig> = {
  PKR: {
    code: "PKR",
    symbol: "PKR ",
    min: 250_000,
    max: 5_000_000,
    step: 50_000,
    defaultValue: 1_000_000,
  },
  AED: {
    code: "AED",
    symbol: "AED ",
    min: 5_000,
    max: 150_000,
    step: 2_500,
    defaultValue: 35_000,
  },
  USD: {
    code: "USD",
    symbol: "$",
    min: 2_000,
    max: 50_000,
    step: 1_000,
    defaultValue: 12_000,
  },
};

export interface CountryCodeOption {
  readonly value: string;
  readonly label: string;
}

export const FINAL_CTA_DATA = {
  scarcityPrefix: "3 project slots left for",
  heading: "Let's build your next growth engine.",
  subtext:
    "Tell us where your product, funnel, or operations need leverage. Within 24 hours we will send a tailored architecture plan, timeline, and fixed estimate.",
  steps: [
    {
      step: "01",
      title: "24-Hour Brief Review",
      detail: "A senior strategist & solutions architect reviews your goals.",
    },
    {
      step: "02",
      title: "30-Min Architecture Call",
      detail: "Walk through scope options, ROI levers, and exact sprint timelines.",
    },
    {
      step: "03",
      title: "Kickoff Within 5 Days",
      detail: "Dedicated design, engineering, and growth pod ready to ship.",
    },
  ] as const,
  testimonial: {
    quote:
      "{{BRAND_NAME}} felt like adding a seasoned internal product and AI growth team overnight—our checkout conversion and lead velocity jumped within the first 30 days.",
    author: "Elena Rostova",
    role: "Chief Digital Officer, Lumina Retail",
  },
  countryCodes: [
    { value: "+92", label: "PK +92" },
    { value: "+971", label: "AE +971" },
    { value: "+1", label: "US/CA +1" },
    { value: "+44", label: "UK +44" },
    { value: "+966", label: "SA +966" },
    { value: "+61", label: "AU +61" },
    { value: "+65", label: "SG +65" },
    { value: "+49", label: "DE +49" },
  ] satisfies readonly CountryCodeOption[],
  notSureServiceOption: {
    value: "not-sure-yet",
    label: "Not sure yet — recommend the best fit",
  },
  form: {
    eyebrow: "CUSTOM PROPOSAL",
    heading: "Request Your Tailored Roadmap",
    subtext: "All fields marked * help us prepare an accurate scope & timeline.",
    submitLabel: "Send Proposal Request",
    privacyNote: "NDA protected. Direct senior response—no pushy SDR scripts.",
    successTitle: "Proposal request validated!",
    successBody:
      "Everything looks complete. Full Supabase persistence and Resend email notifications will be connected in Phase 5/6.",
  },
} as const;
