import type { NavItem } from "@/types";
import { products, productCategories } from "./products.ts";

/** Site navigation. Labels are translation keys resolved via useTranslation(). */
export const mainNavigation: NavItem[] = [
  { href: "/", labelKey: "nav.home" },
  { href: "/about/", labelKey: "nav.about" },
  {
    href: "/products/",
    labelKey: "nav.products",
    children: products.map((product) => ({
      href: `/products/${product.slug}/`,
      label: product.name,
    })),
  },
  { href: "/manufacturing/", labelKey: "nav.manufacturing", shortLabelKey: "nav.short.manufacturing" },
  { href: "/network/", labelKey: "nav.network", shortLabelKey: "nav.short.network" },
  { href: "/farmer-corner/", labelKey: "nav.farmerCorner", shortLabelKey: "nav.short.farmerCorner" },
  { href: "/gallery/", labelKey: "nav.gallery", shortLabelKey: "nav.short.gallery" },
  { href: "/distributor/", labelKey: "nav.distributor", shortLabelKey: "nav.short.distributor" },
];

/** Rendered as a button in the header and as a link elsewhere. */
export const contactLink: NavItem = { href: "/contact/", labelKey: "nav.contact" };

export const footerBusinessLinks: NavItem[] = [
  { href: "/distributor/", labelKey: "nav.distributor" },
  { href: "/distributor/?type=dealer", labelKey: "footer.dealerEnquiry" },
  { href: "/contact/", labelKey: "nav.contact" },
];

export const footerCategoryLinks: NavItem[] = productCategories.map((category) => ({
  href: `/products/?category=${category.slug}`,
  label: category.name,
}));

/** True when `href` is the current page (or a parent section of it). */
export function isActivePath(pathname: string, href: string): boolean {
  const clean = (value: string) => value.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const current = clean(pathname);
  const target = clean(href);
  return target === "/" ? current === "/" : current === target || current.startsWith(`${target}/`);
}
