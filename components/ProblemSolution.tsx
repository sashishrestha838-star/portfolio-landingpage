const problems = [
  "Posting on Facebook and Instagram but not getting enough inquiries",
  "Boosting posts but not seeing real sales",
  "Not knowing what marketing strategy to use",
  "Getting random leads but not serious customers",
  "Depending only on referrals or word of mouth",
  "Feeling confused about ads, content, landing pages, and follow-up",
];

export default function ProblemSolution() {
  return (
    <section className="bg-white px-5 py-16 text-brand-ink sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Clear Marketing Direction
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
            You do not need more random marketing. You need a clear plan.
          </h2>
          <p className="mt-6 text-base leading-8 text-brand-charcoal sm:text-lg">
            If you own a business in Nepal and your marketing feels confusing,
            this free consultation is designed for you. We will look at what you
            are doing now, what is not working, and what can help you get more
            serious leads, customers, and sales.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <div
              key={problem}
              className="rounded-lg border border-brand-line bg-brand-soft p-5 text-sm font-medium leading-7 text-brand-charcoal"
            >
              {problem}
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-lg bg-brand-ink p-7 text-white shadow-soft sm:p-10">
          <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">
            In the free call, you will get clarity on what to do next.
          </h3>
          <p className="mt-4 max-w-4xl text-base leading-8 text-white/80">
            I will understand your business, identify the gaps in your current
            digital marketing, and give you a simple plan you can start
            implementing immediately.
          </p>
        </div>
      </div>
    </section>
  );
}
