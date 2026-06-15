import { EconomyCard } from "../components/home/EconomyCard";
import { HeroSection } from "../components/home/HeroSection";
import { QuickLinksSection } from "../components/home/QuickLinksSection";
import { economyHighlight, heroStats, quickLinks } from "../data/home";

export function Home() {
  return (
    <>
      <HeroSection stats={heroStats} />
      <EconomyCard
        title={economyHighlight.title}
        description={economyHighlight.description}
        tags={economyHighlight.tags}
        cta={economyHighlight.cta}
      />
      <QuickLinksSection links={quickLinks} />
    </>
  );
}
