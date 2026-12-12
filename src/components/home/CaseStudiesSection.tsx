import { Container, Section } from "@/components/ui";
import { CASE_STUDIES_DATA } from "@/data/case-studies";
import { CaseStudiesTabs } from "./CaseStudiesTabs";
import { ScrollReveal } from "./ScrollReveal";

/**
 * Section 6: Interactive 9-client case studies showcase with side conversion CTA.
 */
export function CaseStudiesSection() {
  return (
    <Section
      surface="default"
      spacing="default"
      id="work"
      className="border-t border-border-subtle"
    >
      <Container>
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-display text-[length:var(--text-eyebrow)] font-extrabold tracking-[0.26em] text-accent uppercase">
              {CASE_STUDIES_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
              {CASE_STUDIES_DATA.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-fg-secondary">
              {CASE_STUDIES_DATA.subtext}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10">
          <CaseStudiesTabs />
        </div>
      </Container>
    </Section>
  );
}
