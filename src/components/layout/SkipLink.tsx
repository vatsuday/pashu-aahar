"use client";

import { useTranslation } from "@/hooks/useTranslation";

/** First focusable element on every page: jumps keyboard users past the header. */
export function SkipLink() {
  const { t } = useTranslation();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-button focus:bg-brand-forest focus:px-4 focus:py-2 focus:text-white"
    >
      {t("common.skipToContent")}
    </a>
  );
}
