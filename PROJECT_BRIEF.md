# Project Brief — {{BRAND_NAME}} Agency Website

> **MANDATORY RULE FOR EVERY PHASE:** Re-read this entire file (`PROJECT_BRIEF.md`) first before planning, scaffolding, or editing any code in any later phase.

---

## 1. Overview

We are building a marketing website for a full-service **creative, digital, and AI technology agency** in structured phases.

- **Placeholder Brand:** `{{BRAND_NAME}}` (global placeholder — replace in the final polish phase or via `NEXT_PUBLIC_BRAND_NAME`)
- **Reference Inspiration:** Layout geometry, visual hierarchy, and section cadence modeled on `https://aceone-website.vercel.app/` **for structure and section order ONLY**.
- **Originality Requirement:** All copy, logos, client testimonials, case studies, team details, and metrics must be 100% original placeholder/agency content stored cleanly in `src/data/*.ts`. Never copy brand names, trademarks, phone numbers, or literal text from the reference site.

---

## 2. Tech Stack

| Layer               | Technology                                                                       |
| :------------------ | :------------------------------------------------------------------------------- |
| Framework           | Next.js 15 (App Router, `next/image`, `next/font`)                               |
| Language            | TypeScript (`strict: true`, absolute imports `@/*`)                              |
| Styling             | Tailwind CSS v4 (`@tailwindcss/postcss`, `@theme inline`, CSS custom properties) |
| Animation           | Framer Motion (`MotionConfig reducedMotion="user"`, `useReducedMotion`)          |
| Icons               | `lucide-react`                                                                   |
| Forms & Validation  | `react-hook-form` + `zod` + `@hookform/resolvers`                                |
| Database & ORM      | Prisma + PostgreSQL (Supabase pooled + direct URLs)                              |
| Transactional Email | Resend                                                                           |
| Tooling             | ESLint 9 (`eslint-config-next` + `eslint-config-prettier`), Prettier             |

---

## 3. Folder Structure

```text
├── prisma/
│   └── schema.prisma         # PostgreSQL data models (Lead w/ LeadStatus enum, Subscriber)
├── src/
│   ├── app/                  # App Router pages, layouts, metadata, API routes (/api/proposal, /api/newsletter), globals.css
│   ├── components/
│   │   ├── home/             # Homepage section modules (Sections 1–14)
│   │   ├── layout/           # Global shell: MotionProvider, Header, Footer, MobileBar, ContactForm, NewsletterForm
│   │   └── ui/               # Reusable design-system primitives (Button, Input, Select, Textarea, Badge, Container, Section, Accordion)
│   ├── data/                 # Typed content modules (*.ts) until full CMS/DB integration
│   └── lib/                  # Utilities, validations, rate-limit, Resend email & singletons (cn.ts, prisma.ts, resend.ts)
├── .env.example              # Documented environment variable template
├── README.md                 # Setup, Prisma migrate steps, and form testing guide
├── .prettierrc               # Prettier formatting configuration
├── eslint.config.mjs         # ESLint flat config
├── next.config.ts            # Next.js configuration
├── postcss.config.mjs        # Tailwind v4 PostCSS plugin
├── tsconfig.json             # Strict TypeScript config with @/* alias
└── PROJECT_BRIEF.md          # Single source of truth (re-read first every phase)
```

---

## 4. Engineering & UX Rules

1. **Server Components by default:** Every page and component is a React Server Component unless interactivity, hooks, or browser APIs strictly require `"use client"`. Push `"use client"` leaves as far down the component tree as possible.
2. **Data from `src/data/*.ts`:** All copy, navigation items, services, case studies, metrics, testimonials, and FAQs live in strongly typed `src/data/*.ts` modules during UI phases. Form/lead database persistence (`Lead`, `Subscriber`) is wired in Phase 5.
3. **Respect `prefers-reduced-motion`:**
   - Wrap the application in `<MotionConfig reducedMotion="user">`.
   - Use `useReducedMotion()` inside animated components (e.g., `Accordion`, marquees, scroll reveals).
   - Provide CSS `@media (prefers-reduced-motion: reduce)` fallbacks in `globals.css`.
