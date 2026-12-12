// PLACEHOLDER - replace all client names, metrics, copy, and Unsplash media before launch.

export interface CaseStudyItem {
  readonly slug: string;
  readonly clientName: string;
  readonly industry: string;
  readonly metric: string;
  readonly metricLabel: string;
  readonly tags: readonly [string, string, string];
  readonly headline: string;
  readonly summary: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly caseStudyHref: string;
  readonly similarResultsHref: string;
}

export const CASE_STUDIES_DATA = {
  eyebrow: "PROVEN IMPACT",
  heading: "Results we're proud to put our name on.",
  subtext:
    "Explore how {{BRAND_NAME}} pairs brand clarity, custom software engineering, and performance marketing to move bottom-line numbers across industries.",
  sideCta: {
    eyebrow: "NEXT STEP",
    heading: "Want results like these?",
    description:
      "Tell us your growth goal and current bottleneck—we will map a 90-day roadmap in 24 hours.",
    buttonLabel: "Get a Free Proposal",
    href: "/get-proposal",
  },
  items: [
    {
      slug: "northstar-labs",
      clientName: "Northstar Labs",
      industry: "B2B SaaS",
      metric: "+312%",
      metricLabel: "qualified pipeline",
      tags: ["Next.js Platform", "AI Lead Scoring", "Technical SEO"],
      headline: "Rebuilding an enterprise developer platform into a high-velocity pipeline engine",
      summary:
        "Consolidated three fragmented marketing domains onto Next.js, introduced interactive product sandboxes, and wired automated CRM lead enrichment.",
      imageUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "SaaS revenue and pipeline analytics dashboard preview",
      caseStudyHref: "/work/northstar-labs",
      similarResultsHref: "/get-proposal?case=northstar-labs",
    },
    {
      slug: "velora-health",
      clientName: "Velora Health",
      industry: "Digital Health",
      metric: "3.4x",
      metricLabel: "patient bookings",
      tags: ["UX Redesign", "Booking Funnel", "Paid Search"],
      headline: "Cutting telehealth onboarding drop-off in half with mobile-first triage",
      summary:
        "Streamlined a six-step clinic intake into a single guided booking flow with real-time insurance verification and localized search landing pages.",
      imageUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Healthcare booking funnel performance metrics interface",
      caseStudyHref: "/work/velora-health",
      similarResultsHref: "/get-proposal?case=velora-health",
    },
    {
      slug: "kestrel-pay",
      clientName: "Kestrel Pay",
      industry: "Fintech",
      metric: "+240%",
      metricLabel: "merchant activations",
      tags: ["Developer Docs", "Brand System", "Growth Ops"],
      headline: "Accelerating merchant API adoption with interactive onboarding sandboxes",
      summary:
        "Crafted a cohesive fintech design system, live SDK preview docs, and lifecycle automation that cut time-to-first-transaction from 9 days to 36 hours.",
      imageUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Fintech developer API codebase and documentation environment",
      caseStudyHref: "/work/kestrel-pay",
      similarResultsHref: "/get-proposal?case=kestrel-pay",
    },
    {
      slug: "lumina-retail",
      clientName: "Lumina Retail",
      industry: "E-Commerce",
      metric: "4.8x",
      metricLabel: "paid social ROAS",
      tags: ["Headless Store", "Checkout CRO", "Paid Creative"],
      headline: "Scaling a multi-currency headless storefront to sub-second mobile checkout",
      summary:
        "Migrated legacy themes to a composable storefront with one-tap upsells, localized currency switching, and weekly short-form creative testing.",
      imageUrl:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "E-commerce product team reviewing conversion architecture",
      caseStudyHref: "/work/lumina-retail",
      similarResultsHref: "/get-proposal?case=lumina-retail",
    },
    {
      slug: "aether-robotics",
      clientName: "Aether Robotics",
      industry: "Industrial AI",
      metric: "62%",
      metricLabel: "ops hours saved",
      tags: ["AI Automation", "ERP Sync", "Custom Portal"],
      headline: "Automating fleet diagnostics and distributor quoting with custom LLM agents",
      summary:
        "Built an authenticated partner portal connected to live inventory ERP data and an AI agent that generates technical quotes in under 90 seconds.",
      imageUrl:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Automated fleet telemetry and operations reporting charts",
      caseStudyHref: "/work/aether-robotics",
      similarResultsHref: "/get-proposal?case=aether-robotics",
    },
    {
      slug: "cinder-logistics",
      clientName: "Cinder Logistics",
      industry: "Supply Chain",
      metric: "-44%",
      metricLabel: "cost per lead",
      tags: ["CRM Integration", "B2B Demand", "Web Platform"],
      headline: "Turning freight calculators into a self-qualifying enterprise sales channel",
      summary:
        "Launched interactive lane-rate estimators synced straight into HubSpot routing, eliminating manual qualification spreadsheets for regional sales reps.",
      imageUrl:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Engineering squad collaborating on logistics web platform",
      caseStudyHref: "/work/cinder-logistics",
      similarResultsHref: "/get-proposal?case=cinder-logistics",
    },
    {
      slug: "quarry-capital",
      clientName: "Quarry Capital",
      industry: "Financial Advisory",
      metric: "+195%",
      metricLabel: "organic search traffic",
      tags: ["Content Engine", "Brand Identity", "Accessibility"],
      headline: "Modernizing an institutional wealth brand with WCAG AA digital rigor",
      summary:
        "Redesigned the flagship investor portal, refreshed brand guidelines, and structured programmatic market insights for high-intent organic capture.",
      imageUrl:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Advisory leadership team reviewing digital strategy roadmap",
      caseStudyHref: "/work/quarry-capital",
      similarResultsHref: "/get-proposal?case=quarry-capital",
    },
    {
      slug: "solis-energy",
      clientName: "Solis Energy",
      industry: "Clean Tech",
      metric: "2.9x",
      metricLabel: "commercial inquiries",
      tags: ["Interactive UI", "Cloud DevOps", "SEO Growth"],
      headline: "Building a regional commercial solar ROI planner backed by edge compute",
      summary:
        "Engineered an interactive roof-yield modeling experience paired with high-authority local SEO clusters across 14 metropolitan markets.",
      imageUrl:
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Product architecture wireframes and sprint planning board",
      caseStudyHref: "/work/solis-energy",
      similarResultsHref: "/get-proposal?case=solis-energy",
    },
    {
      slug: "veridian-motors",
      clientName: "Veridian Motors",
      industry: "Mobility & EV",
      metric: "+365%",
      metricLabel: "reservation deposits",
      tags: ["3D Configurator", "Launch Film", "Paid Acquisition"],
      headline: "Launching a direct-to-driver EV reservation experience from zero to scale",
      summary:
        "Combined studio launch cinematography, an instant vehicle trim configurator, and full-funnel reservation tracking across paid search and social.",
      imageUrl:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Connected mobility hardware and digital telemetry module",
      caseStudyHref: "/work/veridian-motors",
      similarResultsHref: "/get-proposal?case=veridian-motors",
    },
  ] satisfies readonly CaseStudyItem[],
} as const;
