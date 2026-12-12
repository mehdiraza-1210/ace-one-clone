import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/layout";
import { Badge, Container, Section } from "@/components/ui";
import { BENTO_SERVICES_DATA } from "@/data/home-top";
import { cn } from "@/lib/cn";
import { MiniTimeline } from "./MiniTimeline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollReveal";

/**
 * Section 4: 6-card services bento grid featuring two animated mini-timeline workflows.
 */
export function ServicesBentoSection() {
  return (
    <Section surface="lavender" spacing="default" id="services">
      <Container>
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-display text-[length:var(--text-eyebrow)] font-extrabold tracking-[0.26em] text-accent uppercase">
                {BENTO_SERVICES_DATA.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
                {BENTO_SERVICES_DATA.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-fg-secondary">
                {BENTO_SERVICES_DATA.subtext}
              </p>
            </div>

            <Link
              href={BENTO_SERVICES_DATA.viewAllHref}
              className="inline-flex shrink-0 items-center gap-2 rounded-pill border border-border-control bg-surface px-5 py-2.5 font-display text-sm font-bold text-fg shadow-card transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent motion-reduce:transform-none"
            >
              <span>{BENTO_SERVICES_DATA.viewAllLabel}</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid gap-5 lg:grid-cols-12">
          {BENTO_SERVICES_DATA.cards.map((card) => {
            const isDark = card.tone === "dark";
            const isAccent = card.tone === "accent";

            return (
              <StaggerItem key={card.slug} className={card.colSpanClass}>
                <article
                  className={cn(
                    "group flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 hover:-translate-y-1 sm:p-7 motion-reduce:transform-none",
                    isDark
                      ? "bg-dark-gradient border-white/15 text-white shadow-glow-lg"
                      : isAccent
                        ? "border-accent/25 bg-surface text-fg shadow-card hover:border-accent/50 hover:shadow-card-hover"
                        : "border-border-default bg-surface text-fg shadow-card hover:border-accent/40 hover:shadow-card-hover"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex size-11 items-center justify-center rounded-lg",
                          isDark ? "bg-white/10 text-magenta-light" : "bg-tint text-accent"
                        )}
                      >
                        <ServiceIcon name={card.icon} />
                      </span>

                      <Badge variant={isDark ? "glass" : "brand"} size="sm">
                        {card.category}
                      </Badge>
                    </div>

                    <h3
                      className={cn(
                        "mt-5 font-display text-2xl font-extrabold tracking-tight",
                        isDark ? "text-white" : "text-fg"
                      )}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={cn(
                        "mt-2.5 text-[15px] leading-relaxed",
                        isDark ? "text-white/80" : "text-fg-secondary"
                      )}
                    >
                      {card.description}
                    </p>

                    {card.timeline ? (
                      <MiniTimeline
                        title={card.timeline.title}
                        steps={card.timeline.steps}
                        tone={isDark ? "dark" : "accent"}
                      />
                    ) : null}
                  </div>

                  <div
                    className={cn(
                      "mt-6 flex items-end justify-between gap-4 border-t pt-5",
                      isDark ? "border-white/15" : "border-border-subtle"
                    )}
                  >
                    <div>
                      <p
                        className={cn(
                          "font-display text-3xl leading-none font-extrabold tracking-tight",
                          isDark ? "text-magenta-light" : "text-accent"
                        )}
                      >
                        {card.metric}
                      </p>
                      <p
                        className={cn(
                          "mt-1 text-xs font-medium",
                          isDark ? "text-white/75" : "text-fg-muted"
                        )}
                      >
                        {card.metricLabel}
                      </p>
                    </div>

                    <Link
                      href={card.href}
                      className={cn(
                        "inline-flex min-h-10 items-center gap-1.5 rounded-pill px-4 py-2 font-display text-sm font-bold transition-colors",
                        isDark
                          ? "bg-white/10 text-white hover:bg-white/20"
                          : "bg-tint text-accent hover:bg-magenta hover:text-white"
                      )}
                    >
                      <span>Explore</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
