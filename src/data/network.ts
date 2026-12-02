import type { NetworkStat } from "@/types";

/**
 * CONFIRMED network statistics supplied by the client.
 * These values must remain exactly as provided — do not round or edit.
 * Guarded by tests/data.test.ts.
 */
export const networkStats: NetworkStat[] = [
  {
    id: "districts",
    value: 40,
    suffix: "+",
    label: { en: "Total Districts", hi: "कुल ज़िले" },
    icon: "map-pin",
  },
  {
    id: "villages",
    value: 7000,
    suffix: "",
    label: { en: "Total Villages", hi: "कुल गाँव" },
    icon: "home",
  },
  {
    id: "distributors",
    value: 190,
    suffix: "",
    label: { en: "Total Distributors", hi: "कुल वितरक" },
    icon: "truck",
  },
  {
    id: "retailers",
    value: 18000,
    suffix: "",
    label: { en: "Total Retailers", hi: "कुल खुदरा विक्रेता" },
    icon: "store",
  },
];
