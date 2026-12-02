import type { BrandValue } from "@/types";

/**
 * PROPOSED brand values ("Why Choose Us"). Commitments, not verified claims —
 * no product-performance or animal-health promises.
 */
export const brandValues: BrandValue[] = [
  {
    id: "quality",
    icon: "shield-check",
    title: { en: "Commitment to Quality", hi: "गुणवत्ता के प्रति प्रतिबद्धता" },
    description: {
      en: "Attention to raw materials, processing and packing at every step.",
      hi: "कच्चे माल, प्रोसेसिंग और पैकिंग — हर कदम पर पूरा ध्यान।",
    },
  },
  {
    id: "nutrition",
    icon: "scale",
    title: { en: "Balanced Animal Nutrition", hi: "संतुलित पशु पोषण" },
    description: {
      en: "Feed planned around the everyday dietary needs of cattle.",
      hi: "पशुओं की रोज़ की आहार ज़रूरतों को ध्यान में रखकर तैयार आहार।",
    },
  },
  {
    id: "farmer-focus",
    icon: "users",
    title: { en: "Farmer-Focused Approach", hi: "किसान सबसे पहले" },
    description: {
      en: "We listen to farmers and dairy owners and build around their routine.",
      hi: "हम किसानों और डेयरी पालकों की बात सुनते हैं और उनकी ज़रूरत के अनुसार काम करते हैं।",
    },
  },
  {
    id: "distribution",
    icon: "truck",
    title: { en: "Reliable Distribution", hi: "भरोसेमंद वितरण" },
    description: {
      en: "190 distributors and 18,000 retailers help keep feed within reach.",
      hi: "190 वितरक और 18,000 खुदरा विक्रेता आहार को आपकी पहुँच में रखते हैं।",
    },
  },
  {
    id: "support",
    icon: "headset",
    title: { en: "Customer Support", hi: "ग्राहक सहायता" },
    description: {
      en: "A team ready to answer questions from farmers and trade partners.",
      hi: "किसानों और व्यापारिक साझेदारों के सवालों के जवाब देने के लिए तैयार टीम।",
    },
  },
];
