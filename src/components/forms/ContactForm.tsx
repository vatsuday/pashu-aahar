"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/Button";
import {
  DEMO_SUBMIT_DELAY_MS,
  contactSchema,
  type ContactFormInput,
  type ContactFormValues,
} from "@/lib/validation";
import { CheckboxField, TextAreaField, TextField } from "./FormFields";
import { DemoFormNotice, DemoFormSuccess } from "./DemoFormStatus";

/**
 * Contact enquiry form — DEMO ONLY.
 * Validates in the browser and then shows a success message.
 * Nothing is sent, stored or logged. Backend integration point: onSubmit.
 */
export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const { t } = useTranslation();
  const uid = useId();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", mobile: "", email: "", subject: defaultSubject, message: "", consent: false },
  });

  const onSubmit = async () => {
    // Intentionally no network request and no logging of personal data.
    await new Promise((resolve) => setTimeout(resolve, DEMO_SUBMIT_DELAY_MS));
    reset();
    setSubmitted(true);
  };

  if (submitted) return <DemoFormSuccess onReset={() => setSubmitted(false)} />;

  const id = (name: string) => `${uid}-${name}`;

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <DemoFormNotice />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id={id("name")} label={t("forms.fullName")} required autoComplete="name" error={errors.name} {...register("name")} />
        <TextField
          id={id("mobile")}
          label={t("forms.mobile")}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="98XXXXXXXX"
          error={errors.mobile}
          {...register("mobile")}
        />
      </div>
      <TextField id={id("email")} label={t("forms.email")} required type="email" autoComplete="email" error={errors.email} {...register("email")} />
      <TextField id={id("subject")} label={t("forms.subject")} required error={errors.subject} {...register("subject")} />
      <TextAreaField id={id("message")} label={t("forms.message")} required error={errors.message} {...register("message")} />
      <CheckboxField id={id("consent")} label={t("forms.consent")} error={errors.consent} {...register("consent")} />
      <Button type="submit" variant="secondary" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            {t("buttons.submitting")}
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="size-4" />
            {t("buttons.submit")}
          </>
        )}
      </Button>
      <p className="sr-only" aria-live="polite">
        {isSubmitting ? t("buttons.submitting") : ""}
      </p>
    </form>
  );
}
