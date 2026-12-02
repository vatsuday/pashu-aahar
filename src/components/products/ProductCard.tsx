"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { productCategories } from "@/data/products";
import { buttonClasses } from "@/components/ui/Button";
import { PackagingPlaceholder } from "./PackagingPlaceholder";
import type { Product } from "@/types";

/** Reusable product card used on the homepage, catalogue and related products. */
export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const { t, l } = useTranslation();
  const category = productCategories.find((item) => item.slug === product.categorySlug);
  const Heading = headingLevel;
  const detailsHref = `/products/${product.slug}/`;

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-card border border-brand-forest/10 bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-forest/10">
      <Link href={detailsHref} tabIndex={-1} aria-hidden="true" className="block aspect-[4/3] overflow-hidden">
        {product.image ? (
          <Image
            src={product.image.src}
            alt=""
            width={product.image.width}
            height={product.image.height}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
          />
        ) : (
          <PackagingPlaceholder
            productName={product.name.en}
            productNameHi={product.name.hi}
            categorySlug={product.categorySlug}
            placeholderLabel={t("common.placeholder")}
          />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <p className="text-xs font-semibold tracking-wide text-brand-leaf uppercase">{l(category.name)}</p>
        )}
        <Heading className="mt-1.5 text-lg leading-snug">
          <Link href={detailsHref} className="hover:text-brand-leaf">
            {l(product.name)}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-sm text-brand-muted">{l(product.shortDescription)}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href={detailsHref}
            className={buttonClasses("secondary", "sm", "flex-1")}
            aria-label={`${t("buttons.viewDetails")}: ${l(product.name)}`}
          >
            {t("buttons.viewDetails")}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
          </Link>
          <Link
            href={`/contact/?product=${product.slug}`}
            className={buttonClasses("outline", "sm", "flex-1")}
            aria-label={`${t("buttons.enquireNow")}: ${l(product.name)}`}
          >
            {t("buttons.enquireNow")}
          </Link>
        </div>
      </div>
    </article>
  );
}
