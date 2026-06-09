const steps = [
  "Fill up the form",
  "Receive an email with the appointment link",
  "Fill the appointment form",
  "Join the 1:1 consultation call",
  "Get your customized digital marketing plan for FREE",
];

export default function Process() {
  return (
    <section className="bg-brand-soft px-5 py-16 text-brand-ink sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Simple Process
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
            How The Free Consultation Works
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-lg border border-brand-line bg-white p-5 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-ink text-sm font-semibold text-white">
                {index + 1}
              </span>
              <p className="mt-5 text-base font-semibold leading-7 text-brand-ink">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
