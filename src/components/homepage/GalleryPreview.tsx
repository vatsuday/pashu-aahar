"use client";

import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import type { GalleryCategory, GalleryItem } from "@/types";

export function GalleryPreview({ items, categories }: { items: GalleryItem[]; categories: GalleryCategory[] }) {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="gallery-heading" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-heading"
            eyebrow={t("home.gallery.eyebrow")}
            title={t("home.gallery.heading")}
            intro={t("home.gallery.intro")}
          />
          <ButtonLink href="/gallery/" variant="outline" className="self-start md:self-auto">
            {t("home.gallery.viewAll")}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/button:translate-x-0.5" />
          </ButtonLink>
        </div>
        <div className="mt-8">
          <GalleryGrid items={items} categories={categories} limit={6} />
        </div>
      </div>
    </section>
  );
}
