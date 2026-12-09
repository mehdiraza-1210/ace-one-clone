export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly tagline: string;
  readonly description: string;
  readonly email: string;
  readonly navLinks: readonly NavLinkItem[];
  readonly breakpoints: readonly [360, 768, 1024, 1440];
}

export interface ColorSwatchItem {
  readonly token: string;
  readonly label: string;
  readonly role: string;
  readonly swatchClass: string;
}

export interface SelectOptionItem {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface AccordionPreviewItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: "{{BRAND_NAME}}",
  tagline: "Creative, Digital & AI Product Engineering Studio",
  description:
    "{{BRAND_NAME}} helps high-growth teams design flagship digital products, performance marketing systems, and production AI workflows.",
  email: "hello@example.com",
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Foundation", href: "#foundation" },
    { label: "FAQ", href: "#faq" },
    { label: "Proposal", href: "#proposal" },
  ],
  breakpoints: [360, 768, 1024, 1440],
};

export const DESIGN_SYSTEM_PREVIEW = {
  eyebrow: "Phase 0 • Design System & UI Foundation",
  headingPrefix: "Built for speed, clarity, and ",
  headingAccent: "measurable conversion.",
  subtitle:
    "{{BRAND_NAME}} pairs high-craft product design with full-stack engineering and applied AI automation. This Phase 0 shell establishes our typography, adaptive light/dark palette, and WCAG AA primitives.",
  primaryCta: "Explore Primitives",
  secondaryCta: "Inspect FAQ",
  ghostCta: "View Tokens",
  metrics: [
    { value: "4", label: "Core Breakpoints (360–1440px)" },
    { value: "8", label: "Accessible UI Primitives" },
    { value: "AA", label: "Light & Dark Contrast Target" },
    { value: "100%", label: "Server-First Architecture" },
  ],
  swatches: [
    {
      token: "--color-accent",
      label: "Primary Accent",
      role: "CTAs, active states, eyebrow labels",
      swatchClass: "bg-accent",
    },
    {
      token: "--color-page",
      label: "Page Canvas",
      role: "Adaptive light/dark background",
      swatchClass: "bg-page border border-border-default",
    },
    {
      token: "--color-lavender",
      label: "Lavender Surface",
      role: "Alternating section container",
      swatchClass: "bg-lavender border border-border-default",
    },
    {
      token: "--color-surface",
      label: "Card Surface",
      role: "Elevated panels & form wrappers",
      swatchClass: "bg-surface border border-border-default",
    },
    {
      token: "--brand-navy",
      label: "Brand Navy",
      role: "Dark feature cards & deep ink",
      swatchClass: "bg-navy",
    },
    {
      token: "--brand-plum",
      label: "Brand Plum",
      role: "Gradient depth & elevation shadows",
      swatchClass: "bg-plum",
    },
  ] satisfies readonly ColorSwatchItem[],
  serviceOptions: [
    { value: "web-engineering", label: "Web Platforms & Next.js Engineering" },
    { value: "ai-automation", label: "AI Agents & Workflow Automation" },
    { value: "brand-ux", label: "Brand Identity & UI/UX Systems" },
    { value: "growth-seo", label: "Technical SEO & Performance Growth" },
    { value: "custom-saas", label: "Custom SaaS & Internal Portals" },
  ] satisfies readonly SelectOptionItem[],
  faqItems: [
    {
      id: "phase-0-stack",
      question: "How is the application structured in Phase 0?",
      answer:
        "Phase 0 establishes a Next.js 15 App Router codebase with strict TypeScript, Tailwind CSS v4 @theme inline design tokens, Framer Motion reduced-motion orchestration, Prisma schema scaffolding for Supabase PostgreSQL, and a lazy Resend email client.",
    },
    {
      id: "light-dark-tokens",
      question: "How do light and dark color schemes work across sections?",
      answer:
        "Semantic CSS custom properties in globals.css adapt automatically via @media (prefers-color-scheme: dark), while brand-tinted dark hero and gradient surfaces preserve high-contrast foreground legibility in both modes.",
    },
    {
      id: "server-vs-client",
      question: "Which components run as Client Components vs. Server Components?",
      answer:
        "Pages, layouts, typography, containers, sections, badges, buttons, and static form inputs render as React Server Components by default. Only interactive primitives requiring state or motion hooks—such as Accordion and MotionProvider—opt into 'use client'.",
    },
    {
      id: "motion-accessibility",
      question: "How are reduced motion and WCAG AA accessibility enforced?",
      answer:
        "A root MotionConfig sets reducedMotion='user', Accordion checks useReducedMotion() to eliminate collapse animations when requested, globals.css resets CSS transitions under prefers-reduced-motion, and every control defines accessible focus-visible outlines and ARIA relationships.",
    },
  ] satisfies readonly AccordionPreviewItem[],
} as const;
