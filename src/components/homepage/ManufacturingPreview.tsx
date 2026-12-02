"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DemoNote, StatusBadge } from "@/components/ui/StatusBadge";
import type { ManufacturingStep } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

/** Illustrative six-step process: a connected flow strip (desktop) and step cards. */
export function ManufacturingPreview({ steps, showCta = true }: { steps: ManufacturingStep[]; showCta?: boolean }) {
  const { t, l } = useTranslation();

  return (
    <section aria-labelledby="manufacturing-heading" className="py-16 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="manufacturing-heading"
            eyebrow={t("home.manufacturing.eyebrow")}
            title={t("home.manufacturing.heading")}
            intro={t("home.manufacturing.intro")}
          />
          <StatusBadge status="illustrative" className="self-start md:self-auto" />
        </div>

        {/* Process flow strip — decorative summary of the cards below. */}
        <ol aria-hidden="true" className="relative mt-12 hidden grid-cols-6 lg:grid">
          <span className="absolute top-7 right-[8%] left-[8%] h-0.5 bg-[linear-gradient(90deg,var(--color-brand-leaf)_50%,transparent_0)] bg-[length:12px_2px]" />
          {steps.map((step, i) => (
            <li key={step.id} className="relative flex flex-col items-center text-center">
              <span className="relative inline-flex size-14 items-center justify-center rounded-full border-2 border-brand-leaf bg-brand-cream text-brand-forest">
                <Icon name={step.icon} className="size-6" strokeWidth={1.75} />
                <span className="absolute -top-1 -right-1 inline-flex size-6 items-center justify-center rounded-full bg-brand-gold text-[0.7rem] font-bold text-brand-ink">
                  {i + 1}
                </span>
              </span>
              <span className="mt-3 px-2 text-sm font-semibold text-brand-forest">{l(step.title)}</span>
            </li>
          ))}
        </ol>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.id} delay={(i % 3) * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-brand-forest/10 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={step.image.src}
                    alt={l(step.image.alt)}
                    width={step.image.width}
                    height={step.image.height}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-0 left-0 bg-brand-forest px-3 py-1.5 text-sm font-bold text-brand-gold">
                    <span className="sr-only">{t("home.manufacturing.step")} </span>
                    {pad(i + 1)}
                  </span>
                </div>
                <div className="flex flex-1 gap-4 p-5">
                  <Icon name={step.icon} className="mt-0.5 size-6 shrink-0 text-brand-leaf" strokeWidth={1.75} />
                  <div>
                    <h3 className="text-lg">{l(step.title)}</h3>
                    <p className="mt-1.5 text-sm text-brand-muted">{l(step.description)}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <DemoNote>{t("home.manufacturing.note")}</DemoNote>
          {showCta && (
            <ButtonLink href="/manufacturing/" variant="outline" className="self-start sm:self-auto">
              {t("home.manufacturing.learnMore")}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
