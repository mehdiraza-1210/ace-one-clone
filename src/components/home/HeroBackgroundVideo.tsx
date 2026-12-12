"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

export interface HeroBackgroundVideoProps {
  poster: string;
  src?: string;
}

/**
 * Full-bleed lazy-loaded hero video background with SVG poster fallback and reduced-motion opt-out.
 */
export function HeroBackgroundVideo({ poster, src = "" }: HeroBackgroundVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || !src) return;

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px", threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldReduceMotion, src]);

  const shouldRenderVideo = Boolean(src) && isVisible && !shouldReduceMotion && !videoFailed;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Image
        src={poster}
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />

      {shouldRenderVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-br from-navy-950/90 via-navy/80 to-grape/75" />
      <div className="absolute -top-32 right-0 size-[32rem] rounded-full bg-magenta/20 blur-3xl" />
      <div className="absolute -bottom-24 left-0 size-[28rem] rounded-full bg-cyan-tech/10 blur-3xl" />
    </div>
  );
}
