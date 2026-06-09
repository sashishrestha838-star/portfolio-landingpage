import Image from "next/image";

export const metadata = {
  title: "Thanks | Digital Sashi",
  description: "Watch the next-step video before your free consultation.",
};

export default function ThanksPage() {
  return (
    <main className="min-h-screen bg-brand-soft px-5 py-8 text-brand-ink sm:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col items-center justify-center text-center">
        <Image
          src="/logo-cropped.png"
          alt="Digital Sashi"
          width={260}
          height={90}
          priority
          className="mb-10 h-auto w-52 mix-blend-multiply sm:w-64"
        />

        <div className="w-full rounded-lg border border-brand-line bg-white p-6 shadow-soft sm:p-10">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Next Step
          </p>
          <h1 className="text-3xl font-semibold leading-tight text-brand-ink sm:text-5xl">
            Wait... watch the video before you go
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-brand-charcoal sm:text-lg">
            Before your consultation, please watch this short video so you know
            what to do next.
          </p>

          <div className="mt-8 aspect-video w-full overflow-hidden rounded-lg border border-brand-line bg-brand-ink">
            <iframe
              src="https://player.vimeo.com/video/1199679548?badge=0&autopause=0&player_id=0&app_id=58479"
              title="Next steps before your consultation"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full"
              allowFullScreen
            />
          </div>

          <button
            type="button"
            disabled
            className="mt-8 inline-flex min-h-14 items-center justify-center rounded-md bg-brand-ink px-7 text-base font-semibold text-white opacity-60"
          >
            Chat with me on WhatsApp
          </button>
          <p className="mt-3 text-sm leading-6 text-brand-charcoal">
            WhatsApp chat link will be added once you send it.
          </p>
        </div>
      </section>
    </main>
  );
}
