import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface = "default" | "muted" | "lavender" | "dark" | "outcomes" | "brand";
export type SectionSpacing = "none" | "compact" | "default" | "spacious";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  grain?: boolean;
  children: ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-page text-fg",
  muted: "bg-muted text-fg",
  lavender: "bg-lavender text-fg",
  dark: "bg-dark-gradient text-on-dark",
  outcomes: "bg-outcomes-gradient text-on-dark",
  brand: "bg-brand-gradient text-on-dark",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "",
  compact: "py-12 sm:py-16",
  default: "py-16 sm:py-20 lg:py-24",
  spacious: "py-20 sm:py-24 lg:py-28",
};

/**
 * Semantic page section wrapper providing alternating surface palettes and vertical rhythm.
 */
export function Section({
  surface = "default",
  spacing = "default",
  grain = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-x-clip",
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        grain && "grain",
        className
      )}
      {...props}
    >
      {grain ? <div className="relative z-10">{children}</div> : children}
    </section>
  );
}
