import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Thank You | Digital Sashi",
  description:
    "Your free 1:1 digital marketing consultation request has been received.",
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-brand-soft px-5 py-8 text-brand-ink sm:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col items-center justify-center text-center">
        <Image
          src="/logo-cropped.png"
          alt="Digital Sashi"
          width={260}
          height={90}
          priority
          className="mb-12 h-auto w-52 mix-blend-multiply"
        />
        <div className="rounded-lg border border-brand-line bg-white p-8 shadow-soft sm:p-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Request received
          </p>
          <h1 className="text-3xl font-semibold leading-tight text-brand-ink sm:text-5xl">
            Thank you for booking your free 1:1 consultation.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-brand-charcoal sm:text-lg">
            I will review your business, goals, and challenges so your call can
            focus on a customized marketing strategy and a clear action plan.
          </p>
          <div className="mt-8 rounded-md bg-brand-soft p-5 text-left text-sm leading-7 text-brand-charcoal">
            <p className="font-semibold text-brand-ink">Next steps</p>
            <p>Check your active email and WhatsApp for the consultation details.</p>
            <p>Keep your business goals and current marketing challenges ready.</p>
          </div>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-brand-ink px-6 text-sm font-semibold text-white transition hover:bg-brand-charcoal focus:outline-none focus:ring-4 focus:ring-brand-gold/25"
          >
            Back to Landing Page
          </Link>
        </div>
      </section>
    </main>
  );
}
