import { z } from "zod";
import type { TranslationKey } from "@/lib/i18n";

/**
 * Form validation schemas (shared by the demo forms and, later, the backend).
 * Error messages are translation keys, resolved in the UI with t().
 */
const msg = (key: TranslationKey) => ({ message: key });

/** Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6–9. */
export const INDIAN_MOBILE_PATTERN = /^(?:\+?91|0)?[6-9]\d{9}$/;
/** Indian PIN code: 6 digits, first digit 1–9. */
export const PIN_CODE_PATTERN = /^[1-9]\d{5}$/;

const stripSpaces = (value: string) => value.replace(/[\s-]/g, "");

const requiredText = (min = 1, max = 120) =>
  z
    .string()
    .trim()
    .min(1, msg("forms.errors.required"))
    .min(min, msg("forms.errors.tooShort"))
    .max(max, msg("forms.errors.tooLong"));

export const mobileField = z
  .string()
  .trim()
  .min(1, msg("forms.errors.required"))
  .transform(stripSpaces)
  .pipe(z.string().regex(INDIAN_MOBILE_PATTERN, msg("forms.errors.mobile")));

export const emailField = z
  .string()
  .trim()
  .min(1, msg("forms.errors.required"))
  .pipe(z.email(msg("forms.errors.email")));

export const consentField = z.boolean().refine((value) => value === true, msg("forms.errors.consent"));

export const contactSchema = z.object({
  name: requiredText(2, 80),
  mobile: mobileField,
  email: emailField,
  subject: requiredText(3, 120),
  message: requiredText(10, 1000),
  consent: consentField,
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactFormValues = z.output<typeof contactSchema>;

/** Simulated submit delay so the loading state is visible in the demo. */
export const DEMO_SUBMIT_DELAY_MS = 900;
