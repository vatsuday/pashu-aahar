import type { TranslationKey } from "@/lib/i18n";

/**
 * Shared domain types. Mock data in src/data conforms to these shapes so it
 * can later be replaced by API responses without changing components.
 */

export const LOCALES = ["en", "hi"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** Content that exists in both supported languages. */
export type LocalizedText = Record<Locale, string>;

/**
 * Marks information that has not been confirmed by the client.
 * Components render a visible "placeholder" badge for `placeholder` values.
 */
export type VerificationStatus = "confirmed" | "provisional" | "placeholder";

/** Icon keys are mapped to Lucide icons inside UI components, keeping data serialisable. */
export type IconKey =
  | "map-pin"
  | "home"
  | "truck"
  | "store"
  | "shield-check"
  | "scale"
  | "users"
  | "headset"
  | "wheat"
  | "factory"
  | "flask"
  | "package"
  | "warehouse";

export interface ImageAsset {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
  /** Licence / source note for stock or generated assets. */
  credit?: string;
}

export interface ContactPlaceholder {
  value: string | null; // null until the client supplies it
  status: VerificationStatus;
}

export interface CompanyInfo {
  name: LocalizedText;
  shortName: string;
  tagline: LocalizedText & { status: VerificationStatus };
  description: LocalizedText & { status: VerificationStatus };
  contact: {
    phone: ContactPlaceholder;
    email: ContactPlaceholder;
    address: ContactPlaceholder;
    whatsapp: ContactPlaceholder;
  };
  social: Array<{ platform: "facebook" | "instagram" | "youtube" | "x"; url: string | null }>;
}

export interface ProductCategory {
  slug: string;
  name: LocalizedText;
}

export interface ProductSpec {
  label: LocalizedText;
  value: LocalizedText | null; // null → rendered as "To be confirmed by client"
}

export interface Product {
  slug: string;
  categorySlug: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  image: ImageAsset | null; // null → branded packaging placeholder
  gallery: ImageAsset[];
  packaging: ProductSpec[];
  benefits: LocalizedText[];
  composition: ProductSpec[];
  feedingGuidelines: LocalizedText | null;
  relatedSlugs: string[];
  status: VerificationStatus;
}

export interface NetworkStat {
  id: "districts" | "villages" | "distributors" | "retailers";
  value: number;
  suffix: string;
  label: LocalizedText;
  icon: IconKey;
}

export interface Banner {
  id: string;
  image: ImageAsset;
  eyebrow: LocalizedText;
  heading: LocalizedText;
  description: LocalizedText;
}

export interface Article {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  image: ImageAsset | null;
  readMinutes: number;
  status: VerificationStatus;
}

export interface BrandValue {
  id: string;
  icon: IconKey;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ManufacturingStep {
  id: string;
  icon: IconKey;
  title: LocalizedText;
  description: LocalizedText;
  image: ImageAsset;
}

export type GalleryCategoryId = "products" | "manufacturing" | "farmer-meetings" | "events" | "distribution";

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: LocalizedText;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategoryId;
  image: ImageAsset;
  caption: LocalizedText;
}

/** A navigation link labelled by a translation key (UI copy) or by localized data (e.g. product names). */
export type NavItem = {
  href: string;
  /** Optional compact label for the desktop header. */
  shortLabelKey?: TranslationKey;
  children?: NavItem[];
} & ({ labelKey: TranslationKey; label?: never } | { label: LocalizedText; labelKey?: never });
