import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "brand" | "solid" | "neutral" | "outline" | "glass";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  uppercase?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  brand: "bg-tint text-accent border border-magenta/20",
  solid: "bg-brand-gradient text-on-accent border border-transparent shadow-sm",
  neutral: "bg-muted text-fg-secondary border border-border-default",
  outline: "bg-transparent text-fg border border-border-control",
  glass: "bg-white/10 text-on-dark border border-white/20 backdrop-blur-sm",
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-3 py-1 text-xs",
  md: "px-3.5 py-1.5 text-xs",
};

/**
 * Pill badge for category eyebrows, status indicators, and metric tags.
 */
export function Badge({
  variant = "brand",
  size = "sm",
  dot = false,
  uppercase = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill leading-none",
        uppercase ? "font-bold tracking-[0.22em] uppercase" : "font-medium tracking-normal",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            variant === "glass" || variant === "solid" ? "bg-magenta-light" : "bg-accent"
          )}
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}
