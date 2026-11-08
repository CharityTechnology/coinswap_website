import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/reveal";
import { gains } from "@/content/home";

export function Gains() {
  return (
    <Section className="bg-surface">
      <div className="text-center">
        <Reveal>
          <Eyebrow>{gains.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading text-secondary mx-auto mt-4 max-w-2xl text-2xl leading-tight font-extrabold uppercase sm:text-3xl lg:text-4xl">
            {gains.title}
          </h2>
        </Reveal>
      </div>

      <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-pl-4 [scrollbar-width:none] gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-pl-6 sm:px-6 md:mx-0 md:mt-12 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {gains.stats.map((stat, index) => (
          <li
            key={stat.title}
            className="w-[75%] max-w-xs shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <Reveal delay={index * 0.1} className="h-full">
              <article className="border-primary/10 h-full rounded-2xl border bg-white p-5 shadow-sm md:p-6">
                <p className="font-heading text-secondary text-5xl font-black">{stat.value}%</p>

                <div
                  role="presentation"
                  className="bg-surface mt-3 h-1.5 w-full overflow-hidden rounded-full"
                >
                  <div
                    className="bg-primary h-full rounded-full"
                    style={{ width: `${stat.value}%` }}
                  />
                </div>

                <h3 className="text-secondary mt-5 text-lg font-bold">{stat.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{stat.description}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={0.2}>
        <div className="border-primary/10 mt-4 flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between md:mt-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-primary flex size-9 shrink-0 items-center justify-center rounded-lg text-white"
            >
              ↗
            </span>
            <p className="text-secondary text-sm font-semibold">{gains.cta.text}</p>
          </div>
          <Link
            href={gains.cta.href}
            className="bg-primary rounded-full px-5 py-2.5 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:shrink-0"
          >
            {gains.cta.label}
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
