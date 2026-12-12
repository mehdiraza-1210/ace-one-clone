"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { HERO_DATA } from "@/data/home-top";

/**
 * Secondary hero CTA button opening an accessible agency showreel highlights dialog.
 */
export function ShowreelModalTrigger() {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const raf = requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setOpen(false);
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        cancelAnimationFrame(raf);
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }

    return undefined;
  }, [open]);

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="secondary"
        surface="dark"
        size="lg"
        leftIcon={<Play className="size-4 fill-current" />}
        onClick={() => setOpen(true)}
      >
        {HERO_DATA.secondaryCta.label}
      </Button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-white/20 bg-dark-gradient p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <Badge variant="glass" dot>
                  {HERO_DATA.showreelModal.eyebrow}
                </Badge>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close work highlights modal"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-10 items-center justify-center rounded-pill border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>

              <h2 id={titleId} className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
                {HERO_DATA.showreelModal.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                {HERO_DATA.showreelModal.description}
              </p>

              <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                {HERO_DATA.showreelModal.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-white/15 bg-white/[0.06] p-4"
                  >
                    <dd className="font-display text-2xl font-extrabold text-magenta-light sm:text-3xl">
                      {item.metric}
                    </dd>
                    <dt className="mt-1 text-xs leading-snug text-white/80">{item.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  href={HERO_DATA.showreelModal.primaryHref}
                  onClick={() => setOpen(false)}
                  rightIcon={<ArrowRight className="size-4" />}
                >
                  {HERO_DATA.showreelModal.primaryLabel}
                </Button>
                <Button
                  href={HERO_DATA.showreelModal.secondaryHref}
                  variant="secondary"
                  surface="dark"
                  onClick={() => setOpen(false)}
                >
                  {HERO_DATA.showreelModal.secondaryLabel}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
