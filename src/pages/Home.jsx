import { EconomyCard } from "../components/home/EconomyCard";
import { HeroSection } from "../components/home/HeroSection";
import { MapsSection } from "../components/home/MapsSection";
import { QuickLinksSection } from "../components/home/QuickLinksSection";
import { economyHighlight, heroStats, quickLinks } from "../data/home";
import { mapCards } from "../data/maps";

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
      <MapsSection
        title="地图卡片"
        description=""
        cards={mapCards}
        moreLink={{ path: "/maps", label: "查看全部地图" }}
      />
    </>
  );
}
