import type { SocialPlatform } from "@/components/layout/SocialIcons";

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface PhoneContactItem {
  readonly region: string;
  readonly display: string;
  readonly href: string;
}

export interface SocialLinkItem {
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly href: string;
}

export interface AddressInfo {
  readonly label: string;
  readonly lines: readonly string[];
}

export interface NewsletterConfig {
  readonly heading: string;
  readonly description: string;
  readonly placeholder: string;
  readonly buttonLabel: string;
  readonly confirmationMessage: string;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly tagline: string;
  readonly description: string;
  readonly footerBlurb: string;
  readonly email: string;
  readonly primaryPhone: PhoneContactItem;
  readonly phones: readonly PhoneContactItem[];
  readonly whatsapp: {
    readonly number: string;
    readonly defaultMessage: string;
  };
  readonly address: AddressInfo;
  readonly socials: readonly SocialLinkItem[];
  readonly headerNav: readonly NavLinkItem[];
  readonly footerCompanyLinks: readonly NavLinkItem[];
  readonly legalLinks: readonly NavLinkItem[];
  readonly newsletter: NewsletterConfig;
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
  footerBlurb:
    "Independent creative, product engineering, and AI automation partner helping ambitious teams ship faster and convert reliably.",
  email: "hello@example.com",
  primaryPhone: {
    region: "North America",
    display: "+1 (555) 010-2040",
    href: "tel:+15550102040",
  },
  phones: [
    {
      region: "North America",
      display: "+1 (555) 010-2040",
      href: "tel:+15550102040",
    },
    {
      region: "United Kingdom",
      display: "+44 20 7946 0192",
      href: "tel:+442079460192",
    },
    {
      region: "UAE & MENA",
      display: "+971 4 555 0148",
      href: "tel:+97145550148",
    },
    {
      region: "APAC Desk",
      display: "+65 6555 0183",
      href: "tel:+6565550183",
    },
  ],
  whatsapp: {
    number: "15550102040",
    defaultMessage: "Hi {{BRAND_NAME}}, I'd like to discuss a new digital project.",
  },
  address: {
    label: "Global Studio",
    lines: ["420 Innovation Parkway, Suite 900", "Austin, TX 78701, United States"],
  },
  socials: [
    { platform: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
    { platform: "instagram", label: "Instagram", href: "https://instagram.com" },
    { platform: "facebook", label: "Facebook", href: "https://facebook.com" },
    { platform: "youtube", label: "YouTube", href: "https://youtube.com" },
    { platform: "x", label: "X", href: "https://x.com" },
    { platform: "tiktok", label: "TikTok", href: "https://tiktok.com" },
    { platform: "github", label: "GitHub", href: "https://github.com" },
    {
      platform: "google-business",
      label: "Google Business",
      href: "https://business.google.com",
    },
  ],
  headerNav: [
    { label: "Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  footerCompanyLinks: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/about#careers" },
    { label: "Contact", href: "/contact" },
    { label: "Get a proposal", href: "/get-proposal" },
  ],
  legalLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
  ],
  newsletter: {
    heading: "Growth notes, monthly",
    description: "Practical playbooks on conversion design, web engineering, and applied AI.",
    placeholder: "you@company.com",
    buttonLabel: "Subscribe",
    confirmationMessage: "You are on the list — look out for our next monthly dispatch.",
  },
  breakpoints: [360, 768, 1024, 1440],
};

/**
 * Generates an encoded WhatsApp click-to-chat URL using configured studio defaults.
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? SITE_CONFIG.whatsapp.defaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${text}`;
}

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
