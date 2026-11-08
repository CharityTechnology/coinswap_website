"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/reveal";
import { coins, coinTabs, explorer } from "@/content/coins";
import { CoinChip } from "@/features/coins/components/coin-chip";
import { cn } from "@/lib/utils";

type TabId = (typeof coinTabs)[number]["id"];

export function CoinExplorer() {
  const [active, setActive] = useState<TabId>("all");
  const visible = active === "all" ? coins : coins.filter((coin) => coin.category === active);

  return (
    <MotionConfig reducedMotion="user">
      <Section id="features" className="bg-white">
        <div className="text-center">
          <Reveal>
            <Eyebrow>{explorer.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-heading text-secondary mx-auto mt-4 max-w-2xl text-2xl leading-tight font-extrabold uppercase sm:text-3xl lg:text-4xl">
              {explorer.title}
            </h2>
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label="Coin categories"
          className="bg-surface mx-auto mt-8 flex w-fit max-w-full [scrollbar-width:none] gap-1 overflow-x-auto rounded-full p-1 shadow-sm [&::-webkit-scrollbar]:hidden"
        >
          {coinTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls="coin-panel"
              onClick={() => setActive(tab.id)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                active === tab.id ? "text-white" : "text-secondary hover:text-primary",
              )}
            >
              {active === tab.id && (
                <motion.span
                  layoutId="coin-tab-pill"
                  className="bg-primary absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </div>

        <div id="coin-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((coin) => (
                <motion.li
                  key={coin.symbol}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <CoinChip coin={coin} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </Section>
    </MotionConfig>
  );
}
