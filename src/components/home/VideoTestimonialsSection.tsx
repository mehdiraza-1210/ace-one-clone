import { Container, Section } from "@/components/ui";
import { VIDEO_TESTIMONIALS_DATA } from "@/data/reviews";
import { ScrollReveal } from "./ScrollReveal";
import { VideoTestimonialsCarousel } from "./VideoTestimonialsCarousel";

/**
 * Section 9: Portrait (2:3) looping client video testimonial carousel with modal playback.
 */
export function VideoTestimonialsSection() {
  return (
    <Section
      surface="default"
      spacing="default"
      id="video-testimonials"
      className="border-t border-border-subtle"
    >
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-[length:var(--text-eyebrow)] font-extrabold tracking-[0.26em] text-accent uppercase">
              {VIDEO_TESTIMONIALS_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
              {VIDEO_TESTIMONIALS_DATA.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-fg-secondary">
              {VIDEO_TESTIMONIALS_DATA.subtext}
            </p>
          </div>
        </ScrollReveal>
      </Container>

      <VideoTestimonialsCarousel />
    </Section>
  );
}
