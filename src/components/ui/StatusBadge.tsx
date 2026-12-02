"use client";

import { Info } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/cn";

type Status = "placeholder" | "provisional" | "illustrative";

const keys = {
  placeholder: "common.placeholder",
  provisional: "common.provisional",
  illustrative: "common.illustrative",
} as const;

/** Visible marker for content that is not confirmed by the client. */
export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const { t } = useTranslation();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-button bg-brand-gold/20 px-2 py-0.5 text-xs font-medium text-brand-ink",
        className,
      )}
    >
      <Info aria-hidden="true" className="size-3" />
      {t(keys[status])}
    </span>
  );
}

/** A short "illustrative — to be verified" notice line. */
export function DemoNote({ children, tone = "dark", className }: { children: string; tone?: "dark" | "light"; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-sm",
        tone === "dark" ? "text-brand-muted" : "text-white/75",
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {children}
    </p>
  );
}
