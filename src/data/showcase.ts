// PLACEHOLDER - replace all showcase imagery, pillars, and copy before launch.

import type { ServiceIconKey } from "./services";

export interface ShowcaseCardItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
}

export const SHOWCASE_DATA = {
  eyebrow: "PRODUCT & SYSTEMS SHOWCASE",
  heading: "Interfaces and systems engineered for scale.",
  subtext:
    "A curated look across custom SaaS dashboards, commerce checkouts, internal ERP portals, and AI ops control centers.",
  rowOne: [
    {
      id: "showcase-1",
      title: "Executive Revenue Telemetry",
      category: "SaaS Analytics",
      imageUrl:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Clean multi-screen interface showcase on desktop workstation",
    },
    {
      id: "showcase-2",
      title: "Multi-Brand Design System",
      category: "UI/UX Architecture",
      imageUrl:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Responsive web application UI components displayed on screen",
    },
    {
      id: "showcase-3",
      title: "Conversion Funnel Prototyping",
      category: "Product Design",
      imageUrl:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Interactive mobile and web prototype layout grid",
    },
    {
      id: "showcase-4",
      title: "Design Tokens & Component Studio",
      category: "Design Ops",
      imageUrl:
        "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "UI wireframe and design token specification workspace",
    },
  ] satisfies readonly ShowcaseCardItem[],
  rowTwo: [
    {
      id: "showcase-5",
      title: "Brand Motion & Visual Language",
      category: "Creative Direction",
      imageUrl:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Abstract 3D gradient artwork for digital brand launch",
    },
    {
      id: "showcase-6",
      title: "Growth Attribution Command",
      category: "Marketing Ops",
      imageUrl:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Digital marketing team reviewing live campaign analytics",
    },
    {
      id: "showcase-7",
      title: "Mobile Banking & Wallet Flow",
      category: "Mobile App",
      imageUrl:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Smartphone displaying crisp modern mobile application UI",
    },
    {
      id: "showcase-8",
      title: "AI Workflow & Cloud Pipeline",
      category: "AI Automation",
      imageUrl:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Modern cloud workspace and automated fintech metrics view",
    },
  ] satisfies readonly ShowcaseCardItem[],
} as const;

export interface WhyUsPillarCard {
  readonly number: "01" | "02" | "03" | "04";
  readonly title: string;
  readonly description: string;
  readonly metric: string;
  readonly href: string;
  readonly serviceLabel: string;
  readonly icon: ServiceIconKey;
  readonly tone: "magenta" | "surface" | "dark" | "purple";
}

export const WHY_US_DATA = {
  label: "ONE CONNECTED TEAM",
  heading: "One team, not five agencies.",
  description:
    "When your brand studio, web engineers, SEO strategists, and AI automation team share one roadmap, launches move faster and every click tracks cleanly to revenue.",
  checkPoints: [
    "Single senior pod owning strategy, design, engineering, and measurement",
    "Weekly shippable increments instead of bloated handoff decks",
    "Shared telemetry connecting creative tests directly to pipeline & LTV",
  ] as const,
  pillars: [
    {
      number: "01",
      title: "Web & Product Engineering",
      description:
        "Sub-second Next.js builds, custom SaaS applications, and durable design systems built to convert.",
      metric: "99.98% uptime",
      href: "/services/web-development",
      serviceLabel: "Web Development",
      icon: "globe",
      tone: "magenta",
    },
    {
      number: "02",
      title: "Search & Full-Funnel Growth",
      description:
        "Technical SEO, paid acquisition, and conversion optimization calibrated to profitable payback windows.",
      metric: "4.6x avg. ROAS",
      href: "/services/seo-digital-marketing",
      serviceLabel: "SEO & Digital Marketing",
      icon: "trending-up",
      tone: "surface",
    },
    {
      number: "03",
      title: "Applied AI & CRM Automation",
      description:
        "Production AI agents, ERP integrations, and automated lead routing that save hundreds of ops hours.",
      metric: "62% ops automated",
      href: "/services/ai-automation",
      serviceLabel: "AI Automation",
      icon: "bot",
      tone: "dark",
    },
    {
      number: "04",
      title: "Brand Systems & UX Craft",
      description:
        "Memorable visual identity, accessible Figma component libraries, and conversion-tested landing architecture.",
      metric: "+48% activation",
      href: "/services/ui-ux-design",
      serviceLabel: "UI/UX Design",
      icon: "pen-tool",
      tone: "purple",
    },
  ] satisfies readonly WhyUsPillarCard[],
} as const;
