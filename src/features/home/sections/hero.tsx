import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/reveal";
import { hero } from "@/content/home";

export function Hero() {
  return (
    <Section className="bg-surface overflow-hidden py-10 md:py-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Reveal>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-heading text-secondary mt-4 text-4xl leading-[1.1] font-black tracking-normal uppercase sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-muted mt-5 max-w-md text-base">{hero.description}</p>
          </Reveal>

          <Reveal delay={0.3}>
            <Link
              href={hero.cta.href}
              className="text-secondary mt-7 inline-flex items-center gap-3 rounded-full bg-white py-2 pr-6 pl-2 text-sm font-semibold shadow-sm transition-shadow hover:shadow-md"
            >
              <span
                aria-hidden="true"
                className="bg-primary flex size-9 items-center justify-center rounded-full text-white"
              >
                ↗
              </span>
              {hero.cta.label}
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative flex justify-center">
          <span
            aria-hidden="true"
            className="bg-primary absolute top-6 right-4 size-40 rotate-45 rounded-3xl sm:right-12 lg:right-8 lg:size-48"
          />
          <span
            aria-hidden="true"
            className="bg-accent absolute bottom-6 left-6 size-20 rotate-45 rounded-2xl sm:left-16 lg:left-0"
          />
          <Image
            src="/images/hero-phone.png"
            alt="Coinswap app showing the list of crypto assets you can sell for naira"
            width={415}
            height={809}
            priority
            sizes="(min-width: 1024px) 270px, 220px"
            className="relative h-[380px] w-auto drop-shadow-2xl sm:h-[430px] lg:h-[500px]"
          />
        </Reveal>
      </div>
    </Section>
  );
}