4. **WCAG AA Accessibility:**
   - Maintain >= 4.5:1 text contrast and >= 3:1 large text / UI border contrast in **both** light and dark color schemes.
   - Use semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), proper heading hierarchy (`h1` -> `h2` -> `h3`), keyboard-accessible controls, visible `:focus-visible` outlines, and WAI-ARIA attributes on disclosures, tabs, modals, and form errors.
5. **Mobile-first Responsive Design:** Build base styles for `360px` mobile screens first, then progressively enhance at `768px` (`md`), `1024px` (`lg`), and `1440px` (`xl`/`2xl`). Ensure >= 44px touch targets on interactive controls and zero horizontal overflow at `360px`.
6. **Automatic Light/Dark Mode:** Support both light and dark modes automatically via `@media (prefers-color-scheme: dark)` overriding semantic CSS custom properties mapped through Tailwind v4 `@theme inline`.
7. **Asset & Font Discipline:** Always use `next/image` (with explicit dimensions or `aspect-*` containers) and `next/font/google` (`Inter` and `Plus Jakarta Sans` with CSS variable bindings and system fallbacks).
8. **Strict TypeScript & Clean Imports:** Zero `any`, zero unused imports/vars, use `@/*` path aliases everywhere.
9. **Quality Gates:** Run `npm run lint`, `npm run typecheck`, `npm run format:check`, and `npm run build` cleanly at the end of every phase.

---

## 5. Design System Tokens & Reference Layout Map

### Brand & Semantic Palette

- **Core Brand Colors:**
  - Navy: `#1B1740` (primary dark ink on light / dark card canvas)
  - Deep Navy: `#120F2E` / `#0C0D24` (deep dark canvas)
  - Ink (muted): `#5B5775`
  - Magenta (primary accent): `#BE1960`
  - Magenta Light: `#FF5C9A` (dark-surface highlights & dark-mode focus/accent)
  - Focus Ring (light): `#D81B60`
  - Plum: `#7B1FA2`
  - Grape: `#4A1A7A`
  - Lavender (alt light section): `#FAF5FF`
  - Tint (soft highlight): `#FFE9EE`
  - Cyan (AI telemetry highlight): `#22D3EE`
- **Light Mode Semantics:** Page `#FFFFFF`, Surface `#FFFFFF`, Muted `#F2F4F8`, Subtle `#FAFAFD`, Lavender `#FAF5FF`, Primary Text `#1B1740`, Secondary Text `#5B5775`, Accent `#BE1960`.
- **Dark Mode Semantics (`prefers-color-scheme: dark`):** Page `#0C0D24`, Surface `#141233`, Elevated `#1B1740`, Muted `#12102B`, Subtle `#161436`, Lavender `#191438`, Primary Text `#F8F7FC`, Secondary Text `#C5C1DE`, Muted Text `#9E99BD`, Accent `#FF6BA3`, Focus `#FF5C9A`.
- **Gradients:**
  - Brand CTA / Final CTA: `linear-gradient(135deg, #be1960 0%, #8f205f 45%, #4a1a7a 80%, #2b2f5c 100%)`
  - Dark Hero / AI / Footer: `linear-gradient(140deg, #1b1740 0%, #2a1458 55%, #4a1a7a 100%)`
  - Outcomes Radial: `radial-gradient(ellipse 70% 60% at 50% 50%, #3a326a 0%, #292e57 70%, #212547 100%)`

### Typography, Radii & Shadows

- **Fonts:** `Inter` (weights `400, 500, 600, 700` -> `--font-sans`) and `Plus Jakarta Sans` (weights `500, 600, 700, 800` -> `--font-display`).
- **Radii:** `6px` (`--radius-sm`), `12px` (`--radius-md`, inputs/selects/textareas), `16px` (`--radius-lg`, cards/tabs), `24px` (`--radius-xl`, feature/form cards), `9999px` (`--radius-pill`, buttons/badges).
- **Shadows:** `--shadow-card`, `--shadow-card-hover`, `--shadow-glow`, `--shadow-glow-lg`, `--shadow-cta`, `--shadow-cta-hover`, `--shadow-header`.

### Homepage Section Cadence (Structure Reference)

