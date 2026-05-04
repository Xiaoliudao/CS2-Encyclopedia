import { PageHero } from "../components/PageHero";
import { ToggleItem } from "../components/ToggleItem";
import { strategyPageContent, strategySections } from "../data/strategy";

export function Strategy() {
  return (
    <>
      <PageHero eyebrow="战术页面" title={strategyPageContent.title} description={strategyPageContent.description} />
      <section className="grid gap-5 lg:grid-cols-2">
        {strategySections.map((section) => (
          <article key={section.id} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
              <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                阵营战术
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">{section.description}</p>
            <div className="mt-5 space-y-3">
              {section.items.map((item) => (
                <ToggleItem
                  key={item.title}
                  title={item.title}
                  description={item.title}
                >
                  <ul className="space-y-2 text-sm leading-6 text-slate-300">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </ToggleItem>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
