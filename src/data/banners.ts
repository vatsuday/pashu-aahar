import type { Banner } from "@/types";
import { stockImage } from "./images.ts";

/** Hero carousel slides. Photographs are illustrative stock images (see images.ts). */
export const banners: Banner[] = [
  {
    id: "healthy-cattle",
    image: stockImage("hero-dairy-farmer", {
      en: "Farmer walking with his cow on a village path (illustrative image)",
      hi: "गाँव के रास्ते पर अपनी गाय के साथ चलता किसान (उदाहरण चित्र)",
    }),
    eyebrow: { en: "Healthy Cattle, Prosperous Farmers", hi: "स्वस्थ पशु, समृद्ध किसान" },
    heading: {
      en: "Nutrition that supports India's dairy farmers",
      hi: "भारत के डेयरी किसानों के साथ, पोषण के हर कदम पर",
    },
    description: {
      en: "Cattle feed made for the everyday needs of cows, buffaloes and the families who care for them.",
      hi: "गाय, भैंस और उनकी देखभाल करने वाले परिवारों की रोज़ की ज़रूरतों के लिए पशु आहार।",
    },
  },
  {
    id: "quality-feed",
    image: stockImage("hero-feed-pellets", {
      en: "Hands holding feed pellets (illustrative image)",
      hi: "हाथों में पशु आहार की गोलियाँ (उदाहरण चित्र)",
    }),
    eyebrow: { en: "Quality Cattle Feed", hi: "गुणवत्तापूर्ण पशु आहार" },
    heading: {
      en: "Balanced animal nutrition, made with care",
      hi: "संतुलित पशु पोषण, पूरी सावधानी के साथ",
    },
    description: {
      en: "A growing range of cattle feed and supplements for every stage of your herd.",
      hi: "आपके पशुओं की हर अवस्था के लिए पशु आहार और पूरक आहार की बढ़ती श्रृंखला।",
    },
  },
  {
    id: "distribution-network",
    image: stockImage("hero-distribution", {
      en: "Cattle walking down a village road (illustrative image)",
      hi: "गाँव की सड़क पर चलते पशु (उदाहरण चित्र)",
    }),
    eyebrow: { en: "A Network You Can Rely On", hi: "भरोसेमंद नेटवर्क" },
    heading: {
      en: "Reaching 7,000 villages across 40+ districts",
      hi: "40+ ज़िलों के 7,000 गाँवों तक हमारी पहुँच",
    },
    description: {
      en: "190 distributors and 18,000 retailers bring Dhruv Pashu Aahar closer to every farmer.",
      hi: "190 वितरक और 18,000 खुदरा विक्रेता ध्रुव पशु आहार को हर किसान के करीब लाते हैं।",
    },
  },
];
