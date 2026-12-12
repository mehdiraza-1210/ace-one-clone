import type { ServiceIconKey } from "./services";

export interface InlineServiceLink {
  readonly label: string;
  readonly href: string;
}

export interface TrustMetricItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly icon: "star" | "users" | "briefcase" | "clock" | "shield";
}

export interface HeroData {
  readonly eyebrow: string;
  readonly headlinePrefix: string;
  readonly headlineAccent: string;
  readonly subtext: string;
  readonly weRunLabel: string;
  readonly inlineServices: readonly InlineServiceLink[];
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly secondaryCta: { readonly label: string };
  readonly showreelModal: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly highlights: readonly { readonly metric: string; readonly label: string }[];
    readonly primaryHref: string;
    readonly primaryLabel: string;
    readonly secondaryHref: string;
    readonly secondaryLabel: string;
  };
  readonly video: {
    readonly poster: string;
    readonly src: string;
  };
  readonly proposalCard: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subtext: string;
    readonly submitLabel: string;
    readonly privacyNote: string;
    readonly successTitle: string;
    readonly successBody: string;
  };
  readonly trustRow: readonly TrustMetricItem[];
}

export const HERO_DATA: HeroData = {
  eyebrow: "Creative • Digital • AI Agency",
  headlinePrefix: "We engineer digital growth engines that ",
  headlineAccent: "turn attention into revenue.",
  subtext:
    "{{BRAND_NAME}} unifies brand storytelling, high-converting web platforms, performance acquisition, and custom AI automation under one senior product team.",
  weRunLabel: "We run:",
  inlineServices: [
    { label: "Web Development", href: "/services/web-development" },
    { label: "AI Automation", href: "/services/ai-automation" },
    { label: "SEO & Digital Marketing", href: "/services/seo-digital-marketing" },
    { label: "CRM & ERP Systems", href: "/services/crm-erp-systems" },
    { label: "SaaS Development", href: "/services/saas-development" },
  ],
  primaryCta: {
    label: "Get a Free Proposal",
    href: "#hero-proposal",
  },
  secondaryCta: {
    label: "Watch Our Work",
  },
  showreelModal: {
    eyebrow: "Agency Showreel • 2026",
    title: "How {{BRAND_NAME}} ships flagship web, growth & AI systems",
    description:
      "A concise walkthrough of our design sprints, Next.js storefront launches, and autonomous CRM workflows across SaaS, commerce, and enterprise teams.",
    highlights: [
      { metric: "3.2x", label: "Average checkout & funnel conversion lift" },
      { metric: "<0.8s", label: "Median Core Web Vitals LCP across launches" },
      { metric: "62%", label: "Manual ops workload automated with AI" },
    ],
    primaryHref: "/work",
    primaryLabel: "Explore Case Studies",
    secondaryHref: "/get-proposal",
    secondaryLabel: "Request Full Walkthrough",
  },
  video: {
    poster: "/images/hero-poster.svg",
    src: process.env.NEXT_PUBLIC_HERO_VIDEO_URL ?? "",
  },
  proposalCard: {
    eyebrow: "24-Hour Turnaround",
    heading: "Get Your Free Proposal in 24 Hours",
    subtext: "Share your priority channel and timeline—get a tailored roadmap and scope estimate.",
    submitLabel: "Get My Free Proposal",
    privacyNote: "Protected by NDA by default. Zero spam—ever.",
    successTitle: "Brief validated & queued",
    successBody:
      "Thanks! Your project brief passed client validation. Full CRM and email submission is scheduled for Phase 5/6.",
  },
  trustRow: [
    { id: "rating", value: "4.9", label: "Google Rating", icon: "star" },
    { id: "clients", value: "120+", label: "Clients Served", icon: "users" },
    { id: "projects", value: "150+", label: "Projects Delivered", icon: "briefcase" },
    { id: "years", value: "18+", label: "Years Experience", icon: "clock" },
    { id: "partner", value: "Google Certified", label: "Partner", icon: "shield" },
  ],
};

export type ClientGlyph = "orbit" | "prism" | "pulse" | "grid" | "hex" | "wave" | "spark" | "arch";

export interface ClientLogoItem {
  readonly id: string;
  readonly name: string;
  readonly accentColor: string;
  readonly glyph: ClientGlyph;
}

