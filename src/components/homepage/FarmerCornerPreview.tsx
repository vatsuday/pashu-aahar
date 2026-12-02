"use client";

import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleCard } from "./ArticleCard";
import type { Article } from "@/types";

export function FarmerCornerPreview({ articles }: { articles: Article[] }) {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="farmer-heading" className="bg-brand-leaf-light/60 py-16 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="farmer-heading"
            eyebrow={t("home.farmer.eyebrow")}
            title={t("home.farmer.heading")}
            intro={t("home.farmer.intro")}
          />
          <ButtonLink href="/farmer-corner/" variant="outline" className="self-start md:self-auto">
            {t("home.farmer.viewAll")}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
          </ButtonLink>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article, i) => (
            <Reveal as="li" key={article.slug} delay={i * 0.06} className="relative">
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
