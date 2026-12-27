"use client";

import Link from "next/link";
import { useState, cloneElement, type ReactElement } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle, ArrowRight, TriangleAlert } from "lucide-react";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { currentVisit } from "@/lib/stats/visit";
import { cn } from "@/lib/utils";
import { contactFormSchema, businessTypes, type ContactFormValues } from "@/lib/validations/contact";

type SubmitState = "idle" | "submitting" | "success" | "error";

// 16px text on phones: iOS zooms the page into any field with smaller text.
const inputClasses =
  "w-full rounded-lg border border-brand-muted-400/35 bg-white px-4 py-2.5 text-base text-brand-ink-900 sm:text-sm placeholder:text-brand-muted-400 transition-colors duration-150 hover:border-brand-muted-400/60 focus:border-brand-violet-600 focus:ring-1 focus:ring-brand-violet-600 focus:outline-none aria-invalid:border-red-600 aria-invalid:focus:ring-red-600";

// Native <select> arrows can't be styled directly — paint a custom chevron as a background
// image instead of the OS default, so it matches the rest of the form's brand colors.
const chevronIcon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E";

const selectClasses = cn(
  inputClasses,
  "appearance-none bg-no-repeat bg-[right_0.75rem_center] bg-[length:16px_16px] pr-10 cursor-pointer",
);

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      businessName: "",
      phone: "",
      email: "",
      message: "",
      company_website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("submitting");
    const { source, landingPage } = currentVisit(window.location.pathname);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source, landingPage }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
    }
  };

  if (submitState === "success") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-brand-violet-600/30 bg-brand-violet-100/40 p-10 text-center">
        <CheckCircle2 className="size-10 text-brand-violet-600" />
        <h3 className="font-heading text-lg font-bold text-brand-ink-900">Thanks — we&apos;ve got it!</h3>
        <p className="text-sm text-brand-muted-600">
          We&apos;ll get back to you within 24 hours. If it&apos;s urgent,{" "}
          <WhatsAppLink className="font-semibold text-brand-violet-600 underline underline-offset-2">
            message us on WhatsApp
          </WhatsAppLink>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitState("idle")}
          className="text-sm font-semibold text-brand-violet-600 underline underline-offset-2"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {/* Honeypot field — hidden from real users, left empty. Bots often fill every field. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input
          id="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company_website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" error={errors.name?.message}>
          <input id="name" type="text" autoComplete="name" className={inputClasses} placeholder="Priya Sharma" {...register("name")} />
        </Field>

        <Field label="Business name" htmlFor="businessName" error={errors.businessName?.message}>
          <input
            id="businessName"
            type="text"
            autoComplete="organization"
            className={inputClasses}
            placeholder="Sharma Traders"
            {...register("businessName")}
          />
        </Field>

        <Field label="Phone number" htmlFor="phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={inputClasses}
            placeholder="+91 98765 43210"
            {...register("phone")}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClasses}
            placeholder="priya@example.com"
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Business type" htmlFor="businessType" error={errors.businessType?.message}>
        <select
          id="businessType"
          className={selectClasses}
          style={{ backgroundImage: `url("${chevronIcon}")` }}
          defaultValue=""
          {...register("businessType")}
        >
          <option value="" disabled>
            Select your business type
          </option>
          {businessTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Tell us about your business" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={4}
          className={inputClasses}
          placeholder="What kind of website are you looking for?"
          {...register("message")}
        />
      </Field>

      {submitState === "error" ? (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          Something went wrong sending your message. Please try again in a moment.
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitState === "submitting"}
        className="group inline-flex items-center justify-center gap-2 rounded-full sm:self-start bg-brand-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-violet-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-violet-700 hover:shadow-lg hover:shadow-brand-violet-600/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-violet-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-60 disabled:shadow-none"
      >
        {submitState === "submitting" ? "Sending..." : "Send enquiry"}
        {submitState === "submitting" ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
      </button>

      <p className="text-sm text-brand-muted-600">
        We only use these details to reply to you and prepare your quote. See our{" "}
        <Link href="/privacy" className="font-semibold text-brand-violet-600 underline underline-offset-2">
          Privacy
        </Link>{" "}
        page.
      </p>
    </form>
  );
}

type AriaFieldAttributes = {
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactElement<AriaFieldAttributes>;
}) {
  const errorId = `${htmlFor}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-brand-ink-900">
        {label}
      </label>
      {cloneElement(children, {
        "aria-invalid": !!error,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} role="alert" className="flex items-center gap-1.5 text-sm text-red-700">
          <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
