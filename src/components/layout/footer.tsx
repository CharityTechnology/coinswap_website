import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaTelegram, FaXTwitter } from "react-icons/fa6";
import { StoreButtons } from "@/components/shared/store-buttons";
import { siteConfig } from "@/config/site";
import { Container } from "./container";

type SocialId = (typeof siteConfig.social)[number]["id"];

const socialIcons: Record<SocialId, IconType> = {
  instagram: FaInstagram,
  x: FaXTwitter,
  facebook: FaFacebookF,
  telegram: FaTelegram,
};

export async function Footer() {
  "use cache";
  cacheLife("days");

  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="bg-primary flex size-9 items-center justify-center rounded-lg">
                <Image src="/brand/logo-mark.png" alt="" width={24} height={25} />
              </span>
              <span className="text-lg font-bold">{siteConfig.name}</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {siteConfig.footer.description}
            </p>

            <StoreButtons className="mt-6" />

            <ul className="mt-6 flex gap-3">
              {siteConfig.social.map((item) => {
                const Icon = socialIcons[item.id];

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow ${siteConfig.name} on ${item.label}`}
                      className="focus-visible:outline-accent hover:text-secondary flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold">Explore</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className="text-sm font-semibold">Legal</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {siteConfig.footer.legal.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.footer.notice}</p>
        </div>
      </Container>
    </footer>
  );
}
