"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { NetworkStat } from "@/types";

/**
 * Confirmed network figures on a deep-green band.
 * 2 columns on mobile, 4 in one row from 1024px. No map: coverage locations
 * are not verified, so none are shown.
 */
export function NetworkStats({ stats, headingLevel = "h2" }: { stats: NetworkStat[]; headingLevel?: "h1" | "h2" }) {
  const { t, l } = useTranslation();

  return (
    <section aria-labelledby="network-heading" className="relative isolate overflow-hidden bg-brand-forest py-16 text-white sm:py-20">
      {/* Subtle field-row texture: thin diagonal lines, purely decorative. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:repeating-linear-gradient(115deg,#fff_0_1px,transparent_1px_28px)]"
      />
      <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-brand-leaf/20 blur-3xl" />

      <div className="container-site">
        <SectionHeading
          id="network-heading"
          as={headingLevel}
          tone="light"
          align="center"
          eyebrow={t("network.eyebrow")}
          title={t("network.heading")}
          intro={t("home.network.intro")}
        />

        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-card bg-white/15 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal as="li" key={stat.id} delay={i * 0.08} className="bg-brand-forest">
              <div className="flex h-full flex-col items-center px-3 py-8 text-center sm:px-6 sm:py-10">
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-gold/15 ring-1 ring-brand-gold/40">
                  <Icon name={stat.icon} className="size-7 text-brand-gold" strokeWidth={1.75} />
                </span>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="mt-5 text-[2rem] leading-none font-bold text-white sm:text-5xl"
                />
                <span className="mt-3 text-sm font-medium tracking-wide text-white/80 sm:text-base">{l(stat.label)}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
