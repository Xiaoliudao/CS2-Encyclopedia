import { PageHero } from "../components/PageHero";
import { utilityItems, utilityPageSummary } from "../data/utility";

export function Utility() {
  return (
    <>
      <PageHero eyebrow="道具页面" title={utilityPageSummary.title} description={utilityPageSummary.description} />
      <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-glow">
        <div className="grid grid-cols-1 border-b border-slate-800 bg-slate-950/60 px-6 py-4 text-sm font-medium text-slate-300 lg:grid-cols-[0.9fr_0.55fr_1.2fr_1.1fr_1fr] lg:gap-4">
          <div>道具</div>
          <div>价格</div>
          <div>基本职能</div>
          <div>投掷时滞空 / 生效逻辑</div>
          <div>持续时间</div>
        </div>
        {utilityItems.map((item) => (
          <article
            key={item.id}
            className="grid grid-cols-1 gap-4 border-b border-slate-800/80 px-6 py-5 last:border-b-0 lg:grid-cols-[0.9fr_0.55fr_1.2fr_1.1fr_1fr] lg:items-start lg:gap-4"
          >
            <div>
              <div className="text-lg font-semibold text-white">{item.title}</div>
              <div className="mt-1 text-sm text-cyan-300">{item.short}</div>
            </div>
            <div className="text-sm font-medium text-white">{item.price}</div>
            <div>
              <ul className="space-y-2 text-sm leading-6 text-slate-300">
                {item.rolePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-sm leading-7 text-slate-300">{item.airTime}</div>
            <div className="text-sm leading-7 text-slate-300">{item.duration}</div>
          </article>
        ))}
      </section>
    </>
  );
}
