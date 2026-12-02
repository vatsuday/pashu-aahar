import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/button inline-flex items-center justify-center gap-2 rounded-button font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-gold text-brand-ink hover:bg-brand-gold-dark",
  secondary: "bg-brand-forest text-white hover:bg-brand-forest-dark",
  outline: "border border-brand-forest text-brand-forest hover:bg-brand-forest hover:text-white",
  "outline-light": "border border-white/70 text-white hover:bg-white hover:text-brand-forest",
  ghost: "text-brand-forest hover:bg-brand-forest/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 text-sm",
  md: "min-h-11 px-5 text-[0.95rem]",
  lg: "min-h-12 px-6 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

/** A link styled as a button (navigation actions). */
export function ButtonLink({ variant, size, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

/** A real <button> for in-page actions (forms, toggles). */
export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
