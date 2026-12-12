"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { CASE_STUDIES_DATA } from "@/data/case-studies";
import { cn } from "@/lib/cn";

/**
 * Interactive accessible tab list + dark featured case study showcase panel.
 */
export function CaseStudiesTabs() {
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const items = CASE_STUDIES_DATA.items;
  const activeItem = items[activeIndex] ?? items[0];

  const focusTab = (index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight": {
        event.preventDefault();
        focusTab((index + 1) % items.length);
        break;
      }
      case "ArrowUp":
      case "ArrowLeft": {
        event.preventDefault();
        focusTab((index - 1 + items.length) % items.length);
        break;
      }
      case "Home": {
        event.preventDefault();
        focusTab(0);
        break;
      }
      case "End": {
        event.preventDefault();
        focusTab(items.length - 1);
        break;
      }
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="flex flex-col gap-5 lg:col-span-5">
        <div
          role="tablist"
          aria-label="Client case studies"
          aria-orientation="vertical"
          className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1"
        >
          {items.map((item, index) => {
            const isSelected = index === activeIndex;
            const tabId = `${baseId}-tab-${item.slug}`;
            const panelId = `${baseId}-panel-${item.slug}`;

            return (
              <button
                key={item.slug}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "flex min-h-14 w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-150 motion-reduce:transition-none",
                  isSelected
                    ? "border-accent/40 bg-lavender shadow-card"
                    : "border-border-default bg-surface hover:border-accent/25 hover:bg-lavender/50"
                )}
              >
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block truncate font-display text-sm font-bold sm:text-[15px]",
                      isSelected ? "text-accent" : "text-fg"
                    )}
                  >
                    {item.clientName}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-fg-muted">
                    {item.industry}
                  </span>
                </span>

                <span
                  className={cn(
                    "shrink-0 rounded-pill px-2.5 py-1 font-display text-xs font-extrabold tabular-nums",
                    isSelected ? "bg-brand-gradient text-white" : "bg-muted text-fg-secondary"
                  )}
                >
                  {item.metric}
                </span>
              </button>
            );
          })}
        </div>

        <aside className="rounded-xl border border-accent/25 bg-lavender p-6 shadow-card">
          <p className="font-display text-[11px] font-extrabold tracking-[0.22em] text-accent uppercase">
            {CASE_STUDIES_DATA.sideCta.eyebrow}
          </p>
          <h3 className="mt-2 font-display text-xl font-extrabold text-fg">
            {CASE_STUDIES_DATA.sideCta.heading}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
            {CASE_STUDIES_DATA.sideCta.description}
          </p>
          <div className="mt-4">
            <Button
              href={CASE_STUDIES_DATA.sideCta.href}
              size="md"
              rightIcon={<ArrowRight className="size-4" />}
            >
              {CASE_STUDIES_DATA.sideCta.buttonLabel}
            </Button>
          </div>
        </aside>
      </div>

      <div className="lg:sticky lg:top-24 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.slug}
            id={`${baseId}-panel-${activeItem.slug}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeItem.slug}`}
            tabIndex={0}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden rounded-xl border border-white/10 bg-navy text-white shadow-card-hover"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
              <Image
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />

              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.2em] text-magenta-light uppercase">
                    {activeItem.clientName} &bull; {activeItem.industry}
                  </p>
                  <p className="mt-1 font-display text-3xl leading-none font-extrabold text-white sm:text-4xl">
                    {activeItem.metric}{" "}
                    <span className="text-base font-semibold text-white/80">
                      {activeItem.metricLabel}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {activeItem.tags.map((tag) => (
                  <Badge key={tag} variant="glass" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h3 className="mt-4 font-display text-2xl leading-snug font-extrabold text-white sm:text-[26px]">
                {activeItem.headline}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-white/80">{activeItem.summary}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/15 pt-6">
                <Button
                  href={activeItem.caseStudyHref}
                  size="md"
                  rightIcon={<ArrowUpRight className="size-4" />}
                >
                  Read full case study
                </Button>
                <Button
                  href={activeItem.similarResultsHref}
                  variant="secondary"
                  surface="dark"
                  size="md"
                  rightIcon={<ArrowRight className="size-4" />}
                >
                  Get similar results
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
