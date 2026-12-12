"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Volume2, X } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { VIDEO_TESTIMONIALS_DATA, type VideoTestimonialItem } from "@/data/reviews";
import { cn } from "@/lib/cn";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface PortraitCardProps {
  item: VideoTestimonialItem;
  isDuplicate?: boolean;
  onSelect: (item: VideoTestimonialItem, trigger: HTMLButtonElement) => void;
}

function PortraitTestimonialCard({ item, isDuplicate = false, onSelect }: PortraitCardProps) {
  return (
    <button
      type="button"
      tabIndex={isDuplicate ? -1 : 0}
      aria-label={`Play video testimonial from ${item.name}, ${item.company}: ${item.title}`}
      onClick={(event) => onSelect(item, event.currentTarget)}
      className="group relative flex aspect-[2/3] w-[250px] shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-navy-950 p-4 text-left shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:w-[270px] motion-reduce:transform-none"
    >
      <Image
        src={item.photoUrl}
        alt={`${item.name}, ${item.role} at ${item.company}`}
        fill
        sizes="(min-width: 640px) 270px, 250px"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/30 to-navy-950/55"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-pill bg-brand-gradient px-2.5 py-1 font-display text-[11px] font-bold text-white shadow-sm">
          {item.resultBadge}
        </span>
        <span className="rounded-pill border border-white/20 bg-navy-950/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
          {item.duration}
        </span>
      </div>

      <span
        aria-hidden="true"
        className="relative z-10 mx-auto inline-flex size-14 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:border-transparent group-hover:bg-brand-gradient motion-reduce:transform-none"
      >
        <Play className="ml-0.5 size-6 fill-current" />
      </span>

      <div className="relative z-10">
        <p className="line-clamp-2 font-display text-base leading-snug font-bold text-white">
          {item.title}
        </p>
        <p className="mt-1.5 text-xs font-medium text-white/80">
          {item.name} &middot; {item.company}
        </p>
      </div>
    </button>
  );
}

/**
 * Looping portrait (2:3) testimonial carousel with accessible focus-trapped modal video player.
 */
export function VideoTestimonialsCarousel() {
  const titleId = useId();
  const shouldReduceMotion = useReducedMotion();

  const items = VIDEO_TESTIMONIALS_DATA.items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeItem = activeIndex !== null ? (items[activeIndex] ?? null) : null;

  const openModal = (item: VideoTestimonialItem, trigger: HTMLButtonElement) => {
    const foundIndex = items.findIndex((entry) => entry.id === item.id);
    if (foundIndex < 0) return;
    lastTriggerRef.current = trigger;
    setActiveIndex(foundIndex);
    setIsPlaying(true);
    setProgress(15);
  };

  const closeModal = () => {
    setActiveIndex(null);
  };

  const stepModal = (delta: number) => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + delta + items.length) % items.length);
    setIsPlaying(true);
    setProgress(15);
  };

  useEffect(() => {
    if (activeIndex === null) {
      lastTriggerRef.current?.focus();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) return;
      const focusables = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null || !isPlaying || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 350);

    return () => clearInterval(timer);
  }, [activeIndex, isPlaying, shouldReduceMotion]);

  return (
    <>
      <div className="marquee-container mt-10" aria-label="Client video testimonials">
        <div
          className={cn(
            "marquee-track marquee-medium py-2",
            activeItem !== null && "marquee-paused"
          )}
        >
          <div className="flex shrink-0 flex-wrap justify-center gap-5 pr-5 motion-safe:flex-nowrap">
            {items.map((item) => (
              <PortraitTestimonialCard key={item.id} item={item} onSelect={openModal} />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-5 pr-5 motion-reduce:hidden"
          >
            {items.map((item) => (
              <PortraitTestimonialCard
                key={`${item.id}-dup`}
                item={item}
                isDuplicate
                onSelect={openModal}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeItem ? (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 14 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-xl border border-white/20 bg-dark-gradient p-5 text-white shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="solid" size="sm">
                      {activeItem.resultBadge}
                    </Badge>
                    <span className="text-xs font-medium text-white/75">
                      {activeItem.name} &middot; {activeItem.role}, {activeItem.company}
                    </span>
                  </div>
                  <h3 id={titleId} className="mt-2 font-display text-xl font-extrabold sm:text-2xl">
                    {activeItem.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close video testimonial player"
                  onClick={closeModal}
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>

              <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-lg border border-white/15 bg-navy-950">
                {activeItem.videoSrc ? (
                  <video
                    key={activeItem.id}
                    src={activeItem.videoSrc}
                    poster={activeItem.photoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <Image
                      src={activeItem.photoUrl}
                      alt={`${activeItem.name} video placeholder frame`}
                      fill
                      sizes="(min-width: 768px) 768px, 100vw"
                      className="object-cover object-top opacity-45"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/35"
                    />

                    <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-pill border border-white/20 bg-navy-950/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-white/85 uppercase">
                          Placeholder Player Preview
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/80">
                          <Volume2 aria-hidden="true" className="size-4 text-magenta-light" />
                          <span>{activeItem.duration}</span>
                        </span>
                      </div>

                      <blockquote className="max-w-2xl font-display text-base leading-relaxed font-semibold text-white sm:text-xl">
                        &ldquo;{activeItem.quote}&rdquo;
                      </blockquote>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsPlaying((prev) => !prev)}
                          aria-label={isPlaying ? "Pause video preview" : "Play video preview"}
                          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-white shadow-cta transition-transform hover:scale-105 motion-reduce:transform-none"
                        >
                          {isPlaying ? (
                            <Pause aria-hidden="true" className="size-4 fill-current" />
                          ) : (
                            <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
                          )}
                        </button>

                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
                          <div
                            className="h-full rounded-full bg-brand-gradient transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <span className="font-mono text-xs text-white/80">
                          {activeItem.duration}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    surface="dark"
                    size="sm"
                    leftIcon={<ChevronLeft className="size-4" />}
                    onClick={() => stepModal(-1)}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    surface="dark"
                    size="sm"
                    rightIcon={<ChevronRight className="size-4" />}
                    onClick={() => stepModal(1)}
                  >
                    Next
                  </Button>
                </div>

                <Button
                  href="/get-proposal"
                  size="sm"
                  onClick={closeModal}
                  rightIcon={<ArrowRight className="size-4" />}
                >
                  Get Similar Results
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
