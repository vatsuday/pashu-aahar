"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

/** Floating "back to top" button, shown after the visitor scrolls down. */
export function BackToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          aria-label={t("buttons.backToTop")}
          title={t("buttons.backToTop")}
          onClick={() => {
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            document.getElementById("main-content")?.focus({ preventScroll: true });
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed right-4 bottom-4 z-40 inline-flex size-12 items-center justify-center rounded-button bg-brand-gold text-brand-ink shadow-lg shadow-brand-ink/20 transition-colors hover:bg-brand-gold-dark sm:right-6 sm:bottom-6"
        >
          <ArrowUp aria-hidden="true" className="size-5" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
