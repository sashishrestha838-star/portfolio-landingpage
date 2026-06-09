import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-soft px-5 py-8 text-center text-brand-ink sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex justify-center">
          <Image
            src="/logo-cropped.png"
            alt="Digital Sashi"
            width={260}
            height={90}
            priority
            className="h-auto w-52 mix-blend-multiply sm:w-64"
          />
        </header>

        <div className="mx-auto max-w-5xl py-14 sm:py-16 lg:py-20">
          <p className="mb-5 inline-flex rounded-full border border-brand-line bg-white px-4 py-2 text-sm font-medium text-brand-charcoal">
            Free 1:1 Consultation for Nepal-Based Business Owners
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] text-brand-ink sm:text-6xl lg:text-7xl">
            Struggling to Get Consistent Customers for Your Business?
          </h1>
          <p className="mx-auto mt-6 max-w-4xl text-lg font-medium leading-8 text-brand-charcoal sm:text-2xl sm:leading-9">
            Stop relying on referrals and random social media posts. We help you
            build a predictable system that generates qualified leads and
            customers consistently.
          </p>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-brand-charcoal sm:text-lg">
            Book a free 1:1 consultation and discover the marketing
            opportunities that can help your business generate more leads and
            sales.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#book-call"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-brand-ink px-8 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-charcoal focus:outline-none focus:ring-4 focus:ring-brand-gold/25"
            >
              Book your FREE call now
            </a>
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            <p className="rounded-lg border border-brand-line bg-white p-4 text-sm font-medium leading-6 text-brand-charcoal">
              Clear plan for your business
            </p>
            <p className="rounded-lg border border-brand-line bg-white p-4 text-sm font-medium leading-6 text-brand-charcoal">
              Better leads from digital marketing
            </p>
            <p className="rounded-lg border border-brand-line bg-white p-4 text-sm font-medium leading-6 text-brand-charcoal">
              Simple next steps you can follow
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
