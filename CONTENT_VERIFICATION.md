# Content Verification Register

Lists every item of company information on the site and whether the client has confirmed it.
**Update this file whenever the client confirms or supplies information.**

| Status | Meaning |
| --- | --- |
| ✅ Confirmed | Supplied by the client. Do not change it without the client's approval. |
| 🟡 Provisional | Proposed wording that needs client approval |
| ⬜ Placeholder | Unknown. The UI shows "To be confirmed" rather than made-up data |

## Confirmed by client

| Item | Value | Source in code |
| --- | --- | --- |
| Company name (EN) | Dhruv Pashu Aahar | `src/data/company.ts` |
| Company name (HI) | ध्रुव पशु आहार | `src/data/company.ts` |
| Industry | Cattle feed and animal nutrition | — |
| Total districts | 40+ | `src/data/network.ts` (test-guarded) |
| Total villages | 7,000 | `src/data/network.ts` (test-guarded) |
| Total distributors | 190 | `src/data/network.ts` (test-guarded) |
| Total retailers | 18,000 | `src/data/network.ts` (test-guarded) |

## Provisional (needs approval)

| Item | Current value | Source in code |
| --- | --- | --- |
| Tagline | "स्वस्थ पशु, समृद्ध किसान" / "Healthy Cattle, Prosperous Farmers." | `src/data/company.ts` |
| Company description | Generic marketing introduction | `src/data/company.ts` |
| Brand colours and typography | Initial palette from the brief | `src/styles/theme.css`, `src/lib/brand.ts` |
| Logo | Temporary typographic logo with a pole-star mark | `src/components/ui/Logo.tsx`, `src/app/icon.svg`, `public/logo/` |
| Hero slide copy | Marketing copy | `src/data/banners.ts` |
| Homepage About text and key points | Generic introduction. No history, year, capacity or certifications. | `src/locales/*.json` (`home.about.*`) |
| "Why Choose Us" brand values | Five proposed values, written as commitments rather than performance claims | `src/data/values.ts` |
| Section headings and calls to action | Marketing copy | `src/locales/*.json` (`home.*`) |

## Placeholders (not yet supplied)

| Item | Notes |
| --- | --- |
| Phone / customer support number | `null`. Never invent one. |
| Email address | `null` |
| Office address and map location | `null`. No map pin until confirmed. |
| WhatsApp number | `null` |
| Social media URLs | `null` |
| Product range | 6 **illustrative** categories. These are not confirmed products. |
| Product composition / nutrition values | All `null` (test-guarded) |
| Pack sizes, packaging type, shelf life | All `null` (test-guarded) |
| Product benefits and feeding guidelines | Empty / `null`. No health or milk-yield claims. |
| Product packaging images | Branded placeholder until real packshots are provided |
| Company history, year of establishment, capacity, certifications | Not shown anywhere |
| Manufacturing process | A generic six-step flow, labelled "Illustrative" on the page (`src/data/manufacturing.ts`) |
| Farmer Corner articles | Sample previews only. Full articles need expert review. |
| Photography | 24 Unsplash-License stock photos, listed in `IMAGE_CREDITS.csv` and `src/data/images.ts`. All alt text ends "(illustrative image)", and the gallery says so on the page. They must never be presented as the company's own facilities, staff or events. |
| Product packaging | Illustrated feed-bag mock-ups (`PackagingPlaceholder`), labelled "Placeholder" |
| Map | A "location to be confirmed" panel. No map pin or map API. |

## Image selection rules applied
- Only photos under the free Unsplash License (no Unsplash+).
- Photos showing third-party business names, shop signs, phone numbers or brand mascots were rejected or replaced.
  This included a hero truck with a transporter's name, a shop sign with a business name and phone numbers, and a dairy brand mascot.
- Incidental equipment-maker marks remain on two photos and are not competitors: a grain-silo maker's name on the silos (`mfg-processing`) and a vehicle-maker emblem on a truck grille (`distribution-truck`).
  Replace them if the client prefers.
- Religious and political gatherings were avoided for the "Events" category.
