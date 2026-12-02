# Dhruv Pashu Aahar — Corporate Website Demo

A bilingual (English / हिन्दी) corporate website prototype for **Dhruv Pashu Aahar (ध्रुव पशु आहार)**, a cattle feed and animal nutrition brand.
The project is built frontend-first so the client can approve the design. It has no backend, database or API keys.

> **Status:** Milestone 2 (homepage) complete. See [PROJECT_PROGRESS.md](./PROJECT_PROGRESS.md).
> Unverified company information is tracked in [CONTENT_VERIFICATION.md](./CONTENT_VERIFICATION.md).

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4, with brand tokens in `src/styles/theme.css` |
| Animation | Motion (`motion`) |
| Icons | Lucide React |
| Forms | React Hook Form and Zod (`@hookform/resolvers`) |
| i18n | A small custom provider with JSON locale files and localStorage persistence |
| Tests | Node's built-in test runner (`node --test`) with native TS type stripping, so no extra dependency |
| Hosting target | Static export → Cloudflare Pages |

## Getting started

Requires Node.js 22 or later (developed on Node 26) and npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production static export into `out/` |
| `npm run typecheck` | Generate Next route types, then `tsc --noEmit` |
| `npm run lint` | ESLint (Next core-web-vitals and TypeScript rules) |
| `npm test` | Data integrity tests (network figures, translation parity, placeholders) |
| `npm run check` | typecheck, lint and test together |

## Project structure

```
src/
  app/            Routes (App Router), root layout, favicon (icon.svg), globals.css
  components/     layout/ homepage/ products/ forms/ gallery/ ui/
  data/           Mock data (company, products, network, banners, articles, navigation)
  locales/        en.json, hi.json (UI copy)
  hooks/          useTranslation
  providers/      LanguageProvider (locale store)
  types/          Shared domain types
  lib/            i18n helpers, brand constants, cn()
  styles/         theme.css (brand design tokens)
public/           images/ products/ banners/ gallery/ logo/ and _headers (Cloudflare)
scripts/          optimize-images.py (responsive WebP variants, dev-only)
tests/            node:test suites
IMAGE_CREDITS.csv source and photographer of every stock photo
```

### Architecture notes

- **Data is kept separate from presentation.** Components read typed data from `src/data/*`. Each file matches a type in `src/types` and can later be swapped for API calls.
- **Bilingual content.** UI copy lives in `src/locales/*.json` and is read with `t("nav.home")`, which is type-checked. Data fields use `{ en, hi }` objects and are read with `l(product.name)`.
- **Language preference** is saved in `localStorage` (`dpa-locale`). Pages are pre-rendered in English, and the saved language is applied after hydration.
- **Rebranding.** Change colours and fonts in `src/styles/theme.css` (and `src/lib/brand.ts`). Swap the logo in `src/components/ui/Logo.tsx` and `src/app/icon.svg`.
- **Unverified facts** are typed as `null` or `status: "placeholder"`. The UI shows "To be confirmed" instead of invented values.

## Images

Photos are illustrative stock images under the Unsplash License, stored locally in `/public` as WebP.

To add or replace an image:
1. Save a `.webp` file in `public/banners`, `public/images`, `public/gallery` or `public/products`.
2. Run `python scripts/optimize-images.py`. It needs Pillow and creates `-640` and `-1280` variants.
3. Register the image in `src/data/images.ts` with its real width and height, and add a row to `IMAGE_CREDITS.csv`.
4. Run `npm test`. The tests check the file sizes, variants and credits.

`next/image` uses a custom loader (`src/lib/image-loader.ts`) that picks the right variant, so responsive images work without an image server.

## SEO / indexing

The demo is **noindex**. It uses `robots` metadata in the root layout plus an `X-Robots-Tag` header in `public/_headers`. Remove both after client approval.

## Deployment

`wrangler.jsonc` tells Cloudflare to serve the static `out/` folder (no server code).
In Cloudflare (Workers & Pages → connect the Git repository) use build command `npm run build` and deploy command `npx wrangler deploy`.
Without `wrangler.jsonc`, `wrangler deploy` tries to set the project up as a Next.js server (OpenNext), which fails for this static export.
Full deployment notes follow in Milestone 6.
Nothing is deployed to an external account without the owner's permission.
