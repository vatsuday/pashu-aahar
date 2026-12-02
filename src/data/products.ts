import type { LocalizedText, Product, ProductCategory, ProductSpec } from "@/types";

/**
 * ILLUSTRATIVE product catalogue — not confirmed company products.
 * Composition, packaging sizes, benefits and feeding guidelines are left
 * as `null` / empty so the UI shows "To be confirmed" placeholders instead of
 * invented nutritional data or milk-yield claims.
 */

export const productCategories: ProductCategory[] = [
  { slug: "cattle-feed", name: { en: "Cattle Feed", hi: "पशु आहार" } },
  { slug: "dairy-feed", name: { en: "Dairy Feed", hi: "डेयरी आहार" } },
  { slug: "calf-feed", name: { en: "Calf Feed", hi: "बछड़ा आहार" } },
  { slug: "supplements", name: { en: "Supplements", hi: "पूरक आहार" } },
];

const pendingSpec = (en: string, hi: string): ProductSpec => ({ label: { en, hi }, value: null });

const placeholderPackaging = (): ProductSpec[] => [
  pendingSpec("Pack sizes", "पैक का आकार"),
  pendingSpec("Packaging type", "पैकिंग का प्रकार"),
  pendingSpec("Shelf life", "उपयोग अवधि"),
];

const placeholderComposition = (): ProductSpec[] => [
  pendingSpec("Crude protein", "क्रूड प्रोटीन"),
  pendingSpec("Crude fat", "क्रूड वसा"),
  pendingSpec("Crude fibre", "क्रूड फाइबर"),
  pendingSpec("Moisture", "नमी"),
];

interface ProductSeed {
  slug: string;
  categorySlug: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  relatedSlugs: string[];
}

const seeds: ProductSeed[] = [
  {
    slug: "premium-cattle-feed",
    categorySlug: "cattle-feed",
    name: { en: "Premium Cattle Feed", hi: "प्रीमियम पशु आहार" },
    shortDescription: {
      en: "Our flagship feed concept for everyday nutrition of cows and buffaloes.",
      hi: "गाय और भैंस के रोज़ाना पोषण के लिए हमारा प्रमुख आहार।",
    },
    relatedSlugs: ["balanced-cattle-feed", "high-energy-cattle-feed", "dairy-cattle-feed"],
  },
  {
    slug: "high-energy-cattle-feed",
    categorySlug: "cattle-feed",
    name: { en: "High Energy Cattle Feed", hi: "हाई एनर्जी पशु आहार" },
    shortDescription: {
      en: "An energy-focused feed concept for working and high-demand animals.",
      hi: "ज़्यादा मेहनत करने वाले पशुओं के लिए ऊर्जा पर केंद्रित आहार।",
    },
    relatedSlugs: ["premium-cattle-feed", "balanced-cattle-feed", "mineral-mixture"],
  },
  {
    slug: "balanced-cattle-feed",
    categorySlug: "cattle-feed",
    name: { en: "Balanced Cattle Feed", hi: "संतुलित पशु आहार" },
    shortDescription: {
      en: "A balanced daily ration concept for small and medium herds.",
      hi: "छोटे और मध्यम पशुपालकों के लिए संतुलित दैनिक आहार।",
    },
    relatedSlugs: ["premium-cattle-feed", "dairy-cattle-feed", "mineral-mixture"],
  },
  {
    slug: "dairy-cattle-feed",
    categorySlug: "dairy-feed",
    name: { en: "Dairy Cattle Feed", hi: "डेयरी पशु आहार" },
    shortDescription: {
      en: "A feed concept designed around the routine of milch animals.",
      hi: "दुधारू पशुओं की दिनचर्या को ध्यान में रखकर बनाया गया आहार।",
    },
    relatedSlugs: ["premium-cattle-feed", "balanced-cattle-feed", "mineral-mixture"],
  },
  {
    slug: "calf-starter-feed",
    categorySlug: "calf-feed",
    name: { en: "Calf Starter Feed", hi: "काफ़ स्टार्टर आहार" },
    shortDescription: {
      en: "A starter feed concept for young calves, introduced alongside milk.",
      hi: "छोटे बछड़ों के लिए दूध के साथ दिया जाने वाला शुरुआती आहार।",
    },
    relatedSlugs: ["dairy-cattle-feed", "mineral-mixture", "balanced-cattle-feed"],
  },
  {
    slug: "mineral-mixture",
    categorySlug: "supplements",
    name: { en: "Mineral Mixture", hi: "मिनरल मिक्सचर" },
    shortDescription: {
      en: "A mineral supplement concept to complement the regular diet.",
      hi: "नियमित आहार के साथ दिया जाने वाला खनिज पूरक।",
    },
    relatedSlugs: ["dairy-cattle-feed", "premium-cattle-feed", "calf-starter-feed"],
  },
];

export const products: Product[] = seeds.map((seed) => ({
  ...seed,
  description: {
    en: `${seed.shortDescription.en} Full product details will be published once confirmed by Dhruv Pashu Aahar.`,
    hi: `${seed.shortDescription.hi} पूरी जानकारी कंपनी द्वारा पुष्टि के बाद प्रकाशित की जाएगी।`,
  },
  image: null,
  gallery: [],
  packaging: placeholderPackaging(),
  benefits: [],
  composition: placeholderComposition(),
  feedingGuidelines: null,
  status: "placeholder",
}));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedSlugs
    .map(getProductBySlug)
    .filter((related): related is Product => related !== undefined);
}
