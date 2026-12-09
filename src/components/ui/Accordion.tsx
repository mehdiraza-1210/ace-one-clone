"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface AccordionProps {
  items: readonly AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIds?: readonly string[];
  className?: string;
}

/**
 * Accessible WAI-ARIA disclosure accordion respecting prefers-reduced-motion.
 */
export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const instanceId = useId();
  const shouldReduceMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<string[]>(() => [...defaultOpenIds]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isCurrentlyOpen = prev.includes(id);
      if (isCurrentlyOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${instanceId}-trigger-${item.id}`;
        const panelId = `${instanceId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-lg border bg-surface transition-colors duration-200 motion-reduce:transition-none",
              isOpen ? "border-accent/45 shadow-card" : "border-border-default"
            )}
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex min-h-14 w-full items-center justify-between gap-4 rounded-lg px-5 py-4 text-left font-display text-base font-bold text-fg transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring-focus sm:px-6 sm:text-lg"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 text-accent transition-transform duration-200 motion-reduce:transition-none",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={
                    shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: "easeInOut" }
                  }
                  className="overflow-hidden"
                >
                  <div className="border-t border-border-subtle px-5 pt-3.5 pb-5 text-[15px] leading-relaxed text-fg-secondary sm:px-6">
                    {item.answer}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
