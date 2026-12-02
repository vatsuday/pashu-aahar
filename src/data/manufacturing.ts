import type { ManufacturingStep } from "@/types";
import { stockImage } from "./images.ts";

/**
 * ILLUSTRATIVE manufacturing process — a generic cattle-feed flow, not a
 * description of the client's facility. To be verified by the client.
 * Images are stock photographs, not the company's premises.
 */
export const manufacturingSteps: ManufacturingStep[] = [
  {
    id: "raw-materials",
    icon: "wheat",
    title: { en: "Raw Material Selection", hi: "कच्चे माल का चयन" },
    description: {
      en: "Grains and ingredients are checked before they enter production.",
      hi: "उत्पादन से पहले अनाज और अन्य सामग्री की जाँच।",
    },
    image: stockImage("mfg-raw-materials", {
      en: "Grains and seeds used as feed ingredients (illustrative image)",
      hi: "आहार सामग्री के रूप में अनाज और बीज (उदाहरण चित्र)",
    }),
  },
  {
    id: "processing",
    icon: "factory",
    title: { en: "Feed Processing", hi: "आहार प्रोसेसिंग" },
    description: {
      en: "Ingredients are ground, mixed and formed into feed.",
      hi: "सामग्री को पीसकर, मिलाकर आहार तैयार किया जाता है।",
    },
    image: stockImage("mfg-processing", {
      en: "Feed mill with storage silos (illustrative image)",
      hi: "भंडारण साइलो के साथ आहार मिल (उदाहरण चित्र)",
    }),
  },
  {
    id: "quality-testing",
    icon: "flask",
    title: { en: "Quality Testing", hi: "गुणवत्ता जाँच" },
    description: {
      en: "Samples are checked against defined quality parameters.",
      hi: "तय मानकों के अनुसार नमूनों की जाँच।",
    },
    image: stockImage("mfg-quality", {
      en: "Technicians examining samples in a laboratory (illustrative image)",
      hi: "प्रयोगशाला में नमूनों की जाँच करते तकनीशियन (उदाहरण चित्र)",
    }),
  },
  {
    id: "packaging",
    icon: "package",
    title: { en: "Packaging", hi: "पैकिंग" },
    description: {
      en: "Finished feed is weighed, bagged and sealed.",
      hi: "तैयार आहार को तौलकर बोरियों में भरकर सील किया जाता है।",
    },
    image: stockImage("mfg-packaging", {
      en: "Stacked sacks of packed goods (illustrative image)",
      hi: "पैक की गई बोरियों का ढेर (उदाहरण चित्र)",
    }),
  },
  {
    id: "warehousing",
    icon: "warehouse",
    title: { en: "Warehousing", hi: "भंडारण" },
    description: {
      en: "Bags are stored in dry, organised warehouses.",
      hi: "बोरियों को सूखे और व्यवस्थित गोदामों में रखा जाता है।",
    },
    image: stockImage("mfg-warehousing", {
      en: "Sacks stored in a warehouse (illustrative image)",
      hi: "गोदाम में रखी बोरियाँ (उदाहरण चित्र)",
    }),
  },
  {
    id: "distribution",
    icon: "truck",
    title: { en: "Distribution", hi: "वितरण" },
    description: {
      en: "Feed travels to distributors and retailers across the network.",
      hi: "आहार नेटवर्क के वितरकों और खुदरा विक्रेताओं तक पहुँचता है।",
    },
    image: stockImage("mfg-distribution", {
      en: "Goods truck on a highway (illustrative image)",
      hi: "राजमार्ग पर माल ढोता ट्रक (उदाहरण चित्र)",
    }),
  },
];
