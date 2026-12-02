# Project Progress — Dhruv Pashu Aahar Website Demo

| # | Milestone | Status |
| --- | --- | --- |
| 1 | Project foundation | ✅ Approved |
| 2 | Homepage development | ✅ Complete, awaiting review |
| 3 | Remaining pages | ⏳ Not started (temporary page shells keep every link working) |
| 4 | Functional interactions | 🟡 Partly done in M2 (language, lightbox, counters, mobile menu, contact form validation) |
| 5 | Testing and improvements | ⏳ Not started |
| 6 | Demo deployment preparation | 🟡 Static export already configured in M1 |

---

## Milestone 1 — Project foundation (2026-12-02)

### Completed
- Inspected the working directory. It was empty, so this is a greenfield project.
- Scaffolded Next.js 16.4.6 (App Router, TypeScript strict, Tailwind CSS 4, ESLint, `src/` dir, `@/*` alias).
- Installed `motion`, `lucide-react`, `react-hook-form`, `zod`, `@hookform/resolvers`. No other dependencies.
- **Static export** set up for Cloudflare Pages: `output: "export"`, `trailingSlash: true`, `images.unoptimized`.
- **Brand theme** is centralised in `src/styles/theme.css` (Tailwind `@theme` tokens: `brand-forest`, `brand-leaf`, `brand-gold`, `brand-cream`, `brand-ink`, and more). `src/lib/brand.ts` mirrors it for metadata.
- **Typography**: Poppins (Latin) and Noto Sans Devanagari (Hindi) via `next/font`. They are self-hosted at build time.
- **Temporary logo**: a typographic wordmark with a gold pole-star mark ("Dhruv" means the Pole Star). Also used as the favicon (`src/app/icon.svg`) and in `public/logo/logo-mark.svg`.
- **Global layout**: fonts, a skip-to-content link, the language provider, noindex metadata, Open Graph defaults and the theme colour.
- **Types** (`src/types`): `Locale`, `LocalizedText`, `VerificationStatus`, `Product`, `NetworkStat`, `Banner`, `Article`, `CompanyInfo`, `NavItem`, `ImageAsset`.
- **Mock data** (`src/data`): company, network (confirmed figures), products (6 illustrative), categories, banners, articles and navigation.
- **i18n architecture**: `en.json` / `hi.json`, the `LanguageProvider` (localStorage, synced across tabs, updates `<html lang>`), `useTranslation()` with type-safe keys, and a `LanguageSwitcher` component.
- **Tests**: data-integrity suite in `tests/data.test.ts`.
- Cloudflare `public/_headers`: `X-Robots-Tag: noindex`.
- Temporary foundation preview page at `/`, which shows the palette, fonts, language switching and network figures.
- Docs: `README.md`, `CONTENT_VERIFICATION.md`, this file. `git init` done (no commits yet).

### Testing results
| Check | Result |
| --- | --- |
| `npm test` | ✅ 5/5 pass: network figures exact, EN/HI key parity, bilingual data complete, product slugs and relations valid, placeholders not invented |
| `npm run typecheck` | ✅ 0 errors |
| `npm run lint` | ✅ 0 errors / 0 warnings |
| `npm run build` | ✅ Static export to `out/` (`index.html`, `404.html`, `icon.svg`, `_headers`) |
| Browser (served `out/`) | ✅ Renders correctly; EN→HI switch works; preference survives reload; `<html lang>` updates; 0 console errors |
| Horizontal overflow | ✅ None at 320 / 375 / 768 / 1536 px |

### Issues / limitations
- The reference sites (two `share.google` links) could not be analysed. Both only redirect to a Google search page. The brief's own requirements were used instead. Direct URLs are needed to analyse them.
- `create-next-app`'s automatic install failed under npm 12 (`EALLOWSCRIPTS`). Running `npm install` manually worked, so this has no lasting effect.
- With a static export, pages are pre-rendered in English. Hindi users see English briefly until hydration applies their saved preference. This is the expected trade-off without a server.
- There are no photographs yet. Licensed or generated imagery is needed for M2 (hero, about, manufacturing, gallery).

### Pending requirements (client inputs)
- Official logo, contact details, address, social URLs (see `CONTENT_VERIFICATION.md`).
- Confirmed product range, packaging, composition.
- Approval of tagline and colour palette.

### Next milestone plan (M2: Homepage)
Top bar → sticky header (dropdown, language switch, mobile menu) → hero carousel (3 slides, autoplay / pause / arrows / dots, reduced-motion aware) → about → product cards → network counters (in-view animation) → why choose us → illustrative manufacturing flow → farmer corner → gallery preview with lightbox → distributor CTA → contact preview → footer with back-to-top. Source licensed agricultural imagery into `/public`.

---

## Milestone 2 — Homepage (2026-12-02)

