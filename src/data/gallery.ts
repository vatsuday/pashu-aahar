import type { GalleryCategory, GalleryItem } from "@/types";
import { stockImage } from "./images.ts";

/**
 * Media & Gallery. Every photograph is ILLUSTRATIVE stock — none depict the
 * company's own products, facilities, meetings or events. Replace with the
 * client's photographs when available.
 */
export const galleryCategories: GalleryCategory[] = [
  { id: "products", label: { en: "Products", hi: "उत्पाद" } },
  { id: "manufacturing", label: { en: "Manufacturing", hi: "निर्माण" } },
  { id: "farmer-meetings", label: { en: "Farmer Meetings", hi: "किसान बैठकें" } },
  { id: "events", label: { en: "Events", hi: "कार्यक्रम" } },
  { id: "distribution", label: { en: "Distribution Network", hi: "वितरण नेटवर्क" } },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "products-pellets",
    category: "products",
    caption: { en: "Feed pellets", hi: "आहार की गोलियाँ" },
    image: stockImage("products-pellets", {
      en: "Feed pellets in a tray (illustrative image)",
      hi: "ट्रे में आहार की गोलियाँ (उदाहरण चित्र)",
    }),
  },
  {
    id: "farmer-meeting-1",
    category: "farmer-meetings",
    caption: { en: "Farmers in discussion", hi: "चर्चा करते किसान" },
    image: stockImage("farmer-meeting-1", {
      en: "Group of farmers sitting together in a field (illustrative image)",
      hi: "खेत में साथ बैठे किसानों का समूह (उदाहरण चित्र)",
    }),
  },
  {
    id: "manufacturing-mill",
    category: "manufacturing",
    caption: { en: "Feed mill", hi: "आहार मिल" },
    image: stockImage("mfg-processing", {
      en: "Feed mill with storage silos (illustrative image)",
      hi: "भंडारण साइलो के साथ आहार मिल (उदाहरण चित्र)",
    }),
  },
  {
    id: "event-1",
    category: "events",
    caption: { en: "Community event", hi: "सामुदायिक कार्यक्रम" },
    image: stockImage("event-1", {
      en: "Crowd of villagers at a community event (illustrative image)",
      hi: "सामुदायिक कार्यक्रम में ग्रामीणों की भीड़ (उदाहरण चित्र)",
    }),
  },
  {
    id: "distribution-shop",
    category: "distribution",
    caption: { en: "Village trade", hi: "गाँव का व्यापार" },
    image: stockImage("distribution-shop", {
      en: "Two men outside a roadside village shop (illustrative image)",
      hi: "गाँव की सड़क किनारे की दुकान के बाहर दो व्यक्ति (उदाहरण चित्र)",
    }),
  },
  {
    id: "products-grain",
    category: "products",
    caption: { en: "Grain ingredients", hi: "अनाज सामग्री" },
    image: stockImage("products-grain", {
      en: "Close-up of wheat grains (illustrative image)",
      hi: "गेहूँ के दानों का नज़दीकी दृश्य (उदाहरण चित्र)",
    }),
  },
  {
    id: "farmer-meeting-2",
    category: "farmer-meetings",
    caption: { en: "Village gathering", hi: "गाँव की बैठक" },
    image: stockImage("farmer-meeting-2", {
      en: "Villagers gathered for a meeting (illustrative image)",
      hi: "बैठक के लिए इकट्ठा हुए ग्रामीण (उदाहरण चित्र)",
    }),
  },
  {
    id: "manufacturing-warehouse",
    category: "manufacturing",
    caption: { en: "Warehouse", hi: "गोदाम" },
    image: stockImage("mfg-warehousing", {
      en: "Sacks stored in a warehouse (illustrative image)",
      hi: "गोदाम में रखी बोरियाँ (उदाहरण चित्र)",
    }),
  },
  {
    id: "event-2",
    category: "events",
    caption: { en: "Field visit", hi: "खेत का दौरा" },
    image: stockImage("event-2", {
      en: "Women farmers together in a green field (illustrative image)",
      hi: "हरे खेत में साथ खड़ी महिला किसान (उदाहरण चित्र)",
    }),
  },
  {
    id: "distribution-truck",
    category: "distribution",
    caption: { en: "On the road", hi: "सड़क पर" },
    image: stockImage("distribution-truck", {
      en: "Goods truck on a rural road (illustrative image)",
      hi: "गाँव की सड़क पर माल ढोता ट्रक (उदाहरण चित्र)",
    }),
  },
];
