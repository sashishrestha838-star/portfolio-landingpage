"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type FormValues = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  whatsapp: "",
  businessName: "",
  website: "",
  message: "",
};

export default function CTAForm() {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate() {
    const nextErrors: FormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full Name is required.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Active Email is required.";
    } else if (!emailPattern.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = "WhatsApp Number is required.";
    }

    if (!values.businessName.trim()) {
      nextErrors.businessName = "Business Name is required.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      router.push("/thank-you");
    }, 450);
  }

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  return (
    <section
      id="book-call"
      className="bg-brand-soft px-5 py-16 text-brand-ink sm:px-8 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div className="lg:sticky lg:top-8">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Booking Section
          </p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Book the Call
          </h2>
          <div className="mt-6 space-y-3 text-lg font-medium leading-8 text-brand-charcoal">
            <p>Free 1:1 Consultation</p>
            <p>Customized Strategy for Your Business</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-lg border border-brand-line bg-white p-5 shadow-soft sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Full Name"
              id="fullName"
              value={values.fullName}
              error={errors.fullName}
              placeholder="Enter your full name"
              onChange={(value) => updateField("fullName", value)}
              required
            />
            <Field
              label="Active Email"
              id="email"
              type="email"
              value={values.email}
              error={errors.email}
              placeholder="Enter your active email"
              onChange={(value) => updateField("email", value)}
              required
            />
            <Field
              label="WhatsApp Number"
              id="whatsapp"
              value={values.whatsapp}
              error={errors.whatsapp}
              placeholder="Enter your WhatsApp number"
              onChange={(value) => updateField("whatsapp", value)}
              required
            />
            <Field
              label="Business Name"
              id="businessName"
              value={values.businessName}
              error={errors.businessName}
              placeholder="Enter your business name"
              onChange={(value) => updateField("businessName", value)}
              required
            />
            <Field
              label="Website / Facebook URL"
              id="website"
              type="url"
              value={values.website}
              placeholder="https://yourwebsite.com"
              onChange={(value) => updateField("website", value)}
            />
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold text-brand-ink"
              >
                Anything You Want to Say
              </label>
              <textarea
                id="message"
                value={values.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Tell me about your business, goals, and challenges"
                rows={5}
                className="w-full resize-none rounded-md border border-brand-line bg-white px-4 py-3 text-base text-brand-ink outline-none transition placeholder:text-brand-charcoal/45 focus:border-brand-ink focus:ring-4 focus:ring-brand-gold/15"
              />
            </div>
          </div>

          <p className="mt-5 text-sm text-brand-charcoal">
            We respect your privacy. No spam.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-md bg-brand-ink px-7 text-base font-semibold text-white transition hover:bg-brand-charcoal focus:outline-none focus:ring-4 focus:ring-brand-gold/25 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Booking..." : "Book Free Consultation"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
  required = false,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-brand-ink">
        {label}
        {required ? <span className="text-brand-gold"> *</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="min-h-12 w-full rounded-md border border-brand-line bg-white px-4 text-base text-brand-ink outline-none transition placeholder:text-brand-charcoal/45 focus:border-brand-ink focus:ring-4 focus:ring-brand-gold/15"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
