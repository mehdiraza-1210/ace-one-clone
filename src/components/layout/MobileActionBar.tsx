import Link from "next/link";
import { Phone, Send } from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "./SocialIcons";

/**
 * Sticky bottom conversion bar displayed on mobile screens.
 */
export function MobileActionBar() {
  const whatsAppUrl = getWhatsAppUrl();

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border-default bg-surface/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-16px_rgba(27,23,64,0.28)] backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={SITE_CONFIG.primaryPhone.href}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-border-default bg-page px-2 text-xs font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
        >
          <Phone aria-hidden="true" className="size-4 shrink-0 text-accent" />
          <span>Call</span>
        </a>

        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-border-default bg-page px-2 text-xs font-semibold text-fg transition-colors hover:border-emerald-600/50 hover:text-emerald-700 dark:hover:text-emerald-400"
        >
          <WhatsAppIcon className="size-4 text-emerald-600 dark:text-emerald-400" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/get-proposal"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-brand-gradient px-2 font-display text-xs font-bold text-white shadow-cta transition-transform active:scale-[0.98]"
        >
          <Send aria-hidden="true" className="size-3.5 shrink-0" />
          <span>Get Quote</span>
        </Link>
      </div>
    </div>
  );
}
