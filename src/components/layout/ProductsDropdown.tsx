"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types";

interface ProductsDropdownProps {
  item: NavItem;
  active: boolean;
}

/**
 * Desktop "Our Products" menu. Opens on hover or click/Enter, closes on
 * Escape, outside click or link selection. Uses the disclosure pattern
 * (button + list of links), which works well with screen readers.
 */
export function ProductsDropdown({ item, active }: ProductsDropdownProps) {
  const { t, l } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  /** When hover opened the menu; a click right after must not toggle it shut. */
  const hoverOpenedAt = useRef(0);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openOnHover = () => {
    window.clearTimeout(closeTimer.current);
    if (!open) hoverOpenedAt.current = Date.now();
    setOpen(true);
  };
  const toggleOnClick = () => {
    // Hover and click arrive back-to-back on mouse devices: keep it open.
    if (Date.now() - hoverOpenedAt.current < 500) {
      setOpen(true);
      return;
    }
    setOpen((value) => !value);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={openOnHover}
      onMouseLeave={closeSoon}
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggleOnClick}
        className={cn(
          "inline-flex min-h-11 items-center gap-1 rounded-button px-2.5 text-[0.9rem] font-medium transition-colors hover:text-brand-leaf",
          active ? "text-brand-leaf" : "text-brand-ink",
        )}
      >
        {"labelKey" in item && item.labelKey ? t(item.labelKey) : null}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={panelId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 z-50 w-80 -translate-x-1/2 pt-2"
          >
            <div className="overflow-hidden rounded-card border border-brand-forest/10 bg-white shadow-xl shadow-brand-forest/10">
              <ul className="p-2">
                {item.children?.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-10 items-center rounded-button px-3 text-sm text-brand-ink transition-colors hover:bg-brand-cream hover:text-brand-forest"
                    >
                      {child.label ? l(child.label) : null}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-between bg-brand-forest px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-forest-dark"
              >
                {t("nav.allProducts")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
