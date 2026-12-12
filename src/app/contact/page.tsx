import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm, WhatsAppIcon } from "@/components/layout";
import { Badge, Container, Section } from "@/components/ui";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${SITE_CONFIG.brandName} regional desks or send an inquiry to our studio.`,
};

export default function ContactPage() {
  return (
    <>
      <Section surface="dark" spacing="compact" grain>
        <Container>
          <div className="max-w-3xl">
            <Badge variant="glass" dot>
              Contact
            </Badge>
            <h1 className="mt-4 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-white">
              Talk directly with our team
            </h1>
            <p className="mt-4 text-base leading-relaxed text-on-dark-muted sm:text-lg">
              Reach our regional desks by phone or WhatsApp, or share your project details below for
              a rapid response from a senior strategist.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="default" spacing="default">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div>
                <p className="font-display text-xs font-extrabold tracking-[0.22em] text-accent uppercase">
                  Regional Desks
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">
                  Global studio coverage
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                  Direct access across North America, Europe, MENA, and APAC time zones.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {SITE_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center justify-between rounded-lg border border-border-default bg-surface p-4 shadow-card transition-colors hover:border-accent/45"
                  >
                    <div>
                      <span className="block text-xs font-semibold tracking-wider text-fg-muted uppercase">
                        {phone.region}
                      </span>
                      <span className="mt-0.5 block font-display text-base font-bold text-fg">
                        {phone.display}
                      </span>
                    </div>
                    <Phone aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-4 rounded-xl border border-border-default bg-lavender/65 p-5 dark:bg-surface">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-3 text-sm font-semibold text-fg transition-colors hover:text-accent"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm font-semibold text-fg transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="flex items-start gap-3 text-sm text-fg-secondary">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                  <address className="not-italic">
                    <span className="block font-semibold text-fg">{SITE_CONFIG.address.label}</span>
                    {SITE_CONFIG.address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
