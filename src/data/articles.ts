import type { Article } from "@/types";
import { stockImage } from "./images.ts";

/**
 * SAMPLE Farmer Corner article previews. General educational themes only —
 * no veterinary or nutritional recommendations. Full content requires
 * review by a qualified expert before publication.
 */
export const articles: Article[] = [
  {
    slug: "importance-of-balanced-cattle-nutrition",
    title: {
      en: "Why balanced nutrition matters for your cattle",
      hi: "पशुओं के लिए संतुलित पोषण क्यों ज़रूरी है",
    },
    excerpt: {
      en: "An introduction to the basic building blocks of a cattle diet and why consistency matters.",
      hi: "पशु आहार के मूल तत्वों और नियमितता के महत्व का परिचय।",
    },
    image: stockImage("article-nutrition", { en: "White cow beside a feed trough (illustrative image)", hi: "चारे की नांद के पास खड़ी सफ़ेद गाय (उदाहरण चित्र)" }),
    readMinutes: 4,
    status: "placeholder",
  },
  {
    slug: "dairy-farm-management",
    title: {
      en: "Everyday habits of a well-managed dairy farm",
      hi: "एक अच्छी तरह संभाले गए डेयरी फ़ार्म की रोज़ की आदतें",
    },
    excerpt: {
      en: "Cleanliness, record-keeping and routine — simple practices that help a dairy run smoothly.",
      hi: "साफ़-सफ़ाई, हिसाब-किताब और नियमित दिनचर्या — डेयरी को सुचारु चलाने की आसान बातें।",
    },
    image: stockImage("article-dairy", { en: "Cattle and their keeper at a rural shelter (illustrative image)", hi: "गाँव के पशु आश्रय में पशु और पशुपालक (उदाहरण चित्र)" }),
    readMinutes: 5,
    status: "placeholder",
  },
  {
    slug: "seasonal-cattle-care",
    title: {
      en: "Caring for cattle through India's seasons",
      hi: "हर मौसम में पशुओं की देखभाल",
    },
    excerpt: {
      en: "Summer heat, monsoon damp and winter cold each bring different considerations for your herd.",
      hi: "गर्मी, बरसात और सर्दी — हर मौसम में पशुओं की देखभाल की अलग ज़रूरतें होती हैं।",
    },
    image: stockImage("article-seasonal", { en: "Buffaloes resting in a green field (illustrative image)", hi: "हरे खेत में आराम करती भैंसें (उदाहरण चित्र)" }),
    readMinutes: 4,
    status: "placeholder",
  },
  {
    slug: "proper-cattle-feeding-practices",
    title: {
      en: "Good feeding practices on the farm",
      hi: "पशुओं को आहार देने के सही तरीके",
    },
    excerpt: {
      en: "Clean water, clean troughs and a regular feeding schedule. Consult your local veterinarian for specific advice.",
      hi: "साफ़ पानी, साफ़ नांद और तय समय पर आहार। विशेष सलाह के लिए अपने पशु चिकित्सक से संपर्क करें।",
    },
    image: stockImage("article-feeding", { en: "Two cows eating from a feed trough (illustrative image)", hi: "नांद से चारा खाती दो गायें (उदाहरण चित्र)" }),
    readMinutes: 3,
    status: "placeholder",
  },
];
