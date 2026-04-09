import { FeatureGrid } from "../components/FeatureGrid";
import { HeroSection } from "../components/HeroSection";
import { QuickLinkCards } from "../components/QuickLinkCards";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <QuickLinkCards />
    </>
  );
}
