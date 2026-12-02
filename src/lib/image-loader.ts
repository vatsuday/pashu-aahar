/**
 * next/image loader for static export (no image server).
 *
 * scripts/optimize-images.py pre-generates `name-640.webp` and `name-1280.webp`
 * next to each original, and this loader maps each srcset width to the
 * smallest file that is wide enough. Other files (SVG, remote URLs) pass through.
 */
interface LoaderProps {
  src: string;
  width: number;
  quality?: number;
}

const VARIANT_WIDTHS = [640, 1280] as const;

export default function imageLoader({ src, width }: LoaderProps): string {
  if (!src.startsWith("/") || !src.endsWith(".webp")) return src;
  const base = src.slice(0, -".webp".length);
  const variant = VARIANT_WIDTHS.find((candidate) => width <= candidate);
  return variant ? `${base}-${variant}.webp` : src;
}
