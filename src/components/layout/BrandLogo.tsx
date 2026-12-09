import { useId } from "react";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  tone?: "auto" | "light";
  showTagline?: boolean;
  className?: string;
}

/**
 * Geometric placeholder agency emblem and wordmark.
 */
export function BrandLogo({ tone = "auto", showTagline = false, className }: BrandLogoProps) {
  const gradientId = useId();
  const textColor = tone === "light" ? "text-white" : "text-fg";
  const subColor = tone === "light" ? "text-white/70" : "text-fg-muted";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="size-9 shrink-0 drop-shadow-sm"
        fill="none"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#BE1960" />
            <stop offset="55%" stopColor="#7B1FA2" />
            <stop offset="100%" stopColor="#4A1A7A" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="10" fill={`url(#${gradientId})`} />
        <path d="M18 7.5L27 26.5H22.2L18 17.2L13.8 26.5H9L18 7.5Z" fill="#FFFFFF" />
        <circle cx="18" cy="24.2" r="2.2" fill="#FF5C9A" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-lg font-extrabold tracking-tight", textColor)}>
          {SITE_CONFIG.brandName}
        </span>
        {showTagline ? (
          <span className={cn("mt-1 text-[10px] font-bold tracking-[0.18em] uppercase", subColor)}>
            Creative • Digital • AI
          </span>
        ) : null}
      </span>
    </span>
  );
}
