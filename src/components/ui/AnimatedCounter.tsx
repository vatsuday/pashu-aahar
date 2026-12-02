"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { formatNumber } from "@/lib/i18n";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
  /** Animation length in milliseconds. */
  duration?: number;
}

/** easeOutExpo: fast start, gentle landing on the final figure. */
const easeOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Counts up from 0 when scrolled into view.
 * - The pre-rendered HTML contains the real figure (no-JS / crawlers).
 * - Screen readers always get the final value; the ticking digits are aria-hidden.
 * - Reduced-motion visitors see the final figure immediately.
 * Uses a tiny requestAnimationFrame loop that writes the DOM text directly
 * (no React re-render per frame, no animation-library weight).
 */
export function AnimatedCounter({ value, suffix = "", className, duration = 1800 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const reduceMotion = useReducedMotion();
  const final = `${formatNumber(value)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion) return;
    if (!inView) {
      node.textContent = `0${suffix}`;
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = easeOut((now - start) / duration);
      node.textContent = `${formatNumber(Math.round(value * progress))}${suffix}`;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      node.textContent = final;
    };
  }, [inView, reduceMotion, value, suffix, duration, final]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {final}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
