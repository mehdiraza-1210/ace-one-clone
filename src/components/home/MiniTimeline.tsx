"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { TimelineStep } from "@/data/home-top";
import { cn } from "@/lib/cn";

export interface MiniTimelineProps {
  title: string;
  steps: readonly TimelineStep[];
  tone: "dark" | "accent";
}

/**
 * Compact 4-step interactive workflow timeline embedded inside highlighted service bento cards.
 */
export function MiniTimeline({ title, steps, tone }: MiniTimelineProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || steps.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 2200);

    return () => clearInterval(timer);
  }, [shouldReduceMotion, steps.length]);

  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "mt-5 rounded-lg border p-3.5 sm:p-4",
        isDark
          ? "border-white/15 bg-white/[0.06]"
          : "border-border-default bg-lavender/75 dark:bg-white/[0.04]"
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={cn(
            "text-[11px] font-bold tracking-[0.18em] uppercase",
            isDark ? "text-magenta-light" : "text-accent"
          )}
        >
          {title}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium opacity-80">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse"
          />
          <span>{steps[activeIndex]?.label}</span>
        </span>
      </div>

      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={item.step}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "flex w-full flex-col rounded-md border px-2.5 py-2 text-left transition-all duration-200 motion-reduce:transition-none",
                  isDark
                    ? isActive
                      ? "border-magenta-light/70 bg-white/15 text-white shadow-sm"
                      : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25"
                    : isActive
                      ? "border-accent/45 bg-surface text-fg shadow-card"
                      : "border-border-subtle bg-surface/60 text-fg-secondary hover:border-border-default"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-bold",
                    isActive ? (isDark ? "text-magenta-light" : "text-accent") : "opacity-65"
                  )}
                >
                  {item.step}
                </span>
                <span className="mt-0.5 font-display text-xs font-bold">{item.label}</span>
                <span className="mt-0.5 line-clamp-1 text-[11px] opacity-75">{item.detail}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
