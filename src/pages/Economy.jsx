import { PageHero } from "../components/PageHero";
import { PlaceholderCards } from "../components/PlaceholderCards";
import { pageContent } from "../data/pages";

export function Economy() {
  const content = pageContent.economy;

  return (
    <>
      <PageHero eyebrow="经济页面" title={content.title} description={content.description} />
      <PlaceholderCards items={content.cards} />
    </>
  );
}
