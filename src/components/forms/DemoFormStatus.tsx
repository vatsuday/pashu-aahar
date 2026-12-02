"use client";

import { CircleCheck, ShieldCheck } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/Button";

/** Notice shown above every demo form: nothing is transmitted. */
export function DemoFormNotice() {
  const { t } = useTranslation();
  return (
    <p className="flex items-start gap-2 rounded-button border border-brand-gold/50 bg-brand-gold/10 px-3 py-2.5 text-sm text-brand-ink">
      <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-forest" />
      {t("forms.simulatedNotice")}
    </p>
  );
}

/** Success panel after client-side validation passes (no data leaves the browser). */
export function DemoFormSuccess({ onReset }: { onReset: () => void }) {
  const { t } = useTranslation();
  return (
    <div role="status" className="flex flex-col items-center rounded-card border border-brand-leaf/40 bg-brand-leaf-light px-6 py-10 text-center">
      <CircleCheck aria-hidden="true" className="size-12 text-brand-leaf" />
      <p className="mt-4 text-xl font-semibold text-brand-forest">{t("forms.successTitle")}</p>
      <p className="mt-2 max-w-md text-brand-ink">{t("forms.demoSuccess")}</p>
      <Button variant="outline" className="mt-6" onClick={onReset}>
        {t("forms.resetForm")}
      </Button>
    </div>
  );
}
