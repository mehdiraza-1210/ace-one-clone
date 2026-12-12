import {
  Award,
  BarChart3,
  Code2,
  Cloud,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Shield,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Container, Section } from "@/components/ui";
import { PARTNERS_DATA, type PartnerBadgeItem, type PartnerIconKey } from "@/data/partners";
import { ScrollReveal } from "./ScrollReveal";

const PARTNER_ICONS: Record<PartnerIconKey, LucideIcon> = {
  cloud: Cloud,
  cpu: Cpu,
  database: Database,
  code: Code2,
  shield: Shield,
  "bar-chart": BarChart3,
  layers: Layers,
  zap: Zap,
  server: Server,
  globe: Globe,
  terminal: Terminal,
  award: Award,
};

function PartnerBadgeCard({ item }: { item: PartnerBadgeItem }) {
  const Icon = PARTNER_ICONS[item.icon];
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-lg border border-border-default bg-surface px-4 py-3 shadow-card">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-tint text-accent">
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <div className="whitespace-nowrap">
        <p className="font-display text-sm font-bold text-fg">{item.name}</p>
        <p className="text-[11px] font-medium text-fg-muted">{item.tier}</p>
      </div>
    </div>
  );
}

/**
 * Section 12: Text + generic-icon certified platform partner marquee (no trademarked logos).
 */
export function TechCertificationsSection() {
  return (
    <Section
      surface="default"
      spacing="compact"
      id="tech-stack"
      className="border-y border-border-subtle bg-subtle"
    >
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-[length:var(--text-eyebrow)] font-extrabold tracking-[0.26em] text-accent uppercase">
              {PARTNERS_DATA.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
              {PARTNERS_DATA.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {PARTNERS_DATA.subtext}
            </p>
          </div>
        </ScrollReveal>
      </Container>

      <div className="marquee-container mt-7" aria-label="Certified platform capabilities">
        <div className="marquee-track marquee-medium py-1">
          <div className="flex shrink-0 flex-wrap justify-center gap-3 pr-3 sm:gap-4 sm:pr-4 motion-safe:flex-nowrap">
            {PARTNERS_DATA.partners.map((partner) => (
              <PartnerBadgeCard key={partner.id} item={partner} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4 motion-reduce:hidden"
          >
            {PARTNERS_DATA.partners.map((partner) => (
              <PartnerBadgeCard key={`${partner.id}-dup`} item={partner} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
