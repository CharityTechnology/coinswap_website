import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./container";
import { DownloadMenu } from "./download-menu";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  const words = siteConfig.tagline.split(" ");
  const lastWord = words.pop();

  return (
    <header className="border-primary/10 relative z-40 border-b bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="bg-primary flex size-9 items-center justify-center rounded-lg">
            <Image src="/brand/logo-mark.png" alt="" width={24} height={25} priority />
          </span>
          <span className="text-secondary text-lg font-bold">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="text-secondary flex items-center gap-4 text-sm font-medium">
            {siteConfig.nav.map((item, index) => (
              <li key={item.href} className="flex items-center gap-4">
                {index > 0 && (
                  <span aria-hidden="true" className="text-secondary/30">
                    /
                  </span>
                )}
                <Link href={item.href} className="hover:text-primary transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          <p className="text-secondary hidden text-sm font-semibold xl:block">
            {words.join(" ")} <span className="text-primary">{lastWord}</span>
          </p>
          <DownloadMenu />
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}
