"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";

/** Same-height placeholder so the page does not jump when the form loads. */
function FormSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-5">
      <div className="h-10 rounded-button bg-brand-gold/15" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="h-[4.6rem] rounded-button bg-brand-forest/5" />
        <div className="h-[4.6rem] rounded-button bg-brand-forest/5" />
      </div>
      <div className="h-[4.6rem] rounded-button bg-brand-forest/5" />
      <div className="h-[4.6rem] rounded-button bg-brand-forest/5" />
      <div className="h-36 rounded-button bg-brand-forest/5" />
      <div className="h-6 w-2/3 rounded-button bg-brand-forest/5" />
      <div className="h-12 w-36 rounded-button bg-brand-forest/10" />
    </div>
  );
}

const ContactForm = dynamic(() => import("./ContactForm").then((module) => module.ContactForm), {
  ssr: false,
  loading: FormSkeleton,
});

/**
 * Loads the contact form (React Hook Form + Zod) only when it is about to
 * scroll into view, keeping that code out of the homepage's initial JavaScript.
 */
export function LazyContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  return <div ref={ref}>{near ? <ContactForm defaultSubject={defaultSubject} /> : <FormSkeleton />}</div>;
}
