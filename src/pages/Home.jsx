import { EconomyCard } from "../components/home/EconomyCard";
import { EsportsSection } from "../components/home/EsportsSection";
import { FeaturedSection } from "../components/home/FeaturedSection";
import { HeroSection } from "../components/home/HeroSection";
import { MapsSection } from "../components/home/MapsSection";
import { QuickLinksSection } from "../components/home/QuickLinksSection";
import { esportsCards, featuredArticles } from "../data/featured";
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
        description="首页保留地图卡片模块，用简洁卡片入口承接后续更详细的地图资料与默认控图内容。"
        cards={mapCards}
        moreLink={{ path: "/maps", label: "查看全部地图" }}
      />
      <FeaturedSection articles={featuredArticles} moreLink={{ path: "/strategy", label: "查看更多专题" }} />
      <EsportsSection cards={esportsCards} moreLink={{ path: "/esports", label: "进入赛事模块" }} />
    </>
  );
}
