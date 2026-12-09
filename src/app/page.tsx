import { ArrowRight, Layers, Sparkles } from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Container,
  Input,
  Section,
  Select,
  Textarea,
} from "@/components/ui";
import { DESIGN_SYSTEM_PREVIEW, SITE_CONFIG } from "@/data/site";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/90 backdrop-blur-xl">
        <Container
          as="nav"
          aria-label="Primary"
          className="flex h-20 items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-gradient font-display text-sm font-extrabold text-white shadow-cta">
              B
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </span>
          </div>

          <ul className="hidden items-center gap-1 md:flex">
            {SITE_CONFIG.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-pill px-4 py-2 text-[15px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <Button href="#proposal" size="sm" rightIcon={<ArrowRight className="size-4" />}>
            Get a Proposal
          </Button>
        </Container>
      </header>

      <main className="flex-1">
        {/* Hero & Dark Surface Form Preview */}
        <Section surface="dark" spacing="spacious" grain id="foundation">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col items-start gap-6 lg:col-span-7">
                <Badge variant="glass" size="md" dot>
                  {DESIGN_SYSTEM_PREVIEW.eyebrow}
                </Badge>

                <h1 className="font-display text-[length:var(--text-display-xl)] leading-[var(--text-display-xl--line-height)] font-extrabold tracking-[var(--text-display-xl--letter-spacing)] text-white">
                  {DESIGN_SYSTEM_PREVIEW.headingPrefix}
                  <span className="text-gradient-light">{DESIGN_SYSTEM_PREVIEW.headingAccent}</span>
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-on-dark-muted sm:text-lg">
                  {DESIGN_SYSTEM_PREVIEW.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    href="#primitives"
                    size="lg"
                    rightIcon={<ArrowRight className="size-4" />}
                  >
                    {DESIGN_SYSTEM_PREVIEW.primaryCta}
                  </Button>
                  <Button href="#faq" variant="secondary" surface="dark" size="lg">
                    {DESIGN_SYSTEM_PREVIEW.secondaryCta}
                  </Button>
                  <Button
                    href="#tokens"
                    variant="ghost"
                    surface="dark"
                    size="lg"
                    leftIcon={<Layers className="size-4" />}
                  >
                    {DESIGN_SYSTEM_PREVIEW.ghostCta}
                  </Button>
                </div>

                <dl className="grid w-full grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
                  {DESIGN_SYSTEM_PREVIEW.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-xs font-medium text-white/70">{metric.label}</dt>
                      <dd className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-5" id="proposal">
                <div className="rounded-xl border border-white/15 bg-slate-900/85 p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold tracking-[0.22em] text-magenta-light uppercase">
                        Form Primitives (Dark)
                      </p>
                      <h2 className="mt-1 font-display text-xl font-bold text-white">
                        Project Brief Preview
                      </h2>
                    </div>
                    <Sparkles aria-hidden="true" className="size-5 text-magenta-light" />
                  </div>

                  <form className="flex flex-col gap-4" action="#proposal">
                    <Input
                      name="previewName"
                      label="Full name"
                      placeholder="Jordan Rivera"
                      surface="dark"
                      required
                    />
                    <Input
                      name="previewEmail"
                      type="email"
                      label="Work email"
                      placeholder="jordan@company.com"
                      surface="dark"
                      required
                    />
                    <Select
                      name="previewService"
                      label="Primary capability"
                      placeholder="Select a service..."
                      defaultValue=""
                      options={DESIGN_SYSTEM_PREVIEW.serviceOptions}
                      surface="dark"
                      required
                    />
                    <Textarea
                      name="previewBrief"
                      label="Project goals"
                      placeholder="Tell us about your timeline and targets..."
                      surface="dark"
                      rows={3}
                    />
                    <Button type="submit" fullWidth size="lg">
                      Submit Preview Form
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Design Tokens & Adaptive Surface Primitives */}
        <Section surface="default" spacing="default" id="tokens">
          <Container>
            <div className="flex flex-col gap-10">
              <div className="max-w-2xl">
                <Badge variant="brand" uppercase>
                  Design Tokens
                </Badge>
                <h2 className="mt-3 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
                  Adaptive light &amp; dark theme tokens
                </h2>
                <p className="mt-3 text-base leading-relaxed text-fg-secondary">
                  Semantic surfaces, WCAG AA text contrast, radii, and shadows respond automatically
                  to{" "}
                  <code className="rounded-sm bg-muted px-1.5 py-0.5 text-sm">
                    prefers-color-scheme
                  </code>
                  .
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {DESIGN_SYSTEM_PREVIEW.swatches.map((swatch) => (
                  <div
                    key={swatch.token}
                    className="flex items-center gap-4 rounded-lg border border-border-default bg-surface p-4 shadow-card"
                  >
                    <div
                      aria-hidden="true"
                      className={`size-12 shrink-0 rounded-md ${swatch.swatchClass}`}
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-fg">{swatch.label}</p>
                      <p className="truncate font-mono text-xs text-accent">{swatch.token}</p>
                      <p className="mt-0.5 text-xs text-fg-muted">{swatch.role}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                id="primitives"
                className="grid gap-8 rounded-xl border border-border-default bg-surface p-6 shadow-card lg:grid-cols-2 lg:p-8"
              >
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-fg">Buttons &amp; Badges</h3>
                    <p className="mt-1 text-sm text-fg-secondary">
                      Primary, secondary, and ghost variants plus semantic badge pills.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary">Primary Action</Button>
                    <Button variant="secondary">Secondary Action</Button>
                    <Button variant="ghost">Ghost Action</Button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Badge variant="brand" dot>
                      Brand Pill
                    </Badge>
                    <Badge variant="solid">Solid Gradient</Badge>
                    <Badge variant="neutral">Neutral Tag</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    name="lightInput"
                    label="Company Name"
                    placeholder="Acme Robotics"
                    helperText="Adaptive light/dark input field"
                  />
                  <Select
                    name="lightSelect"
                    label="Budget Tier"
                    defaultValue="growth"
                    options={[
                      { value: "starter", label: "$15k – $30k" },
                      { value: "growth", label: "$30k – $75k" },
                      { value: "enterprise", label: "$75k+" },
                    ]}
                  />
                  <div className="sm:col-span-2">
                    <Textarea
                      name="lightTextarea"
                      label="Scope Notes"
                      placeholder="Validated with accessible labels and error states..."
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Lavender Section + FAQ Accordion */}
        <Section surface="lavender" spacing="default" id="faq">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <Badge variant="brand" uppercase>
                  Architecture FAQ
                </Badge>
                <h2 className="mt-3 font-display text-[length:var(--text-heading-lg)] leading-[var(--text-heading-lg--line-height)] font-extrabold tracking-[var(--text-heading-lg--letter-spacing)] text-fg">
                  Phase 0 engineering standards
                </h2>
                <p className="mt-3 text-base leading-relaxed text-fg-secondary">
                  Server-first components, typed data modules, and keyboard-accessible motion
                  controls ready for upcoming homepage phases.
                </p>
              </div>

              <div className="lg:col-span-7">
                <Accordion
                  items={DESIGN_SYSTEM_PREVIEW.faqItems}
                  defaultOpenIds={["phase-0-stack"]}
                />
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <footer className="border-t border-white/10 bg-dark-gradient py-8 text-white">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-display text-sm font-bold">{SITE_CONFIG.brandName}</p>
          <p className="text-xs text-white/75">
            Phase 0 Foundation • Next.js 15 • Tailwind CSS v4 • WCAG AA
          </p>
        </Container>
      </footer>
    </div>
  );
}
