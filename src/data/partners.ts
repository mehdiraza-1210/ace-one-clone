// PLACEHOLDER - replace partner titles or supply licensed logo assets before launch.

export type PartnerIconKey =
  | "cloud"
  | "cpu"
  | "database"
  | "code"
  | "shield"
  | "bar-chart"
  | "layers"
  | "zap"
  | "server"
  | "globe"
  | "terminal"
  | "award";

export interface PartnerBadgeItem {
  readonly id: string;
  readonly name: string;
  readonly tier: string;
  readonly icon: PartnerIconKey;
}

export const PARTNERS_DATA = {
  eyebrow: "CERTIFIED ECOSYSTEM",
  heading: "Backed by industry-leading platforms",
  subtext:
    "Battle-tested cloud, search, commerce, analytics, and AI orchestration foundations—verified for enterprise speed and security.",
  partners: [
    {
      id: "cloud-partner",
      name: "Cloud Infrastructure",
      tier: "Certified Partner",
      icon: "cloud",
    },
    {
      id: "ai-models",
      name: "Foundation Model APIs",
      tier: "Production Integrator",
      icon: "cpu",
    },
    {
      id: "edge-runtime",
      name: "Edge Web Hosting",
      tier: "Enterprise Tier",
      icon: "globe",
    },
    {
      id: "postgres-db",
      name: "Managed PostgreSQL",
      tier: "Data Architecture",
      icon: "database",
    },
    {
      id: "search-analytics",
      name: "Search & Telemetry",
      tier: "Verified Specialist",
      icon: "bar-chart",
    },
    {
      id: "commerce-engine",
      name: "Headless Commerce",
      tier: "Solutions Partner",
      icon: "layers",
    },
    {
      id: "crm-revops",
      name: "CRM & RevOps Stack",
      tier: "Certified Implementation",
      icon: "zap",
    },
    {
      id: "security-soc",
      name: "Zero-Trust Security",
      tier: "Compliance Ready",
      icon: "shield",
    },
    {
      id: "devops-cicd",
      name: "Automated CI/CD",
      tier: "Cloud Native",
      icon: "terminal",
    },
    {
      id: "api-mesh",
      name: "Microservices & APIs",
      tier: "Full-Stack Delivery",
      icon: "server",
    },
    {
      id: "modern-frontend",
      name: "TypeScript & React",
      tier: "Core Engineering",
      icon: "code",
    },
    {
      id: "accessibility-aa",
      name: "WCAG AA Standards",
      tier: "Audited Quality",
      icon: "award",
    },
  ] satisfies readonly PartnerBadgeItem[],
} as const;
