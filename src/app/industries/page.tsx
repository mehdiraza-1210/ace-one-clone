import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Industries",
  description: `Vertical expertise across SaaS, commerce, fintech, healthcare, and enterprise operations at ${SITE_CONFIG.brandName}.`,
};

export default function IndustriesPage() {
  return (
    <PlaceholderPage
      eyebrow="Industries"
      title="Sector-specific growth & engineering playbooks"
      description="Dedicated vertical solutions for B2B SaaS, e-commerce, fintech, healthcare, and professional services will be populated in Phase 5."
    />
  );
}
