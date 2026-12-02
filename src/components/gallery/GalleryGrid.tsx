"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/cn";
import { Lightbox } from "./Lightbox";
import type { GalleryCategory, GalleryCategoryId, GalleryItem } from "@/types";

interface GalleryGridProps {
  items: GalleryItem[];
  categories: GalleryCategory[];
  /** Show at most this many images (homepage preview). */
  limit?: number;
}

/** Filterable image grid with a lightbox viewer. */
export function GalleryGrid({ items, categories, limit }: GalleryGridProps) {
  const { t, l } = useTranslation();
  const [filter, setFilter] = useState<GalleryCategoryId | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);

  /** Close the viewer and return focus to the tile of the image last shown. */
  const closeLightbox = () => {
    const last = openIndex;
    setOpenIndex(null);
    if (last !== null) requestAnimationFrame(() => tileRefs.current[last]?.focus());
  };

  const visible = useMemo(() => {
    const filtered = filter === "all" ? items : items.filter((item) => item.category === filter);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [items, filter, limit]);

  const filters: Array<{ id: GalleryCategoryId | "all"; label: string }> = [
    { id: "all", label: t("home.gallery.all") },
    ...categories.map((category) => ({ id: category.id, label: l(category.label) })),
  ];

  return (
    <div>
      <div role="group" aria-label={t("home.gallery.filterLabel")} className="flex flex-wrap gap-2">
        {filters.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
            className={cn(
              "min-h-10 rounded-button border px-4 text-sm font-medium transition-colors",
              filter === option.id
                ? "border-brand-forest bg-brand-forest text-white"
                : "border-brand-forest/20 bg-white text-brand-ink hover:border-brand-forest",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {visible.map((item, i) => (
          <li key={item.id} className={cn(i === 0 && visible.length > 4 && "col-span-2 row-span-2")}>
            <button
              ref={(node) => {
                tileRefs.current[i] = node;
              }}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`${t("home.gallery.open")}: ${l(item.caption)}`}
              className="group relative block h-full w-full overflow-hidden rounded-card bg-brand-cream-dark"
            >
              <Image
                src={item.image.src}
                alt={l(item.image.alt)}
                width={item.image.width}
                height={item.image.height}
                sizes={i === 0 && visible.length > 4 ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 50vw"}
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-ink/75 via-transparent to-transparent p-3 opacity-90 transition-opacity group-hover:opacity-100 sm:p-4">
                <span className="flex w-full items-center justify-between gap-2 text-left text-sm font-medium text-white">
                  {l(item.caption)}
                  <ZoomIn aria-hidden="true" className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={visible} index={openIndex} onChange={setOpenIndex} onClose={closeLightbox} />
    </div>
  );
}
