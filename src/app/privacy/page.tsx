import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy and data handling commitments for ${SITE_CONFIG.brandName}.`,
};

export default function PrivacyPage() {
  return (
    <PlaceholderPage
      eyebrow="Legal"
      title="Privacy Policy"
      description={`Full privacy disclosures, inquiry retention policies, and contact instructions for ${SITE_CONFIG.brandName} will be finalized in Phase 5.`}
    />
  );
}
