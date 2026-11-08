import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/reveal";
import { whyCoinswap } from "@/content/home";

export function WhyCoinswap() {
  return (
    <Section className="bg-surface">
      <div className="text-center">
        <Reveal>
          <Eyebrow>{whyCoinswap.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-heading text-secondary mx-auto mt-4 max-w-2xl text-2xl leading-tight font-extrabold uppercase sm:text-3xl lg:text-4xl">
            {whyCoinswap.title}
          </h2>
        </Reveal>
      </div>

      <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-pl-4 [scrollbar-width:none] gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-pl-6 sm:px-6 md:mx-0 md:mt-12 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {whyCoinswap.items.map((item, index) => (
          <li
            key={item.title}
            className="w-[75%] max-w-xs shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <Reveal delay={index * 0.1} className="h-full">
              <article className="border-primary/10 h-full rounded-2xl border bg-white p-5 shadow-sm md:p-6">
                <span className="bg-surface text-primary flex size-11 items-center justify-center rounded-xl">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={item.icon} />
                  </svg>
                </span>
                <h3 className="text-secondary mt-5 text-lg font-bold">{item.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{item.description}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
