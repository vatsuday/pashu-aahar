"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { LanguageProvider } from "./LanguageProvider";

/**
 * Global client providers.
 * - LazyMotion loads only the DOM animation feature set (smaller bundle);
 *   `strict` forces components to use the lightweight `m.*` elements.
 * - MotionConfig reducedMotion="user" disables transform/layout animations
 *   for visitors who ask their OS for reduced motion.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </LanguageProvider>
  );
}
