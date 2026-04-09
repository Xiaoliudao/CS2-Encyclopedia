import { PageHero } from "../components/PageHero";
import { weaponCategories, weaponPageSummary } from "../data/weapons";

export function Weapons() {
  return (
    <>
      <PageHero eyebrow="武器页面" title={weaponPageSummary.title} description={weaponPageSummary.description} />
      <section className="grid gap-5 xl:grid-cols-2">
        {weaponCategories.map((category) => (
          <article key={category.id} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">{category.title}</div>
            <h2 className="mt-4 text-2xl font-semibold text-white">{category.title}总览</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{category.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {category.weapons.map((weapon) => (
                <span key={weapon} className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-200">
                  {weapon}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
