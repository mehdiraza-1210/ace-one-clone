import Link from "next/link";
import { ArrowRight, Briefcase, Clock, ShieldCheck, Star, Users } from "lucide-react";
import { Badge, Button, Container } from "@/components/ui";
import { HERO_DATA, type TrustMetricItem } from "@/data/home-top";
import { HeroBackgroundVideo } from "./HeroBackgroundVideo";
import { HeroProposalForm } from "./HeroProposalForm";
import { ShowreelModalTrigger } from "./ShowreelModalTrigger";

const TRUST_ICONS: Record<TrustMetricItem["icon"], typeof Star> = {
  star: Star,
  users: Users,
  briefcase: Briefcase,
  clock: Clock,
  shield: ShieldCheck,
};

/**
 * Section 1: Full-bleed dark hero with lazy video background, value proposition, CTAs, glass form, and trust strip.
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-14 text-white sm:py-20 lg:py-24">
      <HeroBackgroundVideo poster={HERO_DATA.video.poster} src={HERO_DATA.video.src} />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <Badge variant="glass" size="md" dot>
              {HERO_DATA.eyebrow}
            </Badge>

            <h1 className="font-display text-[length:var(--text-display-xl)] leading-[var(--text-display-xl--line-height)] font-extrabold tracking-[var(--text-display-xl--letter-spacing)] text-white">
              {HERO_DATA.headlinePrefix}
              <span className="text-gradient-light">{HERO_DATA.headlineAccent}</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {HERO_DATA.subtext}
            </p>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-white/80">
              <span className="font-semibold text-magenta-light">{HERO_DATA.weRunLabel}</span>
              {HERO_DATA.inlineServices.map((service, index) => (
                <span key={service.href} className="inline-flex items-center gap-2.5">
                  <Link
                    href={service.href}
                    className="font-medium text-white/90 underline-offset-4 transition-colors hover:text-magenta-light hover:underline"
                  >
                    {service.label}
                  </Link>
                  {index < HERO_DATA.inlineServices.length - 1 ? (
                    <span aria-hidden="true" className="text-white/40">
                      &bull;
                    </span>
                  ) : null}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                href={HERO_DATA.primaryCta.href}
                size="lg"
                rightIcon={<ArrowRight className="size-4" />}
              >
                {HERO_DATA.primaryCta.label}
              </Button>
              <ShowreelModalTrigger />
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroProposalForm />
          </div>
        </div>

        <ul
          aria-label="Agency trust highlights"
          className="mt-12 grid grid-cols-2 gap-3 border-t border-white/15 pt-8 sm:grid-cols-3 lg:grid-cols-5"
        >
          {HERO_DATA.trustRow.map((item) => {
            const Icon = TRUST_ICONS[item.icon];
            return (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-3 backdrop-blur-sm"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-white/10 text-magenta-light">
                  <Icon
                    aria-hidden="true"
                    className={item.icon === "star" ? "size-4 fill-current" : "size-4"}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-extrabold text-white sm:text-base">
                    {item.value}
                  </span>
                  <span className="block truncate text-xs text-white/75">{item.label}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
