"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before animating (use small values for staggered cards). */
  delay?: number;
  as?: "div" | "li";
}

/**
 * Fades content up when it scrolls into view (once).
 * Reduced-motion users get the content without the movement (MotionConfig).
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Component = as === "li" ? m.li : m.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
