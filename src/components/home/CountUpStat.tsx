"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface CountUpStatProps {
  target: number;
  prefix?: string;
  suffix?: string;
  formatCommas?: boolean;
  durationMs?: number;
  className?: string;
}

function formatStatValue(value: number, formatCommas: boolean): string {
  return formatCommas ? value.toLocaleString("en-US") : String(value);
}

/**
 * Counts up a numeric KPI via IntersectionObserver + rAF, staying static under reduced-motion.
 */
export function CountUpStat({
  target,
  prefix = "",
  suffix = "",
  formatCommas = false,
  durationMs = 1350,
  className,
}: CountUpStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || hasAnimatedRef.current) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || hasAnimatedRef.current) {
          return;
        }

        hasAnimatedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(eased * target));

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValue(target);
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [durationMs, shouldReduceMotion, target]);

  const currentNumber = shouldReduceMotion ? target : displayValue;
  const formattedVisible = `${prefix}${formatStatValue(currentNumber, formatCommas)}${suffix}`;
  const formattedFinal = `${prefix}${formatStatValue(target, formatCommas)}${suffix}`;

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span className="sr-only">{formattedFinal}</span>
      <span aria-hidden="true">{formattedVisible}</span>
    </span>
  );
}
