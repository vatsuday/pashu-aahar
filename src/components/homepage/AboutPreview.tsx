"use client";

import Image from "next/image";
import { ArrowRight, CircleCheck } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { aboutImages } from "@/data/sections";
import { company } from "@/data/company";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function AboutPreview() {
  const { main: mainImage, inset: insetImage } = aboutImages;
  const { t, l } = useTranslation();
  const points = [t("home.about.point1"), t("home.about.point2"), t("home.about.point3")];

  return (
    <section aria-labelledby="about-heading" className="bg-white py-16 sm:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative pb-10 sm:pr-16 sm:pb-16">
          <div className="overflow-hidden rounded-card">
            <Image
              src={mainImage.src}
              alt={l(mainImage.alt)}
              width={mainImage.width}
              height={mainImage.height}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 hidden w-[38%] overflow-hidden rounded-card border-[6px] border-white shadow-xl sm:block">
            <Image
              src={insetImage.src}
              alt={l(insetImage.alt)}
              width={insetImage.width}
              height={insetImage.height}
              sizes="240px"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute bottom-2 left-4 rounded-card bg-brand-forest px-5 py-4 text-white shadow-lg sm:bottom-6 sm:left-6">
            <p lang="hi" className="font-hindi text-lg font-semibold text-brand-gold">
              {company.tagline.hi}
            </p>
            <p lang="en" className="text-sm text-white/80">
              {company.tagline.en}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading id="about-heading" eyebrow={t("home.about.eyebrow")} title={t("home.about.heading")} />
          <p className="mt-6 text-brand-muted">{t("home.about.body1")}</p>
          <p className="mt-4 text-brand-muted">{t("home.about.body2")}</p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 font-medium text-brand-ink">
                <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-leaf" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/about/" variant="secondary">
              {t("buttons.readMore")}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
            </ButtonLink>
            <StatusBadge status="provisional" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
