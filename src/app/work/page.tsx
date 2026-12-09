import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Work",
  description: `Case studies and digital product launches delivered by ${SITE_CONFIG.brandName}.`,
};

export default function WorkPage() {
  return (
    <PlaceholderPage
      eyebrow="Portfolio"
      title="Selected client transformations"
      description="Case study filters, verified performance outcomes, and product walkthroughs will be added in Phases 3 and 5."
    />
  );
}
