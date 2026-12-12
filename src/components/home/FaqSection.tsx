import { ArrowRight, Phone } from "lucide-react";
import { Accordion, Badge, Button, Container, Section } from "@/components/ui";
import { FAQ_DATA } from "@/data/faq";
import { SITE_CONFIG } from "@/data/site";
import { ScrollReveal } from "./ScrollReveal";

/**
 * Section 13: Sticky intro column paired with a 6-question accessible FAQ accordion.
 */
export function FaqSection() {
  return (
    <Section surface="lavender" spacing="default" id="faq">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Badge variant="brand" uppercase>
              {FAQ_DATA.eyebrow}
            </Badge>

            <h2 className="mt-4 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
              {FAQ_DATA.heading}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-fg-secondary">{FAQ_DATA.subtext}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button
                href={FAQ_DATA.ctaHref}
                size="lg"
                rightIcon={<ArrowRight className="size-4" />}
              >
                {FAQ_DATA.ctaLabel}
              </Button>
            </div>

            <div className="mt-6 rounded-lg border border-border-default bg-surface p-4 shadow-card">
              <p className="text-xs font-semibold tracking-wider text-fg-muted uppercase">
                {FAQ_DATA.phonePrompt}
              </p>
              <a
                href={SITE_CONFIG.primaryPhone.href}
                className="mt-1 inline-flex items-center gap-2 font-display text-base font-bold text-fg transition-colors hover:text-accent"
              >
                <Phone aria-hidden="true" className="size-4 text-accent" />
                <span>{SITE_CONFIG.primaryPhone.display}</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <Accordion items={FAQ_DATA.items} defaultOpenIds={["scoping"]} />
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
