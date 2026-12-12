import Image from "next/image";
import { Badge, Container, Section } from "@/components/ui";
import { SHOWCASE_DATA, type ShowcaseCardItem } from "@/data/showcase";
import { ScrollReveal } from "./ScrollReveal";

function ShowcaseImageCard({ item }: { item: ShowcaseCardItem }) {
  return (
    <figure className="group relative aspect-[16/10] w-[78vw] shrink-0 overflow-hidden rounded-xl border border-border-default bg-navy-950 shadow-card sm:w-[46vw] md:w-[36vw] lg:w-[27vw] xl:w-[24vw]">
      <Image
        src={item.imageUrl}
        alt={item.imageAlt}
        fill
        sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 27vw, (min-width: 768px) 36vw, (min-width: 640px) 46vw, 78vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent"
      />
      <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
        <div>
          <span className="block text-[11px] font-bold tracking-[0.18em] text-magenta-light uppercase">
            {item.category}
          </span>
          <span className="mt-0.5 block font-display text-sm font-bold text-white sm:text-base">
            {item.title}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

/**
 * Section 7: Two-row opposing-direction product & systems image marquee with hover zoom.
 */
export function SystemsShowcaseSection() {
  return (
    <Section surface="muted" spacing="default" id="systems-showcase">
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="brand" uppercase>
              {SHOWCASE_DATA.eyebrow}
            </Badge>
            <h2 className="mt-3 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-fg">
              {SHOWCASE_DATA.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-fg-secondary">
              {SHOWCASE_DATA.subtext}
            </p>
          </div>
        </ScrollReveal>
      </Container>

      <div className="mt-10 flex flex-col gap-5">
        <div className="marquee-container" aria-label="Product showcase row 1">
          <div className="marquee-track marquee-medium py-1">
            <div className="flex shrink-0 flex-wrap justify-center gap-4 pr-4 motion-safe:flex-nowrap">
              {SHOWCASE_DATA.rowOne.map((item) => (
                <ShowcaseImageCard key={item.id} item={item} />
              ))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4 motion-reduce:hidden">
              {SHOWCASE_DATA.rowOne.map((item) => (
                <ShowcaseImageCard key={`${item.id}-dup`} item={item} />
              ))}
            </div>
          </div>
        </div>

        <div className="marquee-container" aria-label="Product showcase row 2">
          <div className="marquee-track marquee-track-reverse marquee-medium py-1">
            <div className="flex shrink-0 flex-wrap justify-center gap-4 pr-4 motion-safe:flex-nowrap">
              {SHOWCASE_DATA.rowTwo.map((item) => (
                <ShowcaseImageCard key={item.id} item={item} />
              ))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4 motion-reduce:hidden">
              {SHOWCASE_DATA.rowTwo.map((item) => (
                <ShowcaseImageCard key={`${item.id}-dup`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
