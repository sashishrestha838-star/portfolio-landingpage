import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-soft px-5 py-6 text-brand-ink sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between">
          <Image
            src="/logo-cropped.png"
            alt="Digital Sashi"
            width={260}
            height={90}
            priority
            className="h-auto w-44 mix-blend-multiply sm:w-56"
          />
          <a
            href="#book-call"
            className="hidden min-h-11 items-center justify-center rounded-md border border-brand-ink px-5 text-sm font-semibold text-brand-ink transition hover:bg-brand-ink hover:text-white sm:inline-flex"
          >
            Book Free Consultation
          </a>
        </header>

        <div className="py-12 sm:py-14 lg:py-16">
          <div className="max-w-5xl">
            <p className="mb-5 inline-flex rounded-full border border-brand-line bg-white px-4 py-2 text-sm font-medium text-brand-charcoal">
              Free 1:1 Consultation
            </p>
            <h1 className="max-w-5xl text-4xl font-semibold leading-[1.05] text-brand-ink sm:text-6xl lg:text-7xl">
              Get More Customers and Sales With a Customized Marketing Plan for
              Your Business
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-brand-charcoal sm:text-xl">
              Not getting enough customers from your marketing efforts?
            </p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-brand-charcoal sm:text-lg">
              Book a free 1:1 consultation and get a customized marketing
              strategy designed specifically for your business.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#book-call"
                className="inline-flex min-h-14 items-center justify-center rounded-md bg-brand-ink px-7 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-charcoal focus:outline-none focus:ring-4 focus:ring-brand-gold/25"
              >
                Book Free Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