### Completed (in the order of the brief's homepage sections)
1. **Top bar** (768px and up): support and email placeholders ("details coming soon"), social placeholders ("link coming soon"), language switcher.
2. **Sticky header**: logo; full navigation from 1280px with an active-link underline; accessible **Products dropdown** (hover or click, Escape, outside click); **Contact** button; language switcher, which appears once the top bar scrolls away; **mobile menu** (slide-in dialog with focus trap, Escape, scroll lock, expandable Products list, focus returns to the menu button).
3. **Hero carousel**: 3 slides with crossfading background images, animated text, prev/next, indicators, pause/play, arrow keys and touch swipe. Autoplay pauses on hover or focus and never starts for reduced-motion visitors. ARIA carousel pattern, plus a visually hidden page `<h1>`.
4. **About**: two-column layout with a photo collage, the tagline card, key points, Read More and a "Provisional" badge.
5. **Products**: reusable `ProductCard` with an original illustrated feed-bag mock-up per category, labelled "Placeholder". View Details goes to `/products/[slug]/`; Enquire Now goes to `/contact/?product=…`. View All Products. Illustrative-range note.
6. **Our Network**: deep-green band, 4 confirmed figures with icons and count-up counters triggered by scrolling into view. 2×2 on mobile, one row from 1024px. Screen readers get the final value; there is no map.
7. **Why Choose Us**: 5 proposed values in an icon grid, badged "Provisional".
8. **Quality & Manufacturing**: 6-step connected process strip (desktop) and numbered step cards with photos, badged "Illustrative" with a verification note.
9. **Farmer Corner**: 4 sample article cards with read time and a "Placeholder" badge.
10. **Media & Gallery**: category filters, a grid with a feature tile, and a **lightbox** (native `<dialog>`: arrows, swipe, Escape, credits, focus returned to the tile).
11. **Become a Distributor**: CTA panel with "Grow Your Business With Dhruv Pashu Aahar" and buttons to `/distributor/` and `/contact/`.
12. **Contact**: placeholder detail cards, a map placeholder, and the **contact form** (React Hook Form + Zod). It enforces required fields, the Indian mobile format (+91/0 prefix allowed), email format, length limits and consent, with accessible errors and focus on the first invalid field. It shows a loading state, then the exact demo success message. No network request is made (verified). The form code loads only when the section approaches.
13. **Footer**: logo, intro, tagline, quick links, product categories, business links, contact placeholders, social placeholders, copyright, photo-credit and demo notes. A **Back to top** button appears after scrolling.

**Supporting work**
- **Images**: 24 Unsplash-License photos, each visually reviewed, stored in `/public` as WebP. 640px and 1280px variants come from `scripts/optimize-images.py`, and a custom `next/image` loader (`src/lib/image-loader.ts`) serves them with the static export. Credits are in `IMAGE_CREDITS.csv`.
- **Data**: `images.ts` (registry and credits), `values.ts`, `manufacturing.ts`, `gallery.ts`, `sections.ts`, and the navigation helpers. All homepage text is in both locale files.
- **Temporary page shells** for all 9 inner routes and the 6 product pages (`generateStaticParams`), so no link 404s before M3.
- **New tests**: image registry sizes, variants and credits (7 tests total).
- **Performance**: initial homepage JS cut from 309 KB to 243 KB gzipped (lazy form, `motion/react-m`, a requestAnimationFrame counter instead of Motion's `animate()`). About 165 KB of that is the React/Next.js framework itself.

### Bugs found and fixed during testing
- Products dropdown closed immediately on mouse click: the hover-open and click-toggle events clashed.
- Header controls overflowed at 320px: base `inline-flex` classes overrode `hidden`. Visibility now lives on wrapper elements.
- Mobile menu was squashed to header height: the header's `backdrop-filter` became the containing block for the fixed menu. Removed.
- Duplicate language switchers on desktop.
- Gallery preview left an empty half row (now 6 items, ordered to cover every category).
- Replaced 4 unsuitable photos: one was actually wine corks, one showed a non-cattle animal, and two showed third-party business names. Rewrote alt texts to match each photo exactly.
- The image script re-compressed originals on every run; it now skips up-to-date images.

### Testing results
| Check | Result |
| --- | --- |
| `npm run typecheck` / `npm run lint` | ✅ 0 errors, 0 warnings |
| `npm test` | ✅ 7/7 |
| `npm run build` | ✅ 18 static pages in `out/` |
| Internal links (15 unique paths on the homepage) | ✅ all 200 |
| Images (84 src/srcset URLs) | ✅ none broken; cards load 640px variants |
| Horizontal overflow, EN and HI, at 320/375/425/768/1024/1440/1920 | ✅ none (4 routes × 7 widths × 2 languages) |
| Language switch | ✅ every visible string translates (remaining Latin text is the logo, tagline card, packaging art and the word "Unsplash", marked `lang="en"`) |
| Contact form | ✅ required, format and consent errors; loading state; success message; **0 network requests** |
| Lightbox / dropdown / mobile menu | ✅ keyboard (Escape, arrows, focus trap, focus return), click and link navigation |
| Accessibility scan | ✅ one h1, no skipped heading levels, all images have alt, all controls named, no duplicate IDs, touch targets ≥ 44px |
| Console | ✅ 0 messages during load, scroll and language switching |

### Issues / limitations
- Reduced-motion behaviour was checked by code review only; the browser can't emulate the OS setting here. Also untested on real phones and in Safari, which should be checked on a device before the client demo.
- Hindi visitors see English for a moment before their saved preference applies (a static-export trade-off, noted in M1).
- The inner pages are temporary shells until M3.
- Photos are stock, so the site will look more authentic with the client's own photography.

### Pending requirements (client inputs)
Unchanged from M1: logo, contact details, address, social URLs, confirmed products, tagline approval, real photography.

### Next milestone plan (M3: Remaining pages)
About Us → product catalogue (search and category filter, reading `?category=`) → product detail (gallery, specs with "to be confirmed" placeholders, related products, enquiry pre-filling the subject from `?product=`) → Quality & Manufacturing → Our Network → Farmer Corner → full Gallery → Distributor application (full form, Indian state/district/PIN validation) → Contact Us page. Reuse the M2 components (`ProductCard`, `NetworkStats`, `ManufacturingPreview`, `GalleryGrid`, `ContactPreview`).
