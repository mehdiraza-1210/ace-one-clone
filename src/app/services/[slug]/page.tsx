import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PlaceholderPage } from "@/components/layout";
import { SERVICES, getServiceBySlug } from "@/data/services";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <PlaceholderPage
      eyebrow={`Service • ${service.category}`}
      title={service.title}
      description={`${service.shortDescription} Detailed deliverables, architecture workflows, and outcomes for ${service.title} will be added in Phase 5.`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border-default bg-surface p-6 shadow-card">
        <div>
          <p className="font-display text-base font-bold text-fg">
            Route verified: <code className="text-accent">{service.href}</code>
          </p>
          <p className="mt-1 text-sm text-fg-secondary">
            Explore other agency disciplines or request a tailored scope.
          </p>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          <span>All 12 Services</span>
        </Link>
      </div>
    </PlaceholderPage>
  );
}
