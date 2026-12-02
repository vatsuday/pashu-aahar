import type { CompanyInfo } from "@/types";

/**
 * Company information.
 * Only the name and network figures are confirmed by the client.
 * Contact details are intentionally null — never invent phone numbers,
 * e-mail addresses or office locations.
 */
export const company: CompanyInfo = {
  name: { en: "Dhruv Pashu Aahar", hi: "ध्रुव पशु आहार" },
  shortName: "DPA",
  tagline: {
    en: "Healthy Cattle, Prosperous Farmers.",
    hi: "स्वस्थ पशु, समृद्ध किसान",
    status: "provisional",
  },
  description: {
    en: "Dhruv Pashu Aahar is an Indian cattle feed and animal nutrition brand serving farmers, dairy owners and trade partners through a wide distribution network.",
    hi: "ध्रुव पशु आहार एक भारतीय पशु आहार ब्रांड है, जो अपने विस्तृत वितरण नेटवर्क के माध्यम से किसानों, डेयरी पालकों और व्यापारिक साझेदारों तक पहुँचता है।",
    status: "provisional",
  },
  contact: {
    phone: { value: null, status: "placeholder" },
    email: { value: null, status: "placeholder" },
    address: { value: null, status: "placeholder" },
    whatsapp: { value: null, status: "placeholder" },
  },
  social: [
    { platform: "facebook", url: null },
    { platform: "instagram", url: null },
    { platform: "youtube", url: null },
    { platform: "x", url: null },
  ],
};
