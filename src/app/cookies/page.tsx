import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie usage and analytics preferences for ${SITE_CONFIG.brandName}.`,
};

export default function CookiesPage() {
  return (
    <PlaceholderPage
      eyebrow="Legal"
      title="Cookie Policy"
      description={`Essential, performance, and analytics cookie disclosures for ${SITE_CONFIG.brandName} will be finalized in Phase 5.`}
    />
  );
}
