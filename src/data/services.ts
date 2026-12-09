export type ServiceIconKey =
  | "globe"
  | "share-2"
  | "bot"
  | "trending-up"
  | "database"
  | "shopping-bag"
  | "palette"
  | "layers"
  | "pen-tool"
  | "smartphone"
  | "cloud"
  | "camera";

export interface ServiceItem {
  readonly slug: string;
  readonly title: string;
  readonly shortDescription: string;
  readonly href: string;
  readonly icon: ServiceIconKey;
  readonly category: "Engineering" | "Growth" | "Creative" | "AI & Cloud";
}

export const SERVICES: readonly ServiceItem[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortDescription: "High-speed marketing sites and custom web applications built on Next.js.",
    href: "/services/web-development",
    icon: "globe",
    category: "Engineering",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortDescription: "Channel-native creative campaigns and paid social acquisition funnels.",
    href: "/services/social-media-marketing",
    icon: "share-2",
    category: "Growth",
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    shortDescription: "Custom LLM agents, workflow orchestration, and internal copilots.",
    href: "/services/ai-automation",
    icon: "bot",
    category: "AI & Cloud",
  },
  {
    slug: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    shortDescription:
      "Technical SEO architecture, search demand capture, and conversion analytics.",
    href: "/services/seo-digital-marketing",
    icon: "trending-up",
    category: "Growth",
  },
  {
    slug: "crm-erp-systems",
    title: "CRM & ERP Systems",
    shortDescription:
      "Unified revenue operations, inventory pipelines, and tailored back-office tools.",
    href: "/services/crm-erp-systems",
    icon: "database",
    category: "Engineering",
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    shortDescription:
      "Headless storefronts, subscription checkouts, and merchandising optimization.",
    href: "/services/ecommerce-solutions",
    icon: "shopping-bag",
    category: "Engineering",
  },
  {
    slug: "branding-creative",
    title: "Branding & Creative",
    shortDescription: "Visual identity systems, positioning, and launch campaign art direction.",
    href: "/services/branding-creative",
    icon: "palette",
    category: "Creative",
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    shortDescription: "Multi-tenant product engineering from MVP architecture to enterprise scale.",
    href: "/services/saas-development",
    icon: "layers",
    category: "Engineering",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Research-backed product interfaces, prototypes, and accessible design systems.",
    href: "/services/ui-ux-design",
    icon: "pen-tool",
    category: "Creative",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription: "Cross-platform iOS and Android applications engineered for daily retention.",
    href: "/services/mobile-app-development",
    icon: "smartphone",
    category: "Engineering",
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    shortDescription:
      "Resilient CI/CD pipelines, observability, and cost-tuned cloud infrastructure.",
    href: "/services/cloud-devops",
    icon: "cloud",
    category: "AI & Cloud",
  },
  {
    slug: "photography-videography",
    title: "Photography & Videography",
    shortDescription: "Studio product shoots, brand films, and short-form vertical video assets.",
    href: "/services/photography-videography",
    icon: "camera",
    category: "Creative",
  },
];

export const MEGA_MENU_FEATURED = {
  eyebrow: "Featured Engagement",
  title: "B2B SaaS Platform & AI Lead Engine",
  summary: "Full website replatforming paired with automated CRM qualification and technical SEO.",
  metric: "+312%",
  metricLabel: "qualified pipeline growth",
  ctaLabel: "Explore Case Studies",
  href: "/work",
} as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
