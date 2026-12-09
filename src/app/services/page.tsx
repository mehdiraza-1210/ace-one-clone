import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceholderPage, ServiceIcon } from "@/components/layout";
import { Badge } from "@/components/ui";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore all 12 creative, digital engineering, and AI automation disciplines at ${SITE_CONFIG.brandName}.`,
};

export default function ServicesPage() {
  return (
    <PlaceholderPage
      eyebrow="Services"
      title="Full-spectrum creative, product & AI capabilities"
      description="All 12 specialized service tracks linked from our mega-menu and footer are wired and ready for dedicated landing modules in Phase 5."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            href={service.href}
            className="group flex flex-col justify-between rounded-lg border border-border-default bg-surface p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card-hover motion-reduce:transform-none"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-md bg-tint text-accent">
                  <ServiceIcon name={service.icon} />
                </span>
                <Badge variant="neutral" size="sm">
                  {service.category}
                </Badge>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-fg group-hover:text-accent">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {service.shortDescription}
              </p>
            </div>

            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              <span>View capability</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        ))}
      </div>
    </PlaceholderPage>
  );
}
