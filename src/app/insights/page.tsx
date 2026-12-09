import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Insights",
  description: `Research notes, engineering guides, and growth playbooks from ${SITE_CONFIG.brandName}.`,
};

export default function InsightsPage() {
  return (
    <PlaceholderPage
      eyebrow="Insights"
      title="Playbooks on product, growth & AI"
      description="Editorial essays, technical deep-dives, and quarterly growth research will be published here in Phase 5."
    />
  );
}
