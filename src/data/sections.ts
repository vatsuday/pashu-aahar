import { stockImage } from "./images.ts";

/** Illustrative imagery used by individual page sections. */
export const aboutImages = {
  main: stockImage("about-farmer-cow", {
    en: "Woman sitting beside a cow eating green fodder (illustrative image)",
    hi: "हरा चारा खाती गाय के पास बैठी महिला (उदाहरण चित्र)",
  }),
  inset: stockImage("about-ploughing", {
    en: "Farmer ploughing a field with a pair of oxen (illustrative image)",
    hi: "बैलों की जोड़ी से खेत जोतता किसान (उदाहरण चित्र)",
  }),
};

export const distributorCtaImage = stockImage("cta-farmer", {
  en: "Portrait of an Indian farmer (illustrative image)",
  hi: "एक भारतीय किसान का चित्र (उदाहरण चित्र)",
});
