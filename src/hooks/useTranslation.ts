"use client";

import { useCallback, useContext } from "react";
import { LanguageContext } from "@/providers/LanguageProvider";
import { localize, translate, type TranslationKey } from "@/lib/i18n";
import type { LocalizedText } from "@/types";

/**
 * Access the active language.
 *   t("nav.home")         → UI copy from src/locales/*.json
 *   l(product.name)       → bilingual mock / API data
 */
export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used inside <LanguageProvider>.");
  }
  const { locale, setLocale, toggleLocale } = context;

  const t = useCallback((key: TranslationKey) => translate(locale, key), [locale]);
  const l = useCallback((text: LocalizedText) => localize(text, locale), [locale]);

  return { locale, setLocale, toggleLocale, t, l };
}
