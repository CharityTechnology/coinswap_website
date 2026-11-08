"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/reveal";
import { howItWorks } from "@/content/home";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const steps = howItWorks.steps;
  const step = steps[active];
  const isLast = active === steps.length - 1;

  return (
    <MotionConfig reducedMotion="user">
      <Section id="how-it-works" className="bg-white">
        <Reveal>
          <div className="bg-surface grid gap-10 overflow-hidden rounded-3xl p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
            <div>
              <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
              <h2 className="font-heading text-secondary mt-4 max-w-md text-2xl leading-tight font-extrabold uppercase sm:text-3xl lg:text-4xl">
                {howItWorks.title}
              </h2>
            </div>

            <div className="mx-auto w-full max-w-sm">
              <div className="relative h-60 sm:h-64">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rotate-6 rounded-2xl bg-white/50"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -rotate-3 rounded-2xl bg-white/80"
                />

                <AnimatePresence initial={false} mode="wait">
                  <motion.article
                    key={active}
                    aria-live="polite"
                    initial={{ opacity: 0, y: 40, rotate: 10 }}
                    animate={{ opacity: 1, y: 0, rotate: 2 }}
                    exit={{ opacity: 0, y: -40, rotate: -10 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="border-primary/10 absolute inset-0 flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-lg"
                  >
                    <p className="font-heading text-primary text-5xl font-black">
                      {String(active + 1).padStart(2, "0")}
                    </p>
                    <div>
                      <h3 className="text-secondary text-xl font-bold">{step.title}</h3>
                      <p className="text-muted mt-2 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4">
                <ol className="flex gap-2">
                  {steps.map((item, index) => (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-label={`Go to step ${index + 1}: ${item.title}`}
                        aria-current={active === index ? "step" : undefined}
                        className={cn(
                          "flex size-10 items-center justify-center rounded-full text-sm font-bold transition-colors",
                          active === index
                            ? "bg-primary text-white"
                            : "text-secondary hover:text-primary bg-white",
                        )}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}
                </ol>

                <button
                  type="button"
                  onClick={() => setActive(isLast ? 0 : active + 1)}
                  className="text-secondary rounded-full bg-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-shadow hover:shadow-md"
                >
                  {isLast ? "Start again" : "Next step"}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </MotionConfig>
  );
}
