import type { ImageAsset, LocalizedText } from "@/types";

/**
 * Registry of ILLUSTRATIVE stock photographs (Unsplash License).
 * They must never be presented as Dhruv Pashu Aahar's own farms, facilities,
 * staff or events. The full source list is in IMAGE_CREDITS.csv.
 * Responsive variants (-640 / -1280) come from scripts/optimize-images.py.
 */
const registry = {
  "hero-dairy-farmer": { src: "/banners/hero-dairy-farmer.webp", width: 1920, height: 1080, credit: "Sagar Kulkarni" },
  "hero-feed-pellets": { src: "/banners/hero-feed-pellets.webp", width: 1920, height: 1080, credit: "Adam D." },
  "hero-distribution": { src: "/banners/hero-distribution.webp", width: 1920, height: 1080, credit: "Wietse Jongsma" },
  "about-farmer-cow": { src: "/images/about-farmer-cow.webp", width: 1200, height: 800, credit: "EqualStock" },
  "about-ploughing": { src: "/images/about-ploughing.webp", width: 1000, height: 1250, credit: "Saikiran Kesari" },
  "mfg-raw-materials": { src: "/images/mfg-raw-materials.webp", width: 1200, height: 800, credit: "Łukasz Rawa" },
  "mfg-processing": { src: "/images/mfg-processing.webp", width: 1200, height: 800, credit: "Evangelos Mpikakis" },
  "mfg-quality": { src: "/images/mfg-quality.webp", width: 1200, height: 800, credit: "ThisisEngineering" },
  "mfg-packaging": { src: "/images/mfg-packaging.webp", width: 1200, height: 800, credit: "Nasiru Othman" },
  "mfg-warehousing": { src: "/images/mfg-warehousing.webp", width: 1200, height: 800, credit: "Thilina Alagiyawanna" },
  "mfg-distribution": { src: "/images/mfg-distribution.webp", width: 1200, height: 800, credit: "Rodrigo Abreu" },
  "products-pellets": { src: "/gallery/products-pellets.webp", width: 1200, height: 800, credit: "Alexander Schimmeck" },
  "products-grain": { src: "/gallery/products-grain.webp", width: 1200, height: 882, credit: "Avinash Kumar" },
  "farmer-meeting-1": { src: "/gallery/farmer-meeting-1.webp", width: 1200, height: 800, credit: "EqualStock" },
  "farmer-meeting-2": { src: "/gallery/farmer-meeting-2.webp", width: 1200, height: 800, credit: "EqualStock" },
  "event-1": { src: "/gallery/event-1.webp", width: 1200, height: 812, credit: "Annie Spratt" },
  "event-2": { src: "/gallery/event-2.webp", width: 1200, height: 800, credit: "EqualStock" },
  "distribution-shop": { src: "/gallery/distribution-shop.webp", width: 1200, height: 885, credit: "Dulana Kodithuwakku" },
  "distribution-truck": { src: "/gallery/distribution-truck.webp", width: 1200, height: 800, credit: "Vincenzo Biancamano" },
  "article-nutrition": { src: "/images/article-nutrition.webp", width: 1200, height: 800, credit: "John Cameron" },
  "article-dairy": { src: "/images/article-dairy.webp", width: 1200, height: 800, credit: "Anirudh" },
  "article-seasonal": { src: "/images/article-seasonal.webp", width: 1200, height: 800, credit: "Sooraj Perambra" },
  "article-feeding": { src: "/images/article-feeding.webp", width: 1200, height: 800, credit: "Alwi Hafizh A." },
  "cta-farmer": { src: "/images/cta-farmer.webp", width: 1200, height: 800, credit: "Neil de Souza" },
} as const;

export type ImageKey = keyof typeof registry;

/** Build an ImageAsset from the registry with bilingual alt text. */
export function stockImage(key: ImageKey, alt: LocalizedText): ImageAsset {
  const entry = registry[key];
  return {
    src: entry.src,
    width: entry.width,
    height: entry.height,
    alt,
    credit: `Photo: ${entry.credit} / Unsplash (illustrative)`,
  };
}

export const imageRegistry = registry;
