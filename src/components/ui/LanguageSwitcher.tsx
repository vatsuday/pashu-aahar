"use client";

import { Languages } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/cn";

interface LanguageSwitcherProps {
  /** "light" for dark backgrounds (top bar), "dark" for light backgrounds. */
  tone?: "light" | "dark";
  className?: string;
}

/** Toggles between English and Hindi. The label shows the language you will switch to. */
export function LanguageSwitcher({ tone = "dark", className }: LanguageSwitcherProps) {
  const { locale, toggleLocale, t } = useTranslation();
  const target = locale === "en" ? "hi" : "en";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      lang={target}
      aria-label={`${t("common.language")}: ${target === "hi" ? "हिन्दी" : "English"}`}
      className={cn(
        "inline-flex min-h-9 items-center gap-1.5 rounded-button border px-3 text-sm font-medium transition-colors",
        tone === "light"
          ? "border-white/30 text-white hover:bg-white/10"
          : "border-brand-forest/25 text-brand-forest hover:bg-brand-forest hover:text-white",
        className,
      )}
    >
      <Languages aria-hidden="true" className="size-4" />
      {target === "hi" ? t("common.switchToHindi") : t("common.switchToEnglish")}
    </button>
  );
}
