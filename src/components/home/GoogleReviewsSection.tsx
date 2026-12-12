import { ExternalLink, Quote, Star } from "lucide-react";
import { Button, Container, Section } from "@/components/ui";
import { GOOGLE_REVIEWS_DATA, type GoogleReviewItem } from "@/data/reviews";
import { cn } from "@/lib/cn";
import { ScrollReveal } from "./ScrollReveal";

function FiveStars() {
  return (
    <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} aria-hidden="true" className="size-4 fill-current" />
      ))}
    </div>
  );
}

function GoogleReviewCard({ review }: { review: GoogleReviewItem }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col justify-between rounded-xl border border-border-default bg-surface p-5 shadow-card sm:w-[340px] sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex size-10 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold",
                review.avatarClass
              )}
            >
              {review.initials}
            </span>
            <div className="min-w-0">
              <h3 className="truncate font-display text-sm font-bold text-fg">{review.name}</h3>
              <p className="truncate text-xs text-fg-muted">
                {review.company} &middot; {review.relativeDate}
              </p>
            </div>
          </div>

          <Quote aria-hidden="true" className="size-4 shrink-0 text-accent/45" />
        </div>

        <div className="mt-3">
          <FiveStars />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>
    </article>
  );
}

/**
 * Section 10: 4.9 Google rating summary card + auto-scrolling review marquee pausing on hover.
 */
export function GoogleReviewsSection() {
  return (
    <Section surface="lavender" spacing="default" id="reviews">
      <Container>
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border-default bg-surface p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <div>
                <p className="font-display text-[length:var(--text-eyebrow)] font-extrabold tracking-[0.26em] text-accent uppercase">
                  {GOOGLE_REVIEWS_DATA.eyebrow}
                </p>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-display text-5xl leading-none font-extrabold tracking-tight text-fg sm:text-6xl">
                    {GOOGLE_REVIEWS_DATA.rating}
                  </span>
                  <div className="flex flex-col gap-1">
                    <FiveStars />
                    <span className="text-sm font-medium text-fg-secondary">
                      {GOOGLE_REVIEWS_DATA.basedOnLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <Button
              href={GOOGLE_REVIEWS_DATA.writeReviewHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
              rightIcon={<ExternalLink className="size-4" />}
            >
              {GOOGLE_REVIEWS_DATA.writeReviewLabel}
            </Button>
          </div>
        </ScrollReveal>
      </Container>

      <div className="marquee-container mt-8" aria-label="Verified client Google reviews">
        <div className="marquee-track marquee-slow py-2">
          <div className="flex shrink-0 flex-wrap justify-center gap-4 pr-4 motion-safe:flex-nowrap">
            {GOOGLE_REVIEWS_DATA.reviews.map((review) => (
              <GoogleReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4 motion-reduce:hidden">
            {GOOGLE_REVIEWS_DATA.reviews.map((review) => (
              <GoogleReviewCard key={`${review.id}-dup`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
