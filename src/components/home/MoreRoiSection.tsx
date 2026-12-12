import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/layout";
import { Badge, Button, Container, Section } from "@/components/ui";
import { MORE_ROI_DATA } from "@/data/home-top";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

/**
 * Section 5: 4 compact specialized discipline cards plus primary strategy-call CTA.
 */
export function MoreRoiSection() {
  return (
    <Section surface="default" spacing="default" id="more-services">
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-[length:var(--text-eyebrow)] font-extrabold tracking-[0.26em] text-accent uppercase">
              {MORE_ROI_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
              {MORE_ROI_DATA.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-fg-secondary">
              {MORE_ROI_DATA.subtext}
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MORE_ROI_DATA.cards.map((card) => (
            <StaggerItem key={card.slug}>
              <article className="group flex h-full flex-col justify-between rounded-lg border border-border-default bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover sm:p-6 motion-reduce:transform-none">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-10 items-center justify-center rounded-md bg-tint text-accent">
                      <ServiceIcon name={card.icon} />
                    </span>
                    <Badge variant="neutral" size="sm">
                      {card.category}
                    </Badge>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-fg group-hover:text-accent">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-border-subtle pt-4">
                  <div>
                    <p className="font-display text-2xl leading-none font-extrabold text-accent">
                      {card.metric}
                    </p>
                    <p className="mt-1 text-xs text-fg-muted">{card.metricLabel}</p>
                  </div>

                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 text-sm font-bold text-fg transition-colors hover:text-accent"
                  >
                    <span>Explore</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.12}>
          <div className="mt-10 flex justify-center">
            <Button
              href={MORE_ROI_DATA.cta.href}
              size="lg"
              rightIcon={<ArrowRight className="size-4" />}
            >
              {MORE_ROI_DATA.cta.label}
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
