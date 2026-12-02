"use client";

import Link from "next/link";
import { Headset, Mail, MapPin } from "lucide-react";
import { company } from "@/data/company";
import { contactLink, footerBusinessLinks, footerCategoryLinks, mainNavigation } from "@/data/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import type { NavItem } from "@/types";

function FooterColumn({ title, links }: { title: string; links: NavItem[] }) {
  const { t, l } = useTranslation();
  return (
    <div>
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-8 items-center text-sm text-white/75 transition-colors hover:text-brand-gold"
            >
              {link.labelKey ? t(link.labelKey) : link.label ? l(link.label) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { t, l } = useTranslation();
  const year = new Date().getFullYear();
  const quickLinks = [...mainNavigation.filter((item) => item.href !== "/distributor/"), contactLink];

  const contactRows = [
    { icon: MapPin, label: t("home.contact.address"), value: company.contact.address.value },
    { icon: Headset, label: t("home.contact.support"), value: company.contact.phone.value },
    { icon: Mail, label: t("home.contact.email"), value: company.contact.email.value },
  ];

  return (
    <footer className="bg-brand-forest text-white">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="inline-flex rounded-card bg-white px-3 py-2">
            <Logo />
          </div>
          <p className="mt-5 max-w-sm text-sm text-white/75">{t("footer.intro")}</p>
          <p className="mt-3 font-medium text-brand-gold">{l(company.tagline)}</p>
          <div className="mt-5">
            <h2 className="sr-only">{t("footer.followUs")}</h2>
            <SocialLinks tone="light" className="-ml-2" />
          </div>
        </div>

        <FooterColumn title={t("footer.quickLinks")} links={quickLinks} />

        <div className="space-y-10">
          <FooterColumn title={t("footer.productCategories")} links={footerCategoryLinks} />
        </div>

        <div className="space-y-10">
          <FooterColumn title={t("footer.business")} links={footerBusinessLinks} />
          <div>
            <h2 className="text-base font-semibold text-white">{t("footer.contact")}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {contactRows.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex gap-3">
                  <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-gold" />
                  <span>
                    <span className="block text-white/60">{label}</span>
                    <span className="text-white/85 italic">{value ?? t("topbar.comingSoon")}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {l(company.name)}. {t("footer.rights")}
          </p>
          <p>
            {t("footer.photoNote")} {t("footer.demoNote")}
          </p>
        </div>
      </div>
    </footer>
  );
}
