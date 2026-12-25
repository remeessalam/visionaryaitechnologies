"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { testimonials } from "@/lib/content";
import { EASE, LineReveal } from "./motion";

/** Client quotes. Choosing a name swaps the quote. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  return (
    <section aria-labelledby="testimonials-heading" className="bg-white">
      <div className="shell section grid grid-cols-1 gap-12 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-20">
        <div className="min-w-0">
          <div id="testimonials-heading">
            <LineReveal lines={["What clients say"]} className="heading text-[clamp(1.75rem,3vw,2.5rem)] text-ink" />
          </div>
          <div role="tablist" aria-label="Clients" className="no-scrollbar -mx-1 mt-8 flex gap-1 overflow-x-auto px-1 lg:flex-col">
            {testimonials.map((t, i) => {
              const active = i === index;
              return (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  id={`testimonial-tab-${i}`}
                  aria-selected={active}
                  aria-controls="testimonial-panel"
                  onClick={() => setIndex(i)}
                  className={`relative shrink-0 rounded-xl px-4 py-3 text-left transition-colors duration-300 ${
                    active ? "text-ink" : "text-slate hover:text-ink"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="testimonial-active"
                      className="absolute inset-0 rounded-xl bg-mist"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  ) : null}
                  <span className="relative block font-semibold">{t.name}</span>
                  <span className="relative block text-sm text-slate">{t.role}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="testimonial-panel" role="tabpanel" aria-labelledby={`testimonial-tab-${index}`} className="min-h-[19rem] sm:min-h-[15rem]">
          <svg viewBox="0 0 40 30" aria-hidden className="mb-7 h-8 w-auto text-cyan" fill="currentColor">
            <path d="M0 30V17.4C0 7.6 5.3 1.6 15.2 0l1.5 4.3C11.6 5.9 9 8.9 8.8 13.3H16V30H0Zm23 0V17.4C23 7.6 28.3 1.6 38.2 0l1.5 4.3c-5.1 1.6-7.7 4.6-7.9 9H39V30H23Z" />
          </svg>
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <blockquote className="heading text-[clamp(1.375rem,2.5vw,2.125rem)] !leading-[1.3] !tracking-[-0.015em] text-ink">
                {current.quote}
              </blockquote>
              <figcaption className="mt-7 text-slate">
                <span className="font-semibold text-ink">{current.name}</span>, {current.role}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
