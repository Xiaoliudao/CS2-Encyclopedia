import { PageHero } from "../components/PageHero";
import { ToggleItem } from "../components/ToggleItem";
import { mechanicsCategories, mechanicsPageSummary } from "../data/mechanics";

export function Mechanics() {
  return (
    <>
      <PageHero eyebrow="机制页面" title={mechanicsPageSummary.title} description={mechanicsPageSummary.description} />
      <section className="grid gap-5 lg:grid-cols-2">
        {mechanicsCategories.map((category) => (
          <article key={category.id} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-[0.24em] text-slate-500">{category.english}</div>
                <h2 className="mt-2 text-2xl font-semibold text-white">{category.title}</h2>
              </div>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                分类模块
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">{category.description}</p>
            <div className="mt-5 space-y-3">
              {category.topics.map((topic) => (
                <ToggleItem key={topic.title} title={topic.title} description={topic.description} />
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
