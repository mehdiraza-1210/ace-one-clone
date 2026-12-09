import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { BrandLogo } from "./BrandLogo";
import { NewsletterForm } from "./NewsletterForm";
import { SocialIcon } from "./SocialIcons";

/**
 * Global site footer with contact details, social channels, navigation columns, and newsletter signup.
 */
export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-dark-gradient grain relative overflow-hidden border-t border-white/10 text-white">
      <Container className="relative z-10 pt-16 pb-28 sm:pt-20 md:pb-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand, Contact Channels & Socials */}
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-4">
            <div>
              <Link
                href="/"
                aria-label={`${SITE_CONFIG.brandName} home`}
                className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta-light"
              >
                <BrandLogo tone="light" showTagline />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
                {SITE_CONFIG.footerBlurb}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="group flex flex-col rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 transition-colors hover:border-magenta-light/50 hover:bg-white/[0.08]"
                >
                  <span className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">
                    {phone.region}
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-magenta-light">
                    <Phone aria-hidden="true" className="size-3.5 shrink-0 text-magenta-light" />
                    <span>{phone.display}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 text-sm text-white/80">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex w-fit items-center gap-2 transition-colors hover:text-magenta-light"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0 text-magenta-light" />
                <span>{SITE_CONFIG.email}</span>
              </a>

              <div className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-magenta-light" />
                <address className="not-italic">
                  <span className="sr-only">{SITE_CONFIG.address.label}: </span>
                  {SITE_CONFIG.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-bold tracking-[0.2em] text-white/65 uppercase">
                Connect
              </p>
              <ul className="flex flex-wrap gap-2">
                {SITE_CONFIG.socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      title={social.label}
                      className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] text-white/85 transition-all hover:-translate-y-0.5 hover:border-magenta-light hover:bg-magenta/25 hover:text-white motion-reduce:transform-none"
                    >
                      <SocialIcon platform={social.platform} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 12 Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-extrabold tracking-[0.2em] text-magenta-light uppercase">
              Services
            </h2>
            <ul className="mt-4 grid gap-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="inline-flex py-0.5 text-sm text-white/80 transition-colors hover:text-white hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links Column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-extrabold tracking-[0.2em] text-magenta-light uppercase">
              Company
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {SITE_CONFIG.footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex py-0.5 text-sm text-white/80 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Monthly Newsletter */}
          <div className="sm:col-span-2 lg:col-span-3">
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-5">
            {SITE_CONFIG.legalLinks.map((legal) => (
              <li key={legal.href}>
                <Link
                  href={legal.href}
                  className="transition-colors hover:text-white hover:underline"
                >
                  {legal.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
