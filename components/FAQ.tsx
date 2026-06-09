"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Is the consultation really free?",
    answer:
      "Yes. The 1:1 consultation is free. The goal is to understand your business and give you clear marketing direction before you decide anything else.",
  },
  {
    question: "Who is this consultation for?",
    answer:
      "It is for Nepal-based business owners who want more leads, customers, sales, and clarity from digital marketing.",
  },
  {
    question: "What will I get inside the consultation call?",
    answer:
      "You will get a clear look at what is not working, what opportunities you may be missing, and what marketing steps can help your business grow.",
  },
  {
    question: "How long will the consultation call be?",
    answer:
      "The call is planned for around 1 hour so there is enough time to understand your business and discuss a useful action plan.",
  },
  {
    question: "Do I need to have a website before booking the call?",
    answer:
      "No. You can book the call even if you only have a Facebook page, Instagram page, or offline business presence.",
  },
  {
    question: "What happens after I fill up the form?",
    answer:
      "After you submit the form, you will be redirected to the next page and we will contact you with the next steps for the appointment.",
  },
  {
    question: "Will you help me create a marketing plan for my business?",
    answer:
      "Yes. The call is focused on giving you a customized digital marketing plan based on your business, goals, and current situation.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-5 py-16 text-brand-ink sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Questions
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-lg border border-brand-line bg-brand-soft"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 px-5 text-left text-base font-semibold text-brand-ink"
                >
                  <span>{faq.question}</span>
                  <span className="text-xl text-brand-gold">
                    {isOpen ? "-" : "+"}
                  </span>
                </button>
                {isOpen ? (
                  <p className="border-t border-brand-line px-5 pb-5 pt-4 text-sm leading-7 text-brand-charcoal">
                    {faq.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
