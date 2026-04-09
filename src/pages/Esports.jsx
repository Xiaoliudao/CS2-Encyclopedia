import { PageHero } from "../components/PageHero";
import { PlaceholderCards } from "../components/PlaceholderCards";
import { pageContent } from "../data/pages";

export function Esports() {
  const content = pageContent.esports;

  return (
    <>
      <PageHero eyebrow="赛事页面" title={content.title} description={content.description} />
      <PlaceholderCards items={content.cards} />
    </>
  );
}
