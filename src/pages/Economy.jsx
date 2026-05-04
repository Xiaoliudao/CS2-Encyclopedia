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
            <div className="mt-4 flex items-end justify-between gap-3">
              <h2 className="text-3xl font-semibold text-white">${tier.reward}</h2>
              <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                +$500
              </div>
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

      <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow lg:p-8">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">使用方式</div>
            <h2 className="mt-3 text-2xl font-semibold text-white">模拟器重点看什么</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p>1. 先填我方当前资金和本回合花费，看看自己下一把还能不能完整起枪。</p>
              <p>2. 一定要填对方当前连败档位，这样才能更准地预测对方下一把是长枪、半起还是纯 E。</p>
              <p>3. 如果这回合是 T 方安包后输掉，记得把安包选成“是”，这样会自动补上额外的 $600。</p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">快速判断</div>
            <h2 className="mt-3 text-2xl font-semibold text-white">对方下一把大概能起什么</h2>
            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-5 text-white">
              <div className="text-sm text-cyan-200">核心思路</div>
              <div className="mt-3 text-2xl font-semibold">先看档位，再看花费</div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              很多时候不是只看对方这一把输了没，而是要结合他们现在处于几档、这把买了多少、下把输了或赢了之后档位怎么变。
            </p>
          </article>
        </div>
      </section>

      <div className="mt-6">
        <EconomySimulator />
      </div>
    </>
  );
}