export const CLIENT_LOGOS_DATA = {
  eyebrow: "TRUSTED BY INDUSTRY LEADERS",
  logos: [
    { id: "northstar", name: "Northstar Labs", accentColor: "#BE1960", glyph: "spark" },
    { id: "velora", name: "Velora Health", accentColor: "#0EA5E9", glyph: "pulse" },
    { id: "kestrel", name: "Kestrel Pay", accentColor: "#7B1FA2", glyph: "prism" },
    { id: "stratos", name: "Stratos Cloud", accentColor: "#2563EB", glyph: "orbit" },
    { id: "lumina", name: "Lumina Retail", accentColor: "#EC4899", glyph: "grid" },
    { id: "aether", name: "Aether Robotics", accentColor: "#06B6D4", glyph: "hex" },
    { id: "cinder", name: "Cinder Logistics", accentColor: "#F97316", glyph: "arch" },
    { id: "helix", name: "Helix Bio", accentColor: "#10B981", glyph: "wave" },
    { id: "monolith", name: "Monolith Studio", accentColor: "#6366F1", glyph: "grid" },
    { id: "quarry", name: "Quarry Capital", accentColor: "#8B5CF6", glyph: "prism" },
    { id: "solis", name: "Solis Energy", accentColor: "#F59E0B", glyph: "spark" },
    { id: "veridian", name: "Veridian Motors", accentColor: "#14B8A6", glyph: "arch" },
    { id: "pulsegrid", name: "PulseGrid AI", accentColor: "#BE1960", glyph: "pulse" },
    { id: "arbor", name: "Arbor Commerce", accentColor: "#22C55E", glyph: "hex" },
    { id: "meridian", name: "Meridian Bank", accentColor: "#3B82F6", glyph: "orbit" },
    { id: "cascade", name: "Cascade Med", accentColor: "#0284C7", glyph: "wave" },
    { id: "cobalt", name: "Cobalt Mobility", accentColor: "#4F46E5", glyph: "arch" },
    { id: "foundry", name: "Foundry Legal", accentColor: "#9333EA", glyph: "grid" },
    { id: "vantage", name: "Vantage Aero", accentColor: "#E11D48", glyph: "spark" },
  ] satisfies readonly ClientLogoItem[],
} as const;

export interface CountStatItem {
  readonly id: string;
  readonly target: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly formatCommas?: boolean;
  readonly label: string;
  readonly detail: string;
}

export const OUTCOMES_DATA = {
  eyebrow: "BY THE NUMBERS",
  heading: "Compounding digital outcomes backed by senior execution.",
  subtext:
    "Every sprint pairs creative craft with telemetry—turning brand equity, traffic, and automation into verifiable ROI.",
  featuredBadge: "EST. 2008",
  featuredStat: {
    id: "years",
    target: 18,
    suffix: "+",
    label: "Years Building Digital Leaders",
    detail: "Cross-functional product, growth, and AI teams",
  } satisfies CountStatItem,
  stats: [
    {
      id: "brands",
      target: 500,
      suffix: "+",
      label: "Global Brands Scaled",
      detail: "Across B2B SaaS, retail & fintech",
    },
    {
      id: "specialists",
      target: 50,
      suffix: "+",
      label: "Senior Specialists",
      detail: "Designers, engineers & growth leads",
    },
    {
      id: "ad-spend",
      target: 3,
      prefix: "$",
      suffix: "M+",
      label: "Ad Spend Managed",
      detail: "Full-funnel paid acquisition budgets",
    },
    {
      id: "projects",
      target: 3500,
      suffix: "+",
      formatCommas: true,
      label: "Projects Delivered",
      detail: "Websites, apps, ERPs & AI workflows",
    },
  ] satisfies readonly CountStatItem[],
} as const;

export interface TimelineStep {
  readonly step: string;
  readonly label: string;
  readonly detail: string;
}

export interface BentoServiceCard {
  readonly slug: string;
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly metric: string;
  readonly metricLabel: string;
  readonly href: string;
  readonly icon: ServiceIconKey;
  readonly tone: "dark" | "light" | "accent";
  readonly colSpanClass: string;
  readonly timeline?: {
    readonly title: string;
    readonly steps: readonly TimelineStep[];
  };
}

