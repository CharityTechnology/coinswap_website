import type { IconType } from "react-icons";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type Store = {
  id: keyof typeof siteConfig.app;
  small: string;
  name: string;
  Icon: IconType;
};

const stores: Store[] = [
  { id: "appStore", small: "Download on the", name: "App Store", Icon: FaApple },
  { id: "playStore", small: "Get it on", name: "Google Play", Icon: FaGooglePlay },
];

export function StoreButtons({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {stores.map(({ id, small, name, Icon }) => (
        <li key={id}>
          <a
            href={siteConfig.app[id]}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:outline-accent flex h-12 items-center gap-2.5 rounded-xl border border-white/25 bg-black px-4 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Icon aria-hidden="true" className="size-6 shrink-0" />
            <span className="text-left leading-none">
              <span className="block text-[10px]">{small}</span>
              <span className="mt-0.5 block text-base font-semibold">{name}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}