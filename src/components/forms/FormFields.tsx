"use client";

import type { ComponentProps, ReactNode } from "react";
import type { FieldError } from "react-hook-form";
import { CircleAlert } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { isTranslationKey } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const controlClass = (invalid: boolean) =>
  cn(
    "block w-full rounded-button border bg-white px-3.5 py-2.5 text-base text-brand-ink transition-colors placeholder:text-brand-muted/70",
    "focus:border-brand-forest focus:ring-2 focus:ring-brand-forest/20 focus:outline-none",
    invalid ? "border-red-700" : "border-brand-forest/20 hover:border-brand-forest/40",
  );

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  error?: FieldError;
  hint?: string;
  children: ReactNode;
  className?: string;
}

/** Label + control + accessible error message (linked via aria-describedby). */
function FieldShell({ id, label, required, error, hint, children, className }: FieldShellProps) {
  const { t } = useTranslation();
  const message = error?.message;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-brand-ink">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-red-700">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !message && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-brand-muted">
          {hint}
        </p>
      )}
      {message && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {isTranslationKey(message) ? t(message) : message}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: FieldError, hint?: string) {
  if (error) return `${id}-error`;
  return hint ? `${id}-hint` : undefined;
}

type BaseProps = { id: string; label: string; error?: FieldError; hint?: string; required?: boolean; className?: string };

export function TextField({ id, label, error, hint, required, className, ...props }: BaseProps & ComponentProps<"input">) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={controlClass(Boolean(error))}
        {...props}
      />
    </FieldShell>
  );
}

export function TextAreaField({ id, label, error, hint, required, className, ...props }: BaseProps & ComponentProps<"textarea">) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <textarea
        id={id}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass(Boolean(error)), "resize-y")}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  required,
  className,
  options,
  placeholder,
  ...props
}: BaseProps & ComponentProps<"select"> & { options: Array<{ value: string; label: string }>; placeholder: string }) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass(Boolean(error)), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23174C35%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10")}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function CheckboxField({ id, label, error, className, ...props }: Omit<BaseProps, "hint"> & ComponentProps<"input">) {
  const { t } = useTranslation();
  const message = error?.message;
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand-forest"
          {...props}
        />
        <label htmlFor={id} className="cursor-pointer text-sm text-brand-ink">
          {label}
        </label>
      </div>
      {message && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {isTranslationKey(message) ? t(message) : message}
        </p>
      )}
    </div>
  );
}
