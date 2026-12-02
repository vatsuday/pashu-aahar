"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronDown, X } from "lucide-react";
import { contactLink, isActivePath, mainNavigation } from "@/data/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
  id: string;
}

/**
 * Slide-in navigation for screens below the desktop breakpoint.
 * Modal dialog behaviour: locks page scroll, traps focus, closes on Escape.
 */
export function MobileMenu({ open, onClose, pathname, id }: MobileMenuProps) {
  const { t, l } = useTranslation();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const linkClass = (active: boolean) =>
    cn(
      "flex min-h-12 w-full items-center justify-between border-b border-brand-forest/10 text-base font-medium",
      active ? "text-brand-leaf" : "text-brand-ink",
    );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <m.div
            className="absolute inset-0 bg-brand-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <m.div
            ref={panelRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.mainMenu")}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-brand-forest/10 px-4 py-3">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t("nav.closeMenu")}
                className="inline-flex size-11 items-center justify-center rounded-button text-brand-forest hover:bg-brand-cream"
              >
                <X aria-hidden="true" className="size-6" />
              </button>
            </div>

            <nav aria-label={t("nav.mainMenu")} className="flex-1 overflow-y-auto px-5 py-2">
              <ul>
                {mainNavigation.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  const label = item.labelKey ? t(item.labelKey) : "";
                  if (item.children) {
                    return (
                      <li key={item.href}>
                        <button
                          type="button"
                          aria-expanded={productsOpen}
                          onClick={() => setProductsOpen((value) => !value)}
                          className={linkClass(active)}
                        >
                          {label}
                          <ChevronDown
                            aria-hidden="true"
                            className={cn("size-5 transition-transform", productsOpen && "rotate-180")}
                          />
                        </button>
                        {productsOpen && (
                          <ul className="border-b border-brand-forest/10 bg-brand-cream/60 py-1">
                            <li>
                              <Link href={item.href} onClick={onClose} className="flex min-h-11 items-center px-4 text-sm font-semibold text-brand-forest">
                                {t("nav.allProducts")}
                              </Link>
                            </li>
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link href={child.href} onClick={onClose} className="flex min-h-11 items-center px-4 text-sm text-brand-ink">
                                  {child.label ? l(child.label) : null}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={linkClass(active)}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-4 border-t border-brand-forest/10 p-5">
              <Link
                href={contactLink.href}
                onClick={onClose}
                className={buttonClasses("secondary", "lg", "w-full")}
              >
                {contactLink.labelKey ? t(contactLink.labelKey) : null}
              </Link>
              <div className="flex items-center justify-between">
                <LanguageSwitcher />
                <SocialLinks tone="dark" />
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
