import { Container, Section } from "@/components/ui";
import { CLIENT_LOGOS_DATA, type ClientGlyph, type ClientLogoItem } from "@/data/home-top";

function LogoGlyph({ glyph, color }: { glyph: ClientGlyph; color: string }) {
  switch (glyph) {
    case "spark":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill={color}>
          <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
        </svg>
      );
    case "prism":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <polygon
            points="12,3 21,19 3,19"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="14" r="2.2" fill={color} />
        </svg>
      );
    case "pulse":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <path
            d="M3 12H7L10 5L14 19L17 12H21"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "orbit":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <circle cx="12" cy="12" r="7" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="2.5" fill={color} />
        </svg>
      );
    case "grid":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill={color}>
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" fillOpacity="0.65" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" fillOpacity="0.65" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "hex":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <polygon
            points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wave":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <path
            d="M3 9C5.5 6.5 8.5 6.5 11 9C13.5 11.5 16.5 11.5 19 9"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M5 15C7.5 12.5 10.5 12.5 13 15C15.5 17.5 18.5 17.5 21 15"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "arch":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <path
            d="M5 20V11A7 7 0 0 1 19 11V20"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2" fill={color} />
        </svg>
      );
  }
}

function ClientLogoBadge({ logo }: { logo: ClientLogoItem }) {
  return (
    <div
      tabIndex={0}
      className="group flex h-14 shrink-0 items-center gap-2.5 rounded-lg border border-border-default bg-surface px-5 opacity-70 grayscale transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:opacity-100 hover:shadow-card hover:grayscale-0 focus-visible:opacity-100 focus-visible:grayscale-0 motion-reduce:transform-none"
    >
      <LogoGlyph glyph={logo.glyph} color={logo.accentColor} />
      <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap text-fg">
        {logo.name}
      </span>
    </div>
  );
}

/**
 * Section 2: Infinite grayscale-to-color client logo marquee pausing on hover.
 */
export function LogoMarqueeSection() {
  return (
    <Section surface="default" spacing="compact" className="border-b border-border-subtle">
      <Container>
        <p className="text-center font-display text-xs font-extrabold tracking-[0.26em] text-fg-muted uppercase">
          {CLIENT_LOGOS_DATA.eyebrow}
        </p>
      </Container>

      <div className="marquee-container mt-6" aria-label="Client logos">
        <div className="marquee-track py-1">
          <div className="flex shrink-0 flex-wrap justify-center gap-3 pr-3 sm:gap-4 sm:pr-4 motion-safe:flex-nowrap">
            {CLIENT_LOGOS_DATA.logos.map((logo) => (
              <ClientLogoBadge key={logo.id} logo={logo} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4 motion-reduce:hidden"
          >
            {CLIENT_LOGOS_DATA.logos.map((logo) => (
              <ClientLogoBadge key={`${logo.id}-duplicate`} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
