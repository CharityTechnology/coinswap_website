import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/reveal";
import { contact } from "@/content/home";

type Channel = (typeof contact.channels)[number];

function ChannelRow({ channel }: { channel: Channel }) {
  const body = (
    <>
      <span className="bg-surface text-primary flex size-11 shrink-0 items-center justify-center rounded-xl">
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
          <path d={channel.icon} />
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className="text-muted block text-xs font-medium">{channel.label}</span>
        <span className="text-secondary block truncate text-base font-semibold">
          {channel.value}
        </span>
      </span>
      {channel.href && (
        <span aria-hidden="true" className="text-primary shrink-0 text-lg">
          ↗
        </span>
      )}
    </>
  );

  const base =
    "border-primary/10 flex items-center gap-4 rounded-2xl border bg-white p-4 shadow-sm";

  if (!channel.href) {
    return <div className={base}>{body}</div>;
  }

  const external = channel.href.startsWith("http");

  return (
    <a
      href={channel.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} focus-visible:outline-primary transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2`}
    >
      {body}
    </a>
  );
}

export function Contact() {
  return (
    <Section id="contact" className="bg-surface">
      <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12">
        <div>
          <Reveal>
            <Eyebrow>{contact.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-heading text-secondary mt-4 max-w-md text-2xl leading-tight font-extrabold uppercase sm:text-3xl lg:text-4xl">
              {contact.title}
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-muted mt-4 max-w-md text-base">{contact.description}</p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <ul className="flex flex-col gap-3">
            {contact.channels.map((channel) => (
              <li key={channel.label}>
                <ChannelRow channel={channel} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
