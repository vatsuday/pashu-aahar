import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  /** Rendered heading level; sections use h2, page heroes use h1. */
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "flex items-center gap-2.5 text-sm font-semibold tracking-wide uppercase",
            align === "center" && "justify-center",
            tone === "dark" ? "text-brand-leaf" : "text-brand-gold",
          )}
        >
          <span aria-hidden="true" className="h-0.5 w-6 bg-current" />
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          "mt-3 text-[1.75rem] leading-tight sm:text-4xl",
          tone === "light" && "text-white",
        )}
      >
        {title}
      </Heading>
      {intro && (
        <p className={cn("mt-4 text-base sm:text-lg", tone === "dark" ? "text-brand-muted" : "text-white/80")}>
          {intro}
        </p>
      )}
    </div>
  );
}
