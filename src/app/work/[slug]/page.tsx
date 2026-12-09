import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PlaceholderPage } from "@/components/layout";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Case Study: ${slug}`,
    description: `Detailed outcomes and system architecture for ${slug}.`,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;

  return (
    <PlaceholderPage
      eyebrow="Case Study"
      title={`Project overview: ${slug}`}
      description="This dynamic case study route placeholder is active and ready for full project metrics and narrative sections in Phase 5."
    >
      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        <span>Back to Our Work</span>
      </Link>
    </PlaceholderPage>
  );
}
