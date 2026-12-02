"use client";

import { ArrowLeft, Hammer } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { ButtonLink } from "@/components/ui/Button";
import type { TranslationKey } from "@/lib/i18n";

/**
 * TEMPORARY page shell used until Milestone 3 builds each page,
 * so every navigation link resolves instead of returning 404.
 */
export function PageStub({ titleKey, title }: { titleKey?: TranslationKey; title?: string }) {
  const { t } = useTranslation();
  return (
    <section className="bg-brand-forest py-20 text-white sm:py-28">
      <div className="container-site max-w-3xl">
        <Hammer aria-hidden="true" className="size-10 text-brand-gold" />
        <h1 className="mt-5 text-3xl text-white sm:text-5xl">{title ?? (titleKey ? t(titleKey) : "")}</h1>
        <p className="mt-4 text-lg text-white/80">{t("common.underConstruction")}</p>
        <ButtonLink href="/" variant="primary" className="mt-8">
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t("nav.home")}
        </ButtonLink>
      </div>
    </section>
  );
}
