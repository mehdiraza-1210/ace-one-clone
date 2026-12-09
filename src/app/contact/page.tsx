import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${SITE_CONFIG.brandName} regional desks or schedule an introductory consultation.`,
};

export default function ContactPage() {
  return (
    <PlaceholderPage
      eyebrow="Contact"
      title="Talk with our studio"
      description="Direct regional studio phone lines, office addresses, and an interactive contact intake form will be completed in Phases 5 and 6."
    />
  );
}
