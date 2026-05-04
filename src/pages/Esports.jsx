import { PageHero } from "../components/PageHero";
import { ToggleItem } from "../components/ToggleItem";
import { esportsPageContent, esportsWatchTips } from "../data/esports";

export function Esports() {
  return (
    <>
      <PageHero eyebrow="赛事页面" title={esportsPageContent.title} description={esportsPageContent.description} />
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow lg:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-white">观赛建议</h2>
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
            先看这些
          </span>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-300">先盯住回合结构和资源配置，再去看选手个人操作，会更容易读懂职业比赛。</p>
        <div className="mt-5 space-y-3">
          {esportsWatchTips.map((tip) => (
            <ToggleItem key={tip.title} title={tip.title} description={tip.title}>
              <ul className="space-y-2 text-sm leading-6 text-slate-300">
                {tip.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </ToggleItem>
          ))}
        </div>
      </section>
    </>
  );
}
