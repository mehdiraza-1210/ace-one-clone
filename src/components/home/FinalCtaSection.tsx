import { Quote } from "lucide-react";
import { Badge, Container, Section } from "@/components/ui";
import { FINAL_CTA_DATA } from "@/data/faq";
import { FullProposalForm } from "./FullProposalForm";
import { ScrollReveal } from "./ScrollReveal";

/**
 * Section 14: Final conversion section with monthly scarcity badge, onboarding steps, quote, and full proposal form.
 */
export function FinalCtaSection() {
  const currentMonth = new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: "UTC",
  }).format(new Date());

  return (
    <Section surface="brand" spacing="spacious" grain id="get-proposal">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <ScrollReveal className="flex flex-col gap-6 text-white lg:col-span-5">
            <div>
              <Badge variant="glass" size="md" dot>
                {FINAL_CTA_DATA.scarcityPrefix} {currentMonth}
              </Badge>

              <h2 className="mt-4 font-display text-[length:var(--text-display-lg)] leading-[var(--text-display-lg--line-height)] font-extrabold tracking-[var(--text-display-lg--letter-spacing)] text-white">
                {FINAL_CTA_DATA.heading}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                {FINAL_CTA_DATA.subtext}
              </p>
            </div>

            <ol className="flex flex-col gap-3.5">
              {FINAL_CTA_DATA.steps.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-3.5 rounded-lg border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-white text-xs font-extrabold text-navy">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/80">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <blockquote className="rounded-xl border border-white/15 bg-navy-950/35 p-5 backdrop-blur-sm">
              <Quote aria-hidden="true" className="size-5 text-magenta-light" />
              <p className="mt-2 text-sm leading-relaxed text-white/90">
                &ldquo;{FINAL_CTA_DATA.testimonial.quote}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-semibold text-white">
                {FINAL_CTA_DATA.testimonial.author}{" "}
                <span className="font-normal text-white/75">
                  &middot; {FINAL_CTA_DATA.testimonial.role}
                </span>
              </footer>
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <FullProposalForm />
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
