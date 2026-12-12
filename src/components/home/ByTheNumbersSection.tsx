import { Badge, Container, Section } from "@/components/ui";
import { OUTCOMES_DATA, type CountStatItem } from "@/data/home-top";
import { CountUpStat } from "./CountUpStat";
import { ScrollReveal } from "./ScrollReveal";

/**
 * Section 3: Five IntersectionObserver-triggered count-up metrics summarizing agency scale.
 */
export function ByTheNumbersSection() {
  const featuredStat: CountStatItem = OUTCOMES_DATA.featuredStat;
  const stats: readonly CountStatItem[] = OUTCOMES_DATA.stats;

  return (
    <Section surface="outcomes" spacing="default" grain id="outcomes">
      <Container>
        <ScrollReveal>
          <div className="flex flex-col gap-10">
            <div className="max-w-2xl">
              <p className="font-display text-[length:var(--text-eyebrow)] font-extrabold tracking-[0.26em] text-magenta-light uppercase">
                {OUTCOMES_DATA.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-[length:var(--text-heading-lg)] leading-[var(--text-heading-lg--line-height)] font-extrabold tracking-[var(--text-heading-lg--letter-spacing)] text-white">
                {OUTCOMES_DATA.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                {OUTCOMES_DATA.subtext}
              </p>
            </div>

            <div className="grid items-center gap-8 rounded-xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Badge variant="glass" size="sm" uppercase>
                  {OUTCOMES_DATA.featuredBadge}
                </Badge>
                <p className="mt-4 font-display text-6xl leading-none font-extrabold tracking-tight text-white sm:text-7xl">
                  <CountUpStat
                    target={featuredStat.target}
                    prefix={featuredStat.prefix}
                    suffix={featuredStat.suffix}
                    formatCommas={featuredStat.formatCommas}
                  />
                </p>
                <p className="mt-3 font-display text-lg font-bold text-white">
                  {featuredStat.label}
                </p>
                <p className="mt-1 text-sm text-white/75">{featuredStat.detail}</p>
              </div>

              <dl className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {stats.map((stat) => (
                  <div key={stat.id} className="flex flex-col">
                    <dd className="font-display text-3xl leading-none font-extrabold tracking-tight text-white sm:text-4xl">
                      <CountUpStat
                        target={stat.target}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        formatCommas={stat.formatCommas}
                      />
                    </dd>
                    <dt className="mt-2.5 font-display text-sm font-bold text-magenta-light">
                      {stat.label}
                    </dt>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">{stat.detail}</p>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
