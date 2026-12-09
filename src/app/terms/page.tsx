import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms and conditions governing use of the ${SITE_CONFIG.brandName} website.`,
};

export default function TermsPage() {
  return (
    <PlaceholderPage
      eyebrow="Legal"
      title="Terms of Service"
      description={`Website terms of use and service engagement disclaimers for ${SITE_CONFIG.brandName} will be finalized in Phase 5.`}
    />
  );
}