export const BENTO_SERVICES_DATA = {
  eyebrow: "CORE CAPABILITIES",
  heading: "Everything you need to grow, under one roof.",
  subtext:
    "Integrated multidisciplinary squads that eliminate agency handoff delays between brand, code, acquisition, and automation.",
  viewAllLabel: "View all services",
  viewAllHref: "/services",
  cards: [
    {
      slug: "ai-automation",
      category: "AI & Cloud",
      title: "AI Automation & Agents",
      description:
        "Autonomous lead qualification, internal knowledge copilots, and multi-system agent pipelines built for production reliability.",
      metric: "62%",
      metricLabel: "manual workflows automated",
      href: "/services/ai-automation",
      icon: "bot",
      tone: "dark",
      colSpanClass: "lg:col-span-7",
      timeline: {
        title: "Live Agent Pipeline",
        steps: [
          { step: "01", label: "Ingest", detail: "Capture inbound lead context" },
          { step: "02", label: "AI Triage", detail: "Score intent & enrich CRM" },
          { step: "03", label: "Route", detail: "Assign rep & draft reply" },
          { step: "04", label: "24/7 Run", detail: "99.98% monitored uptime" },
        ],
      },
    },
    {
      slug: "web-development",
      category: "Engineering",
      title: "Web Development",
      description:
        "Next.js marketing architectures, headless CMS platforms, and interactive experiences tuned for Core Web Vitals.",
      metric: "<0.8s",
      metricLabel: "median page load LCP",
      href: "/services/web-development",
      icon: "globe",
      tone: "light",
      colSpanClass: "lg:col-span-5",
    },
    {
      slug: "seo-digital-marketing",
      category: "Growth",
      title: "SEO & Digital Marketing",
      description:
        "Programmatic search architecture, technical site audits, and revenue-attributed organic & paid growth campaigns.",
      metric: "+285%",
      metricLabel: "organic pipeline lift",
      href: "/services/seo-digital-marketing",
      icon: "trending-up",
      tone: "light",
      colSpanClass: "lg:col-span-5",
    },
    {
      slug: "saas-development",
      category: "Engineering",
      title: "SaaS Product Engineering",
      description:
        "Full-cycle multi-tenant SaaS platforms—from interactive prototypes and billing flows to hardened API scale.",
      metric: "99.98%",
      metricLabel: "production cloud SLA",
      href: "/services/saas-development",
      icon: "layers",
      tone: "accent",
      colSpanClass: "lg:col-span-7",
      timeline: {
        title: "Product Delivery Cadence",
        steps: [
          { step: "W1", label: "Discovery", detail: "Scope & architecture spec" },
          { step: "W3", label: "Design UI", detail: "Interactive system & tokens" },
          { step: "W6", label: "Sprint Ship", detail: "Weekly staged releases" },
          { step: "W8", label: "Scale", detail: "Telemetry & load tuning" },
        ],
      },
    },
    {
      slug: "social-media-marketing",
      category: "Growth",
      title: "Social Media Marketing",
      description:
        "Scroll-stopping creative testing, paid social media buying, and creator-led funnels built for profitable CAC.",
      metric: "4.6x",
      metricLabel: "blended paid ROAS",
      href: "/services/social-media-marketing",
      icon: "share-2",
      tone: "light",
      colSpanClass: "lg:col-span-6",
    },
    {
      slug: "crm-erp-systems",
      category: "Engineering",
      title: "CRM & ERP Systems",
      description:
        "Custom operational portals, ERP integrations, and unified revenue pipelines that remove spreadsheet bottlenecks.",
      metric: "3.4x",
      metricLabel: "faster ops handoff",
      href: "/services/crm-erp-systems",
      icon: "database",
      tone: "light",
      colSpanClass: "lg:col-span-6",
    },
  ] satisfies readonly BentoServiceCard[],
} as const;

export interface SpecializedRoiCard {
  readonly slug: string;
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly metric: string;
  readonly metricLabel: string;
  readonly href: string;
  readonly icon: ServiceIconKey;
}

export const MORE_ROI_DATA = {
  eyebrow: "SPECIALIZED CAPABILITIES",
  heading: "More Ways We Drive ROI",
  subtext:
    "Targeted creative, storefront, and infrastructure engagements engineered to unlock measurable lift fast.",
  cards: [
    {
      slug: "ecommerce-solutions",
      category: "Commerce",
      title: "E-commerce Solutions",
      description:
        "Conversion-focused storefronts, subscription bundles, and frictionless checkout flows.",
      metric: "3.2x",
      metricLabel: "checkout lift",
      href: "/services/ecommerce-solutions",
      icon: "shopping-bag",
    },
    {
      slug: "ui-ux-design",
      category: "Design",
      title: "UI/UX Design",
      description:
        "User research, rapid Figma prototyping, and WCAG AA component systems built to ship.",
      metric: "+48%",
      metricLabel: "activation rate",
      href: "/services/ui-ux-design",
      icon: "pen-tool",
    },
    {
      slug: "branding-creative",
      category: "Creative",
      title: "Branding & Creative",
      description:
        "Distinctive visual identities, messaging playbooks, and launch-ready design languages.",
      metric: "2.4x",
      metricLabel: "brand recall",
      href: "/services/branding-creative",
      icon: "palette",
    },
    {
      slug: "cloud-devops",
      category: "Infrastructure",
      title: "Cloud & DevOps",
      description:
        "Zero-downtime CI/CD automation, observability stacks, and cost-efficient cloud scaling.",
      metric: "99.99%",
      metricLabel: "deploy stability",
      href: "/services/cloud-devops",
      icon: "cloud",
    },
  ] satisfies readonly SpecializedRoiCard[],
  cta: {
    label: "Book My Free Strategy Call",
    href: "/get-proposal",
  },
} as const;
