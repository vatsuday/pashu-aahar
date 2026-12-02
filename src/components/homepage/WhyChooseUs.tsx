"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { BrandValue } from "@/types";

export function WhyChooseUs({ values }: { values: BrandValue[] }) {
  const { t, l } = useTranslation();

  return (
    <section aria-labelledby="why-heading" className="bg-white py-16 sm:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="why-heading" eyebrow={t("home.why.eyebrow")} title={t("home.why.heading")} intro={t("home.why.intro")} />
          <StatusBadge status="provisional" className="mt-5" />
        </div>

        <ul className="grid gap-px overflow-hidden rounded-card border border-brand-forest/10 bg-brand-forest/10 sm:grid-cols-2">
          {values.map((value, i) => (
            <Reveal
              as="li"
              key={value.id}
              delay={(i % 2) * 0.08}
              className="group bg-white p-6 transition-colors duration-300 hover:bg-brand-cream sm:p-8 sm:last:col-span-2"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-card bg-brand-leaf-light text-brand-forest transition-colors duration-300 group-hover:bg-brand-forest group-hover:text-brand-gold">
                <Icon name={value.icon} className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg">{l(value.title)}</h3>
              <p className="mt-2 text-sm text-brand-muted">{l(value.description)}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
