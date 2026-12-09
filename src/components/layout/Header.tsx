"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui";
import { MEGA_MENU_FEATURED, SERVICES } from "@/data/services";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/cn";
import { BrandLogo } from "./BrandLogo";
import { ServiceIcon } from "./ServiceIcon";
import { WhatsAppIcon } from "./SocialIcons";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Sticky global navigation header with Services mega-menu and accessible full-screen mobile drawer.
 */
export function Header() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  const megaMenuContainerRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasDrawerOpenRef = useRef(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 12);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!megaMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaMenuOpen(false);
        servicesTriggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        megaMenuContainerRef.current &&
        !megaMenuContainerRef.current.contains(event.target as Node)
      ) {
        setMegaMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [megaMenuOpen]);

  useEffect(() => {
    if (drawerOpen) {
      wasDrawerOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const focusTimer = requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const handleDrawerKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setDrawerOpen(false);
          return;
        }

        if (event.key !== "Tab" || !drawerRef.current) return;
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      };

      document.addEventListener("keydown", handleDrawerKeyDown);

      return () => {
        cancelAnimationFrame(focusTimer);
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", handleDrawerKeyDown);
      };
    }

    if (wasDrawerOpenRef.current) {
      wasDrawerOpenRef.current = false;
      menuButtonRef.current?.focus();
    }

    return undefined;
  }, [drawerOpen]);

  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current) {
        clearTimeout(hoverCloseTimerRef.current);
      }
    };
  }, []);

  const clearHoverTimer = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const openMegaMenu = () => {
    clearHoverTimer();
    setMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    clearHoverTimer();
    hoverCloseTimerRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 140);
  };

  const isPathActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const servicesActive = isPathActive("/services");
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-pill focus:bg-brand-gradient focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-semibold focus:text-white focus:shadow-cta focus:outline-2 focus:outline-offset-2 focus:outline-ring-focus"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-40 h-20 w-full transition-all duration-200 motion-reduce:transition-none",
          isScrolled
            ? "border-b border-border-default bg-page/85 shadow-header backdrop-blur-xl"
            : "border-b border-border-subtle bg-page/95"
        )}
      >
        <div
          ref={megaMenuContainerRef}
          className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-8"
        >
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.brandName} home`}
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring-focus"
          >
            <BrandLogo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            <div onMouseEnter={openMegaMenu} onMouseLeave={scheduleCloseMegaMenu}>
              <button
                ref={servicesTriggerRef}
                type="button"
                aria-expanded={megaMenuOpen}
                aria-controls="services-mega-menu"
                aria-haspopup="true"
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-pill px-3.5 py-2 text-[15px] font-medium transition-colors duration-150 motion-reduce:transition-none xl:px-4",
                  servicesActive || megaMenuOpen
                    ? "bg-tint text-accent"
                    : "text-fg hover:bg-tint/60 hover:text-accent"
                )}
              >
                <span>Services</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 transition-transform duration-200 motion-reduce:transition-none",
                    megaMenuOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {megaMenuOpen ? (
                  <motion.div
                    id="services-mega-menu"
                    role="region"
                    aria-label="Services directory"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : { duration: 0.18, ease: "easeOut" }
                    }
                    className="absolute inset-x-5 top-full z-50 pt-2 sm:inset-x-6 lg:inset-x-8"
                  >
                    <div className="overflow-hidden rounded-xl border border-border-default bg-surface p-6 shadow-card-hover">
                      <div className="mb-4 flex items-center justify-between gap-4 border-b border-border-subtle pb-3">
                        <p className="font-display text-xs font-extrabold tracking-[0.22em] text-accent uppercase">
                          12 Specialized Agency Capabilities
                        </p>
                        <Link
                          href="/services"
                          onClick={() => setMegaMenuOpen(false)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg transition-colors hover:text-accent"
                        >
                          <span>View all services</span>
                          <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                      </div>

                      <div className="grid gap-6 lg:grid-cols-12">
                        <div className="grid grid-cols-2 gap-2 lg:col-span-8 xl:grid-cols-3">
                          {SERVICES.map((service) => (
                            <Link
                              key={service.slug}
                              href={service.href}
                              onClick={() => setMegaMenuOpen(false)}
                              className={cn(
                                "group flex items-start gap-3 rounded-lg border border-transparent p-2.5 transition-colors hover:border-border-default hover:bg-lavender",
                                isPathActive(service.href) && "border-accent/25 bg-lavender"
                              )}
                            >
                              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-tint text-accent transition-transform duration-150 group-hover:scale-105 motion-reduce:transform-none">
                                <ServiceIcon name={service.icon} className="size-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="block font-display text-sm font-bold text-fg group-hover:text-accent">
                                  {service.title}
                                </span>
                                <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-fg-muted">
                                  {service.shortDescription}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>

                        <div className="flex flex-col justify-between rounded-lg bg-dark-gradient p-5 text-white lg:col-span-4">
                          <div>
                            <p className="text-[11px] font-bold tracking-[0.22em] text-magenta-light uppercase">
                              {MEGA_MENU_FEATURED.eyebrow}
                            </p>
                            <p className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white">
                              {MEGA_MENU_FEATURED.metric}
                            </p>
                            <p className="text-xs font-medium text-white/75">
                              {MEGA_MENU_FEATURED.metricLabel}
                            </p>
                            <h3 className="mt-4 font-display text-lg font-bold text-white">
                              {MEGA_MENU_FEATURED.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                              {MEGA_MENU_FEATURED.summary}
                            </p>
                          </div>

                          <div className="mt-5 pt-2">
                            <Button
                              href={MEGA_MENU_FEATURED.href}
                              onClick={() => setMegaMenuOpen(false)}
                              size="sm"
                              fullWidth
                              rightIcon={<ArrowRight className="size-4" />}
                            >
                              {MEGA_MENU_FEATURED.ctaLabel}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {SITE_CONFIG.headerNav.map((item) => {
              const active = isPathActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-pill px-3.5 py-2 text-[15px] font-medium transition-colors duration-150 motion-reduce:transition-none xl:px-4",
                    active ? "bg-tint text-accent" : "text-fg hover:bg-tint/60 hover:text-accent"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message us on WhatsApp"
              title="Message us on WhatsApp"
              className="inline-flex size-10 items-center justify-center rounded-pill border border-border-default bg-surface text-emerald-700 transition-colors hover:border-emerald-600/40 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
            >
              <WhatsAppIcon className="size-4.5" />
            </a>

            <a
              href={SITE_CONFIG.primaryPhone.href}
              aria-label={`Call ${SITE_CONFIG.primaryPhone.display}`}
              title={`Call ${SITE_CONFIG.primaryPhone.display}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-border-default bg-surface px-3 py-2 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Phone aria-hidden="true" className="size-4 shrink-0 text-accent" />
              <span className="hidden xl:inline">{SITE_CONFIG.primaryPhone.display}</span>
            </a>

            <Button href="/get-proposal" size="sm" rightIcon={<ArrowRight className="size-4" />}>
              Get a Free Proposal
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Button href="/get-proposal" size="sm" className="hidden sm:inline-flex">
              Get a Free Proposal
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex size-11 items-center justify-center rounded-pill border border-border-default bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18 }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-page text-fg lg:hidden"
          >
            <div className="sticky top-0 z-10 flex h-20 shrink-0 items-center justify-between border-b border-border-subtle bg-page/95 px-5 backdrop-blur-xl sm:px-6">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                aria-label={`${SITE_CONFIG.brandName} home`}
              >
                <BrandLogo />
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex size-11 items-center justify-center rounded-pill border border-border-default bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col gap-6 px-5 py-6 sm:px-6">
              <div className="rounded-lg border border-border-default bg-surface p-3">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-list"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex min-h-11 w-full items-center justify-between rounded-md px-2 py-2 text-left font-display text-base font-bold text-fg"
                >
                  <span>Services (12)</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-5 text-accent transition-transform duration-200 motion-reduce:transition-none",
                      mobileServicesOpen && "rotate-180"
                    )}
                  />
                </button>

                {mobileServicesOpen ? (
                  <div
                    id="mobile-services-list"
                    className="mt-2 flex flex-col gap-1 border-t border-border-subtle pt-2"
                  >
                    <Link
                      href="/services"
                      onClick={() => setDrawerOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-md px-2.5 py-2 text-sm font-semibold text-accent hover:bg-tint"
                    >
                      <span>All Services Overview</span>
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>

                    <div className="grid gap-1 sm:grid-cols-2">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={service.href}
                          onClick={() => setDrawerOpen(false)}
                          className="flex min-h-11 items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-fg hover:bg-lavender hover:text-accent"
                        >
                          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-sm bg-tint text-accent">
                            <ServiceIcon name={service.icon} className="size-3.5" />
                          </span>
                          <span className="truncate">{service.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <ul className="flex flex-col gap-1">
                {SITE_CONFIG.headerNav.map((item) => {
                  const active = isPathActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between rounded-lg px-4 py-3 font-display text-lg font-bold transition-colors",
                          active
                            ? "bg-tint text-accent"
                            : "text-fg hover:bg-lavender hover:text-accent"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight aria-hidden="true" className="size-4 opacity-60" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-3 border-t border-border-subtle pt-6">
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={SITE_CONFIG.primaryPhone.href}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border border-border-control bg-surface px-4 py-2.5 text-sm font-semibold text-fg"
                  >
                    <Phone aria-hidden="true" className="size-4 text-accent" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border border-border-control bg-surface px-4 py-2.5 text-sm font-semibold text-fg"
                  >
                    <WhatsAppIcon className="size-4 text-emerald-600 dark:text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <Button
                  href="/get-proposal"
                  onClick={() => setDrawerOpen(false)}
                  fullWidth
                  size="lg"
                  rightIcon={<ArrowRight className="size-4" />}
                >
                  Get a Free Proposal
                </Button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
