const benefits = [
  "Identify what is stopping your business growth",
  "Discover the best marketing opportunities for your business",
  "Get a customized marketing strategy",
  "Learn how to attract more customers consistently",
  "Get a clear action plan you can follow",
];

const process = [
  {
    step: "Step 1",
    title: "Book your free consultation.",
  },
  {
    step: "Step 2",
    title: "Tell me about your business, goals, and challenges.",
  },
  {
    step: "Step 3",
    title: "Receive a customized marketing strategy and action plan.",
  },
];

export default function Benefits() {
  return (
    <section className="bg-brand-soft px-5 py-16 text-brand-ink sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            How You Benefit
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
            How You Benefit From This Consultation
          </h2>
        </div>
        <div className="grid gap-3">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex gap-4 rounded-lg border border-brand-line bg-white p-5 shadow-sm"
            >
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-ink text-sm font-semibold text-white">
                ✓
              </span>
              <p className="text-base font-medium leading-7 text-brand-charcoal">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-6xl border-t border-brand-line pt-12">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
          Process of This Consultation
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {process.map((item) => (
            <div key={item.step} className="rounded-lg bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-brand-gold">{item.step}</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-brand-ink">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
