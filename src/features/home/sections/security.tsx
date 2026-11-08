"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/shared/reveal";
import { security } from "@/content/home";

export function Security() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="security" className="bg-white">
      <Reveal>
        <div className="bg-primary grid gap-8 rounded-2xl p-6 text-white sm:p-8 md:grid-cols-2 md:items-start md:gap-12 md:rounded-3xl md:p-12">
          <div>
            <h2 className="font-heading text-3xl leading-tight font-extrabold lg:text-4xl">
              {security.title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              {security.description}
            </p>
          </div>

          <ul className="divide-y divide-white/15 border-y border-white/15">
            {security.items.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <li key={item.title}>
                  <h3>
                    <button
                      type="button"
                      id={`security-trigger-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`security-panel-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="focus-visible:outline-accent flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {item.title}
                      <span
                        aria-hidden="true"
                        className="text-accent flex size-6 shrink-0 items-center justify-center text-xl leading-none"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`security-panel-${index}`}
                        role="region"
                        aria-labelledby={`security-trigger-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pr-10 pb-4 text-sm leading-relaxed text-white/70">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
