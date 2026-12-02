"use client";

import { company } from "@/data/company";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/cn";

/**
 * Social media links. URLs are not supplied yet (null), so each icon renders
 * as a non-interactive placeholder with an accessible "coming soon" label.
 * Simple monochrome glyphs (Lucide no longer ships brand icons).
 */
const glyphs: Record<(typeof company.social)[number]["platform"], { label: string; path: string }> = {
  facebook: {
    label: "Facebook",
    path: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z",
  },
  instagram: {
    label: "Instagram",
    path: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 3.5c-2.3 0-2.6 0-3.5.1-3.1.1-4.8 1.8-4.9 4.9-.1.9-.1 1.2-.1 3.5s0 2.6.1 3.5c.1 3.1 1.8 4.8 4.9 4.9.9.1 1.2.1 3.5.1s2.6 0 3.5-.1c3.1-.1 4.8-1.8 4.9-4.9.1-.9.1-1.2.1-3.5s0-2.6-.1-3.5c-.1-3.1-1.8-4.8-4.9-4.9-.9-.1-1.2-.1-3.5-.1Zm0 1.5c2.3 0 2.5 0 3.4.1 2.2.1 3.3 1.2 3.4 3.4.1.9.1 1.1.1 3.4s0 2.5-.1 3.4c-.1 2.2-1.2 3.3-3.4 3.4-.9.1-1.1.1-3.4.1s-2.5 0-3.4-.1c-2.2-.1-3.3-1.2-3.4-3.4-.1-.9-.1-1.1-.1-3.4s0-2.5.1-3.4C5.2 6.2 6.3 5.1 8.6 5c.9-.1 1.1-.1 3.4-.1Z",
  },
  youtube: {
    label: "YouTube",
    path: "M21.2 7.8a2.5 2.5 0 0 0-1.8-1.8C17.8 5.6 12 5.6 12 5.6s-5.8 0-7.4.4A2.5 2.5 0 0 0 2.8 7.8 26 26 0 0 0 2.4 12a26 26 0 0 0 .4 4.2 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.4.4 7.4.4s5.8 0 7.4-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.2 26 26 0 0 0-.4-4.2ZM10.1 14.9V9.1l4.9 2.9-4.9 2.9Z",
  },
  x: {
    label: "X",
    path: "M17.6 3.5h2.9l-6.4 7.3 7.5 9.9h-5.9l-4.6-6-5.3 6H2.9l6.8-7.8-7.2-9.4h6l4.2 5.5 4.9-5.5Zm-1 15.5h1.6L7.5 5.1H5.8L16.6 19Z",
  },
};

export function SocialLinks({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const { t } = useTranslation();
  return (
    <ul className={cn("flex items-center gap-1", className)} aria-label={t("topbar.social")}>
      {company.social.map(({ platform, url }) => {
        const glyph = glyphs[platform];
        const iconClass = cn(
          "inline-flex size-8 items-center justify-center rounded-button transition-colors",
          tone === "light" ? "text-white/80" : "text-brand-forest",
        );
        const svg = (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
            <path d={glyph.path} />
          </svg>
        );
        return (
          <li key={platform}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={glyph.label} className={cn(iconClass, "hover:text-brand-gold")}>
                {svg}
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${glyph.label} — ${t("topbar.socialComingSoon")}`}
                title={`${glyph.label} — ${t("topbar.socialComingSoon")}`}
                className={cn(iconClass, "cursor-not-allowed opacity-70")}
              >
                {svg}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
