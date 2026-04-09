import { PageHero } from "../components/PageHero";
import { PlaceholderCards } from "../components/PlaceholderCards";
import { pageContent } from "../data/pages";

export function Strategy() {
  const content = pageContent.strategy;

  return (
    <>
      <PageHero eyebrow="战术页面" title={content.title} description={content.description} />
      <PlaceholderCards items={content.cards} />
    </>
  );
}
