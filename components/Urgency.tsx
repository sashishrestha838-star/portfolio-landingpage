export default function Urgency() {
  return (
    <section className="bg-white px-5 py-14 text-brand-ink sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl rounded-lg border border-brand-line bg-brand-ink p-7 text-white shadow-soft sm:p-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
              Limited free consultation slots
            </p>
            <h2 className="text-2xl font-semibold leading-tight sm:text-4xl">
              Book the call and get a customized strategy for your business.
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-white/78">
              This free consultation is for business owners who are ready to
              understand what is stopping growth and what to do next.
            </p>
          </div>
          <a
            href="#book-call"
            className="inline-flex min-h-14 items-center justify-center rounded-md bg-white px-7 text-base font-semibold text-brand-ink transition hover:bg-brand-soft focus:outline-none focus:ring-4 focus:ring-brand-gold/30"
          >
            Book Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
