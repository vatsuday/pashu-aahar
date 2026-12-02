"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { distributorCtaImage } from "@/data/sections";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Business partnership call-to-action. */
export function DistributorCta() {
  const { t, l } = useTranslation();

  return (
    <section aria-labelledby="distributor-heading" className="py-16 sm:py-20">
      <div className="container-site">
        <Reveal className="relative isolate overflow-hidden rounded-card bg-brand-forest-dark">
          <div className="grid items-stretch lg:grid-cols-[3fr_2fr]">
            <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16">
              <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-brand-gold uppercase">
                <span aria-hidden="true" className="h-0.5 w-6 bg-current" />
                {t("home.distributor.eyebrow")}
              </p>
              <h2 id="distributor-heading" className="mt-3 text-[1.75rem] leading-tight text-white sm:text-4xl">
                {t("home.distributor.heading")}
              </h2>
              <p className="mt-4 max-w-xl text-white/80 sm:text-lg">{t("home.distributor.body")}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/distributor/" variant="primary" size="lg">
                  {t("buttons.becomeDistributor")}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
                </ButtonLink>
                <ButtonLink href="/contact/" variant="outline-light" size="lg">
                  {t("home.distributor.secondary")}
                </ButtonLink>
              </div>
            </div>
            <div className="relative min-h-64 lg:min-h-0">
              <Image
                src={distributorCtaImage.src}
                alt={l(distributorCtaImage.alt)}
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-forest-dark/60 to-transparent lg:bg-gradient-to-r lg:from-brand-forest-dark lg:via-brand-forest-dark/20" />
            </div>
          </div>
          {/* Gold corner accent */}
          <span aria-hidden="true" className="absolute top-0 left-0 h-1 w-24 bg-brand-gold" />
        </Reveal>
      </div>
    </section>
  );
}