1. Fixed Header (Logo, 6 Nav Links w/ Services Mega-Menu, Contact Quick Actions, Proposal CTA; Mobile Menu)
2. Hero Split (Left Eyebrow Pill, Display H1, Subtitle, Dual CTAs + Right Glass Proposal Form + Bottom 5-Metric Trust Bar)
3. Client Logo Marquee (`bg-surface`)
4. Outcomes / Metrics Grid (`bg-outcomes-gradient`)
5. Services Bento + Specialized Capabilities Grid (`bg-lavender`)
6. Interactive Tabbed Case Studies Showcase (`bg-surface` + `bg-navy` feature panel)
7. Product & Systems Preview Marquee (`bg-muted`)
8. 4 Pillars / Why {{BRAND_NAME}} (`bg-surface` + 2x2 Pillar Cards)
9. Client Video Reviews Marquee (`bg-surface` + dark portrait cards)
10. Google / Client Rating Summary + Reviews Marquee (`bg-lavender`)
11. AI Agents & Automation Interactive Demo (`bg-dark-gradient`)
12. Tech Stack & Partner Certifications Marquee (`bg-subtle`)
13. Sticky Intro + FAQ Accordion (`bg-lavender`)
14. Final Proposal CTA + Full Lead Form w/ Currency Toggle (`bg-brand-gradient`)
15. Footer w/ Services/Company Columns, Contact Info, Social Links & Newsletter (`bg-dark-gradient`)
16. Mobile Sticky Bottom Action Bar (`md:hidden`)

### Target Route Map

- Primary: `/`, `/services`, `/industries`, `/work`, `/insights`, `/about`, `/contact`, `/get-proposal`
- Service Details: `/services/[slug]` (12 core disciplines)
- Case Study Details: `/work/[slug]`
- Legal: `/privacy`, `/terms`, `/cookies`

---

## 6. Phased Delivery Checklist

- [x] **Phase 0 — Foundation & Design System**
  - Scaffold Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, React Hook Form + Zod, Prisma + PostgreSQL, Resend.
  - Create `PROJECT_BRIEF.md`, folder structure (`src/app`, `src/components/{layout,home,ui}`, `src/data`, `src/lib`, `prisma/`).
  - Configure extracted design tokens in `src/app/globals.css` with Tailwind `@theme inline` and automatic light/dark mode (`prefers-color-scheme`).
  - Configure `Inter` and `Plus Jakarta Sans` via `next/font/google` with system fallbacks and `<MotionConfig reducedMotion="user">`.
  - Build UI primitives in `src/components/ui/`: `Button` (`primary` / `secondary` / `ghost`), `Input`, `Select`, `Textarea`, `Badge`, `Container`, `Section`, `Accordion`.
  - Configure ESLint, Prettier, `.env.example`, and verify `npm run lint`, `npm run typecheck`, and `npm run build`.

- [x] **Phase 1 — Global Layout Shell & Navigation**
  - Build `src/data/services.ts` (all 12 service slugs) and expand `src/data/site.ts` (4 regional phones, email, address, 8 socials, WhatsApp link builder, header/footer links, newsletter config).
  - Build `Header` (skip-to-content link, scroll blur, 12-service mega-menu with keyboard/ARIA navigation, accessible full-screen mobile drawer with focus trap) in `src/components/layout/`.
  - Build `Footer` (brand logo + blurb, 4 phones, email, address, 8 social icons, 12 Services links, 7 Company links incl. `/about#careers`, UI-only `"Growth notes, monthly"` newsletter form, legal bar) and `MobileActionBar` (`Call | WhatsApp | Get Quote`).
  - Wire layout shell into `src/app/layout.tsx` and add placeholder pages for all primary, service, work, and legal routes so zero links 404.

- [x] **Phase 2 — Homepage Top Fold (Hero, Logos, Outcomes, Services)**
  - Build `src/data/home-top.ts` (hero copy, 5 inline service links, trust row metrics, 19 placeholder client logos, 5 outcomes counters, 6 bento service cards + 2 mini-timelines, 4 specialized ROI cards).
  - Build `HeroSection` (lazy background video w/ SVG poster & reduced-motion fallback, React Hook Form + Zod 24-hour proposal form, `ShowreelModalTrigger`, trust row), `LogoMarqueeSection` (infinite CSS marquee pausing on hover), `ByTheNumbersSection` (`CountUpStat` via `IntersectionObserver`), `ServicesBentoSection` (6 bento cards + 2 animated `MiniTimeline` blocks), and `MoreRoiSection` (4 specialized cards + strategy call CTA) in `src/components/home/`.
  - Add scroll-reveal fade + 24px stagger helpers (`ScrollReveal`, `StaggerContainer`, `StaggerItem`) respecting `prefers-reduced-motion`.

