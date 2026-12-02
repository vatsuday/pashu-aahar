"use client";

import { Headset, Mail, MapPin, MapPinned } from "lucide-react";
import { company } from "@/data/company";
import { useTranslation } from "@/hooks/useTranslation";
import { LazyContactForm } from "@/components/forms/LazyContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";

/** Contact details (placeholders until supplied), map placeholder and enquiry form. */
export function ContactPreview({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const { t } = useTranslation();
  const rows = [
    { icon: MapPin, label: t("home.contact.address"), value: company.contact.address.value, href: null },
    {
      icon: Headset,
      label: t("home.contact.support"),
      value: company.contact.phone.value,
      href: company.contact.phone.value ? `tel:${company.contact.phone.value}` : null,
    },
    {
      icon: Mail,
      label: t("home.contact.email"),
      value: company.contact.email.value,
      href: company.contact.email.value ? `mailto:${company.contact.email.value}` : null,
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white py-16 sm:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            as={headingLevel}
            eyebrow={t("home.contact.eyebrow")}
            title={t("home.contact.heading")}
            intro={t("home.contact.intro")}
          />
          <ul className="mt-8 space-y-4">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 rounded-card border border-brand-forest/10 bg-brand-cream/60 p-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-card bg-brand-forest text-brand-gold">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-forest">{label}</p>
                  {value ? (
                    href ? (
                      <a href={href} className="text-brand-ink hover:text-brand-leaf">
                        {value}
                      </a>
                    ) : (
                      <p className="text-brand-ink">{value}</p>
                    )
                  ) : (
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-brand-muted italic">
                      {t("topbar.comingSoon")} <StatusBadge status="placeholder" />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div
            role="img"
            aria-label={t("home.contact.mapPlaceholder")}
            className="mt-4 flex aspect-[16/9] flex-col items-center justify-center gap-3 rounded-card border border-dashed border-brand-forest/30 bg-[repeating-linear-gradient(45deg,transparent_0_14px,rgba(23,76,53,0.04)_14px_28px)] p-6 text-center"
          >
            <MapPinned aria-hidden="true" className="size-9 text-brand-forest/60" />
            <p className="max-w-xs text-sm text-brand-muted">{t("home.contact.mapPlaceholder")}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-card border border-brand-forest/10 bg-brand-cream/40 p-5 sm:p-8">
          <h3 className="mb-5 text-xl">{t("home.contact.formHeading")}</h3>
          <LazyContactForm />
        </Reveal>
      </div>
    </section>
  );
}
