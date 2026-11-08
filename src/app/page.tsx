import { CoinExplorer } from "@/features/home/sections/coin-explorer";
import { Contact } from "@/features/home/sections/contact";
import { Gains } from "@/features/home/sections/gains";
import { Hero } from "@/features/home/sections/hero";
import { HowItWorks } from "@/features/home/sections/how-it-works";
import { Security } from "@/features/home/sections/security";
import { WhyCoinswap } from "@/features/home/sections/why-coinswap";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoinExplorer />
      <WhyCoinswap />
      <Security />
      <Gains />
      <HowItWorks />
      <Contact />
    </>
  );
}
