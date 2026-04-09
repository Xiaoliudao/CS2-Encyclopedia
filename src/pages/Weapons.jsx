import { PageHero } from "../components/PageHero";
import { ToggleItem } from "../components/ToggleItem";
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
            <div className="mt-5 space-y-3">
              {category.weapons.map((weapon) => (
                <ToggleItem key={weapon.title} title={weapon.title}>
                  <div className="space-y-3">
                    <div>{weapon.role}</div>
                    <div className="grid gap-2 text-sm text-slate-300">
                      <div>
                        <span className="text-slate-500">价格：</span>
                        <span className="text-white">{weapon.price}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">备弹：</span>
                        <span className="text-white">{weapon.reserve}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">近距离有头甲击杀：</span>
                        <span className="text-white">{weapon.helmetNote}</span>
                      </div>
                      {weapon.damageNote ? (
                        <div>
                          <span className="text-slate-500">补充说明：</span>
                          <span className="text-white">{weapon.damageNote}</span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </ToggleItem>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
