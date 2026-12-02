import Link from "next/link";
import { cn } from "@/lib/cn";
import { company } from "@/data/company";

/**
 * TEMPORARY typography-based logo — replace with the official logo after approval.
 * Mark: a gold four-point pole star ("Dhruv" = the Pole Star) on forest green.
 * The same mark is used for the favicon (src/app/icon.svg) and /public/logo.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("size-10 shrink-0", className)}>
      <rect width="48" height="48" rx="6" className="fill-brand-forest" />
      <path
        d="M24 7 L27.6 20.4 L41 24 L27.6 27.6 L24 41 L20.4 27.6 L7 24 L20.4 20.4 Z"
        className="fill-brand-gold"
      />
      <circle cx="24" cy="24" r="3" className="fill-brand-forest" />
    </svg>
  );
}

interface LogoProps {
  /** "dark" text for light backgrounds, "light" text for the green footer. */
  tone?: "dark" | "light";
  className?: string;
  href?: string;
}

export function Logo({ tone = "dark", className, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${company.name.en} — home`}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          lang="en"
          className={cn(
            "text-[1.05rem] font-bold tracking-tight sm:text-lg",
            tone === "dark" ? "text-brand-forest" : "text-white",
          )}
        >
          {company.name.en}
        </span>
        <span
          lang="hi"
          className={cn(
            "mt-1 font-hindi text-[0.8rem] font-medium",
            tone === "dark" ? "text-brand-leaf" : "text-brand-gold",
          )}
        >
          {company.name.hi}
        </span>
      </span>
    </Link>
  );
}
