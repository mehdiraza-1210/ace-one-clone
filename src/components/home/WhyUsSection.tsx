import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ServiceIcon } from "@/components/layout";
import { Badge, Container, Section } from "@/components/ui";
import { WHY_US_DATA, type WhyUsPillarCard } from "@/data/showcase";
import { cn } from "@/lib/cn";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

const PILLAR_CARD_STYLES: Record<
  WhyUsPillarCard["tone"],
  {
    card: string;
    number: string;
    iconBox: string;
    title: string;
    body: string;
    footer: string;
    link: string;
  }
> = {
  magenta: {
    card: "bg-gradient-to-br from-[#FF2E74] to-[#BE1960] border-white/15 text-white shadow-glow",
    number: "text-white/75",
    iconBox: "bg-white/15 text-white",
    title: "text-white",
    body: "text-white/90",
    footer: "border-white/20 text-white",
    link: "text-white hover:underline",
  },
  surface: {
    card: "bg-surface border-border-default text-fg shadow-card hover:border-accent/40 hover:shadow-card-hover",
    number: "text-accent",
    iconBox: "bg-tint text-accent",
    title: "text-fg",
    body: "text-fg-secondary",
    footer: "border-border-subtle text-fg",
    link: "text-accent hover:underline",
  },
  dark: {
    card: "bg-[#0C0D24] border-white/15 text-white shadow-card-hover",
    number: "text-magenta-light",
    iconBox: "bg-white/10 text-magenta-light",
    title: "text-white",
    body: "text-white/80",
    footer: "border-white/15 text-white",
    link: "text-magenta-light hover:underline",
  },
  purple: {
    card: "bg-gradient-to-br from-[#8E24AA] to-[#4A1259] border-white/15 text-white shadow-glow-lg",
    number: "text-white/75",
    iconBox: "bg-white/15 text-white",
    title: "text-white",
    body: "text-white/90",
    footer: "border-white/20 text-white",
    link: "text-white hover:underline",
  },
};

/**
 * Section 8: Unified delivery model featuring 3 check points and 4 numbered service-linked pillars.
 */
export function WhyUsSection() {
  return (
    <Section surface="default" spacing="default" id="why-us">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <ScrollReveal className="lg:col-span-5">
            <Badge variant="brand" dot uppercase>
              {WHY_US_DATA.label}
            </Badge>

            <h2 className="mt-4 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
              {WHY_US_DATA.heading}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-fg-secondary sm:text-lg">
              {WHY_US_DATA.description}
            </p>

            <ul className="mt-6 flex flex-col gap-3.5">
              {WHY_US_DATA.checkPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span className="text-[15px] leading-relaxed font-medium text-fg">{point}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_US_DATA.pillars.map((pillar) => {
              const styles = PILLAR_CARD_STYLES[pillar.tone];
              return (
                <StaggerItem key={pillar.number}>
                  <article
                    className={cn(
                      "group flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 hover:-translate-y-1 motion-reduce:transform-none",
                      styles.card
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-display text-xs font-extrabold tracking-[0.22em]",
                            styles.number
                          )}
                        >
                          {pillar.number}
                        </span>
                        <span
                          className={cn(
                            "inline-flex size-10 items-center justify-center rounded-lg",
                            styles.iconBox
                          )}
                        >
                          <ServiceIcon name={pillar.icon} />
                        </span>
                      </div>

                      <h3 className={cn("mt-4 font-display text-xl font-extrabold", styles.title)}>
                        {pillar.title}
                      </h3>

                      <p className={cn("mt-2 text-sm leading-relaxed", styles.body)}>
                        {pillar.description}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "mt-6 flex items-center justify-between gap-3 border-t pt-4",
                        styles.footer
                      )}
                    >
                      <span className="font-display text-sm font-extrabold">{pillar.metric}</span>

                      <Link
                        href={pillar.href}
                        className={cn(
                          "inline-flex items-center gap-1 font-display text-xs font-bold tracking-wide uppercase",
                          styles.link
                        )}
                      >
                        <span>{pillar.serviceLabel}</span>
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </Link>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}
