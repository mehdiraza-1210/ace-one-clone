import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Get a Free Proposal",
  description: `Request a scoped proposal and timeline from ${SITE_CONFIG.brandName}.`,
};

export default function GetProposalPage() {
  return (
    <PlaceholderPage
      eyebrow="Proposal"
      title="Request a tailored project proposal"
      description="Our multi-step project brief intake, currency budget selector, and automated Resend/Supabase submission pipeline will be wired in Phases 4–6."
    />
  );
}
