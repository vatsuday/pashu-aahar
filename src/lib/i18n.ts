import en from "@/locales/en.json";
import hi from "@/locales/hi.json";
import { DEFAULT_LOCALE, LOCALES, type Locale, type LocalizedText } from "@/types";

export type Dictionary = typeof en;

/** Hindi must mirror the English key structure (enforced at compile time and in tests). */
const dictionaries: Record<Locale, Dictionary> = { en, hi };

/** Dot-separated paths to every string leaf, e.g. "nav.home" | "forms.errors.mobile". */
type Leaves<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${Leaves<T[K]>}`;
}[keyof T & string];

export type TranslationKey = Leaves<Dictionary>;

export const LOCALE_STORAGE_KEY = "dpa-locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Resolve a translation key. Falls back to English, then to the key itself. */
export function translate(locale: Locale, key: string): string {
  const lookup = (dict: unknown): string | undefined => {
    let node: unknown = dict;
    for (const part of key.split(".")) {
      if (node === null || typeof node !== "object") return undefined;
      node = (node as Record<string, unknown>)[part];
    }
    return typeof node === "string" ? node : undefined;
  };
  return lookup(dictionaries[locale]) ?? lookup(dictionaries[DEFAULT_LOCALE]) ?? key;
}

/** Pick the right language from bilingual mock data. */
export function localize(text: LocalizedText, locale: Locale): string {
  return text[locale] || text[DEFAULT_LOCALE];
}

/** Format numbers with Indian digit grouping (7,000 / 18,000 / 1,00,000). */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}

/** True when a runtime string (e.g. a validation message) is a known translation key. */
export function isTranslationKey(value: string): value is TranslationKey {
  return translate(DEFAULT_LOCALE, value) !== value;
}
