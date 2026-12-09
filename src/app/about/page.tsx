import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { Badge } from "@/components/ui";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Leadership, engineering culture, and open roles at ${SITE_CONFIG.brandName}.`,
};

export default function AboutPage() {
  return (
    <PlaceholderPage
      eyebrow="Company"
      title={`Inside ${SITE_CONFIG.brandName}`}
      description="Our cross-functional studio combines senior product designers, full-stack engineers, growth strategists, and AI automation architects."
    >
      <section
        id="careers"
        className="scroll-mt-24 rounded-xl border border-border-default bg-surface p-6 shadow-card sm:p-8"
      >
        <Badge variant="brand" uppercase>
          Careers
        </Badge>
        <h2 className="mt-3 font-display text-2xl font-bold text-fg">
          Join our engineering &amp; creative teams
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-fg-secondary">
          Open roles, studio benefits, and application details for the{" "}
          <code className="rounded-sm bg-muted px-1.5 py-0.5 text-sm">/about#careers</code> anchor
          will be expanded in Phase 5.
        </p>
      </section>
    </PlaceholderPage>
  );
}
