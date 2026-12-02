"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Article } from "@/types";

/** Farmer Corner article preview card (homepage and Farmer Corner page). */
export function ArticleCard({ article }: { article: Article }) {
  const { t, l } = useTranslation();
  const href = `/farmer-corner/#${article.slug}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-brand-forest/10 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-forest/10">
      {article.image && (
        <div className="aspect-[16/10] overflow-hidden">
          <Image
            src={article.image.src}
            alt={l(article.image.alt)}
            width={article.image.width}
            height={article.image.height}
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-brand-muted">
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden="true" className="size-3.5" />
            {article.readMinutes} {t("home.farmer.minRead")}
          </span>
          {article.status !== "confirmed" && <StatusBadge status="placeholder" />}
        </div>
        <h3 className="mt-3 text-base leading-snug sm:text-lg">
          <Link href={href} className="after:absolute after:inset-0 hover:text-brand-leaf focus-visible:outline-none">
            {l(article.title)}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm text-brand-muted">{l(article.excerpt)}</p>
        <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-forest">
          {t("buttons.readMore")}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
