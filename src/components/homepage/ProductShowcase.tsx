"use client";

import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DemoNote } from "@/components/ui/StatusBadge";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types";

export function ProductShowcase({ products }: { products: Product[] }) {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="products-heading" className="py-16 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="products-heading"
            eyebrow={t("home.products.eyebrow")}
            title={t("home.products.heading")}
            intro={t("home.products.intro")}
          />
          <ButtonLink href="/products/" variant="outline" className="self-start md:self-auto">
            {t("buttons.viewAllProducts")}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
          </ButtonLink>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal as="li" key={product.slug} delay={(i % 3) * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </ul>
        <DemoNote className="mt-6">{t("home.products.illustrativeNote")}</DemoNote>
      </div>
    </section>
  );
}
