import { useState } from 'react';
import { faqs } from '../data/workshop';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faqs" className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <div className="mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-volt-dark">
            <span className="h-px w-8 bg-volt-dark/60" />
            FAQs
            <span className="h-px w-8 bg-volt-dark/60" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Questions parents usually ask
          </h2>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={faq.question}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-ink-soft/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-base font-semibold text-ink sm:text-lg">
                      {faq.question}
                    </span>
                  </span>
                  <span
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-line font-display text-lg text-ink-soft transition-transform ${
                      isOpen ? 'rotate-45 border-volt-dark text-volt-dark' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`overflow-hidden transition-all ${isOpen ? 'max-h-96 pb-5' : 'max-h-0'}`}
                >
                  <p className="max-w-2xl pl-9 font-body text-sm leading-relaxed text-ink-soft">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
