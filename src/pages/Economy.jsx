import { EconomySimulator } from "../components/EconomySimulator";
import { PageHero } from "../components/PageHero";
import { economyPageContent, economyRules, lossBonusTiers } from "../data/economy";

export function Economy() {
  return (
    <>
      <PageHero eyebrow="经济页面" title={economyPageContent.title} description={economyPageContent.description} />

      <section className="grid gap-5 lg:grid-cols-5">
        {lossBonusTiers.map((tier) => (
          <article key={tier.meter} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
            <div className="text-sm text-slate-400">{tier.meter} 档</div>
            <div className="mt-4">
              <h2 className="text-3xl font-semibold text-white">${tier.reward}</h2>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">当前连败奖励处于 {tier.meter} 档时，输掉回合会拿到 ${tier.reward}。</p>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow lg:p-8">
        <div className="text-sm uppercase tracking-[0.24em] text-slate-500">核心规则</div>
        <h2 className="mt-3 text-3xl font-semibold text-white">先记住这 6 条</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {economyRules.map((rule) => (
            <article key={rule} className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="text-sm leading-7 text-slate-300">{rule}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-6">
        <EconomySimulator />
      </div>
    </>
  );
}
