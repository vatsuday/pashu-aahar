/**
 * Brand constants for places CSS variables cannot reach
 * (metadata theme colour, inline SVG, Open Graph).
 * Keep in sync with src/styles/theme.css.
 */
export const brandColors = {
  forest: "#174C35",
  leaf: "#78A63D",
  gold: "#EAB942",
  cream: "#F7F4E8",
  white: "#FFFFFF",
  ink: "#1F2937",
} as const;

export type BrandColor = keyof typeof brandColors;