- [x] **Phase 3 — Homepage Social Proof & Showcases**
  - Build `src/data/case-studies.ts`, `src/data/showcase.ts`, and `src/data/reviews.ts` (marked `PLACEHOLDER - replace` with Unsplash media configured in `next.config.ts`).
  - Build `CaseStudiesSection` & `CaseStudiesTabs` (9-client accessible ARIA tablist + featured dark panel + `"Want results like these?"` side CTA), `SystemsShowcaseSection` (2-row opposing image marquee with 8 cards + hover zoom), `WhyUsSection` (`"ONE CONNECTED TEAM"`, 3 check points, 4 numbered service-linked pillars), `VideoTestimonialsSection` & `VideoTestimonialsCarousel` (6 portrait `2:3` cards + focus-trapped modal video player with ESC), and `GoogleReviewsSection` (`4.9` rating bar, `"Write a Review"` CTA, auto-scrolling reviews pausing on hover).

- [x] **Phase 4 — Homepage AI Demo, Partners, FAQ & Final Proposal CTA**
  - Build `src/data/ai-demo.ts`, `src/data/partners.ts`, and `src/data/faq.ts` (marked `PLACEHOLDER - replace`, generic partner icons without trademarked logos, default `+92` country code, `PKR | AED | USD` currency slider configs).
  - Build `AiAgentsSection` & `AiAgentsChatDemo` (`"AI agents that work while your team sleeps"`, 4 feature bullets, simulated front-end `"Live demo"` chat with status/suggestion chips, disabled input, `"62% fewer manual tasks"` floating badge), `TechCertificationsSection` (`"Backed by industry-leading platforms"` generic-icon marquee), `FaqSection` (sticky intro + phone + 6-item `Accordion`), and `FinalCtaSection` & `FullProposalForm` (monthly scarcity badge, 3-step onboarding, testimonial quote, full validated proposal form with `+92` country code select and `PKR/AED/USD` range slider).
  - Compose all 14 sections in exact order in `src/app/page.tsx`.

- [x] **Phase 5 — Working Forms, Prisma Persistence & Resend Emails (incl. Phase 5b fix-ups)**
  - Define `Lead` (with `LeadStatus`: `NEW | CONTACTED | QUALIFIED | WON | LOST`) and `Subscriber` in `prisma/schema.prisma` using Supabase pooled `DATABASE_URL` + direct `DIRECT_URL` and `src/lib/prisma.ts`.
  - Build `src/lib/validations.ts` (shared Zod schemas for Hero, Full Proposal, Contact, Proposal API, and Newsletter), `src/lib/rate-limit.ts` (per-IP rate limiter), `src/lib/email.ts` (Resend admin notification + user auto-reply), and `src/lib/form-submit.ts`.
  - Build `POST /api/proposal` and `POST /api/newsletter` with Zod validation, honeypot filtering, IP rate limiting, Prisma DB writes, safe error-name-only logging, and Resend email dispatch.
  - Wire all 5 forms (Hero, Final CTA, `/get-proposal`, `/contact`, and Footer newsletter) with React Hook Form + Zod inline errors, loading states, and success/error states; enable `export const revalidate = 86400` on `/` and `/get-proposal` for fresh scarcity-month rendering; update `.env.example` and add `README.md`.

- [ ] **Phase 6 — Inner Pages & Dynamic Routes**
  - Build `/services` and `/services/[slug]` (12 disciplines), `/industries`, `/work` and `/work/[slug]`, `/insights`, `/about`, and `/privacy`, `/terms`, `/cookies`.
  - Add per-route SEO metadata, OpenGraph tags, and `sitemap.ts` / `robots.ts`.

- [ ] **Phase 7 — Final Brand Swap, Performance & WCAG QA**
  - Audit all breakpoints (`360px`, `768px`, `1024px`, `1440px`) in light and dark modes.
  - Run keyboard navigation, screen reader / ARIA, reduced-motion, and Lighthouse/Web Vitals audits.
  - Replace `{{BRAND_NAME}}` placeholder and finalize production deployment checklist.

- [ ] **Phase 8-12 (admin panel): NOT STARTED**
  - Admin phases will be customized from screenshots of the original admin panel. Do not start them.
