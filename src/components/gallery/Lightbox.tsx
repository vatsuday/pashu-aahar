"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import type { GalleryItem } from "@/types";

interface LightboxProps {
  items: GalleryItem[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Image viewer built on the native <dialog> element: the browser provides
 * the modal focus trap, inert background and Escape-to-close.
 * Arrow keys and swipe move between images.
 */
export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const { t, l } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const open = index !== null;
  const count = items.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!open && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + count) % count);
  };

  const item = index !== null ? items[index] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("home.gallery.dialogLabel")}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
        touchStartX.current = null;
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-brand-ink/90"
    >
      {item && index !== null && (
        <div className="pointer-events-none flex h-full flex-col">
          <div className="pointer-events-auto flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-sm text-white/75 tabular-nums">
              {index + 1} / {count}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("home.gallery.close")}
              autoFocus
              className="inline-flex size-11 items-center justify-center rounded-button bg-white/10 hover:bg-white/20"
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <m.figure
                key={item.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto flex max-h-full flex-col items-center"
              >
                <Image
                  src={item.image.src}
                  alt={l(item.image.alt)}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="100vw"
                  className="max-h-[calc(100dvh-9rem)] w-auto rounded-card object-contain"
                />
                <figcaption className="mt-3 text-center text-sm">
                  <span className="font-medium">{l(item.caption)}</span>
                  <span lang="en" className="block text-xs text-white/60">
                    {item.image.credit}
                  </span>
                </figcaption>
              </m.figure>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={t("home.gallery.previous")}
                  className="pointer-events-auto absolute left-2 inline-flex size-12 items-center justify-center rounded-button bg-white/10 hover:bg-white/25 sm:left-6"
                >
                  <ChevronLeft aria-hidden="true" className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={t("home.gallery.next")}
                  className="pointer-events-auto absolute right-2 inline-flex size-12 items-center justify-center rounded-button bg-white/10 hover:bg-white/25 sm:right-6"
                >
                  <ChevronRight aria-hidden="true" className="size-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
