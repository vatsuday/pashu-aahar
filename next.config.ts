import type { NextConfig } from "next";

/**
 * Static export configuration for Cloudflare Pages (free tier, no server).
 *
 * - `output: "export"` emits plain HTML/CSS/JS into `out/`.
 * - `trailingSlash: true` emits `/about/index.html`, which static hosts
 *   (including Cloudflare Pages) serve without rewrite rules.
 * - The default Next.js image optimiser needs a server, so a custom loader
 *   serves pre-generated WebP variants (see src/lib/image-loader.ts and
 *   scripts/optimize-images.py).
 *
 * `cacheComponents` / `partialPrefetching` from the default template were
 * removed: they target server rendering and add nothing to a static export.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1280, 1920],
    imageSizes: [320],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
