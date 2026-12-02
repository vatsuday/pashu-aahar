"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { contactLink, isActivePath, mainNavigation } from "@/data/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { ProductsDropdown } from "./ProductsDropdown";
import { MobileMenu } from "./MobileMenu";

/** Sticky site header. Full navigation from 1280px, hamburger menu below. */
export function Header() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** Close the mobile menu and return keyboard focus to the button that opened it. */
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  return (
    <header
      className={cn(
        // No backdrop-filter here: it would become the containing block for the fixed mobile menu.
        "sticky top-0 z-50 border-b bg-white transition-shadow duration-300",
        scrolled ? "border-brand-forest/10 shadow-md shadow-brand-forest/5" : "border-transparent",
      )}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />

        <nav aria-label={t("nav.mainMenu")} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNavigation.map((item) => {
              const active = isActivePath(pathname, item.href);
              if (item.children) {
                return (
                  <li key={item.href}>
                    <ProductsDropdown item={item} active={active} />
                  </li>
                );
              }
              const key = item.shortLabelKey ?? item.labelKey;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-2.5 text-[0.9rem] font-medium transition-colors hover:text-brand-leaf",
                      "after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-gold after:transition-transform hover:after:scale-x-100",
                      active ? "text-brand-leaf after:scale-x-100" : "text-brand-ink",
                    )}
                  >
                    {key ? t(key) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Visibility lives on wrappers so it never fights the components' own display classes. */}
          <div className="hidden items-center gap-2 sm:flex">
            {/* From 768px the top bar has its own switcher; show this one once the top bar scrolls away. */}
            <div className={cn(!scrolled && "md:hidden")}>
              <LanguageSwitcher />
            </div>
            <ButtonLink href={contactLink.href} variant="secondary" size="sm">
              {contactLink.labelKey ? t(contactLink.labelKey) : null}
            </ButtonLink>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={t("nav.openMenu")}
            className="inline-flex size-11 items-center justify-center rounded-button text-brand-forest hover:bg-brand-cream xl:hidden"
          >
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </div>
      </div>

      <MobileMenu id={menuId} open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </header>
  );
}
