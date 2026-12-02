"use client";

import { Headset, Mail } from "lucide-react";
import { company } from "@/data/company";
import { useTranslation } from "@/hooks/useTranslation";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { SocialLinks } from "@/components/ui/SocialLinks";

/**
 * Thin information bar above the header (tablet and up).
 * Phone and email are NOT supplied yet — shown as "details coming soon".
 */
export function TopBar() {
  const { t } = useTranslation();
  const phone = company.contact.phone.value;
  const email = company.contact.email.value;

  return (
    <div className="hidden bg-brand-forest-dark text-sm text-white/85 md:block">
      <div className="container-site flex min-h-10 items-center justify-between gap-6">
        <ul className="flex items-center gap-6">
          <li className="flex items-center gap-2">
            <Headset aria-hidden="true" className="size-4 text-brand-gold" />
            <span className="text-white/70">{t("topbar.support")}:</span>
            {phone ? (
              <a href={`tel:${phone}`} className="hover:text-brand-gold">
                {phone}
              </a>
            ) : (
              <span className="italic">{t("topbar.comingSoon")}</span>
            )}
          </li>
          <li className="flex items-center gap-2">
            <Mail aria-hidden="true" className="size-4 text-brand-gold" />
            <span className="text-white/70">{t("topbar.email")}:</span>
            {email ? (
              <a href={`mailto:${email}`} className="hover:text-brand-gold">
                {email}
              </a>
            ) : (
              <span className="italic">{t("topbar.comingSoon")}</span>
            )}
          </li>
        </ul>
        <div className="flex items-center gap-4">
          <SocialLinks tone="light" />
          <LanguageSwitcher tone="light" />
        </div>
      </div>
    </div>
  );
}
