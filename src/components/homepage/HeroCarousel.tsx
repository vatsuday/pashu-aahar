"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { ButtonLink } from "@/components/ui/Button";
import { company } from "@/data/company";
import { cn } from "@/lib/cn";
import type { Banner } from "@/types";

const INTERVAL_MS = 6500;

/**
 * Full-width hero carousel (WAI-ARIA carousel pattern).
 * - Autoplay pauses on hover, keyboard focus, the pause button, or when the
 *   visitor prefers reduced motion (then it never auto-advances).
 * - Arrow keys, prev/next buttons, indicators and touch swipe navigate.
 * - All slide images stay mounted so cross-fades never flash.
 */
export function HeroCarousel({ slides }: { slides: Banner[] }) {
  const { t, l } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const autoplay = !userPaused && !interacting && !reduceMotion && count > 1;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const previous = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, index, count]);

  const slide = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("hero.label")}
      className="relative isolate overflow-hidden bg-brand-forest-dark"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setInteracting(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") next();
        if (event.key === "ArrowLeft") previous();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 50) (delta < 0 ? next : previous)();
        touchStartX.current = null;
      }}
    >
      <h1 className="sr-only">
        {l(company.name)} — {l(company.tagline)}
      </h1>

      {/* Background images (stacked, cross-faded with CSS opacity). */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((item, i) => (
          <div
            key={item.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            <Image
              src={item.image.src}
              alt=""
              fill
              sizes="100vw"
              preload={i === 0}
              loading={i === 0 ? "eager" : "lazy"}
              className={cn(
                "object-cover transition-transform duration-[7000ms] ease-out",
                i === index && !reduceMotion ? "scale-105" : "scale-100",
              )}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-forest-dark/90 via-brand-forest-dark/65 to-brand-forest-dark/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-forest-dark/70 to-transparent" />
      </div>

      <div className="container-site flex min-h-[34rem] flex-col justify-center py-20 sm:min-h-[38rem] lg:min-h-[42rem]">
        <div
          id="hero-slide"
          role="group"
          aria-roledescription="slide"
          aria-label={`${t("hero.slide")} ${index + 1} ${t("hero.of")} ${count}`}
          aria-live={autoplay ? "off" : "polite"}
          className="max-w-2xl"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={slide.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="flex items-center gap-3 text-sm font-semibold tracking-wide text-brand-gold uppercase">
                <span aria-hidden="true" className="h-0.5 w-8 bg-brand-gold" />
                {l(slide.eyebrow)}
              </p>
              <h2 className="mt-4 text-[2rem] leading-[1.15] text-white sm:text-5xl lg:text-[3.4rem]">
                {l(slide.heading)}
              </h2>
              <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">{l(slide.description)}</p>
              <span className="sr-only">{l(slide.image.alt)}</span>
            </m.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products/" variant="primary" size="lg">
              {t("buttons.exploreProducts")}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/distributor/" variant="outline-light" size="lg">
              {t("buttons.becomeDistributor")}
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-site flex items-center justify-between gap-4 pb-6">
          <div className="flex items-center gap-2">
            {slides.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`${t("hero.goTo")} ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                aria-controls="hero-slide"
                className="group/dot flex h-11 min-w-11 items-center justify-center"
              >
                <span
                  className={cn(
                    "block h-1 rounded-full transition-all duration-300",
                    i === index ? "w-10 bg-brand-gold" : "w-5 bg-white/50 group-hover/dot:bg-white",
                  )}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((value) => !value)}
                aria-label={userPaused ? t("hero.play") : t("hero.pause")}
                className="inline-flex size-11 items-center justify-center rounded-button border border-white/30 text-white transition-colors hover:bg-white/10"
              >
                {userPaused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={previous}
              aria-label={t("hero.previous")}
              aria-controls="hero-slide"
              className="inline-flex size-11 items-center justify-center rounded-button border border-white/30 text-white transition-colors hover:bg-white hover:text-brand-forest"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t("hero.next")}
              aria-controls="hero-slide"
              className="inline-flex size-11 items-center justify-center rounded-button border border-white/30 text-white transition-colors hover:bg-white hover:text-brand-forest"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
