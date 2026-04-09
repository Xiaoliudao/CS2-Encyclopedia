import { EconomySimulator } from "../components/EconomySimulator";
import { PageHero } from "../components/PageHero";
import { economyPageContent, lossBonusRules, lossBonusTiers } from "../data/economy";

export function Economy() {
  return (
    <>
      <PageHero eyebrow="经济页面" title={economyPageContent.title} description={economyPageContent.description} />

      <section className="grid gap-5 lg:grid-cols-5">
        {lossBonusTiers.map((tier) => (
          <article key={tier.meter} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">{tier.summary}</div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <h2 className="text-3xl font-semibold text-white">{tier.label}</h2>
              <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                {tier.meter} 档
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">{tier.description}</p>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow lg:p-8">
        <div className="text-sm uppercase tracking-[0.24em] text-slate-500">连败奖励规则</div>
        <h2 className="mt-3 text-3xl font-semibold text-white">详细加减逻辑</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {lossBonusRules.map((rule) => (
            <article key={rule} className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="text-sm leading-7 text-slate-300">{rule}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow lg:p-8">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">实战提示</div>
            <h2 className="mt-3 text-2xl font-semibold text-white">判断连败奖励时，最容易忽略的点</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p>1. 赢下一分并不会把连败奖励直接清零，而是只下降一档。</p>
              <p>2. T 方下包输回合时，团队经济看起来会比预期更健康，核心原因就是多了那笔 $800 补偿。</p>
              <p>3. 模拟买枪时，最好把本回合真实花费填进去，再把下包者、拆包者或特殊击杀奖励手动补进额外个人奖励里。</p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">快速公式</div>
            <h2 className="mt-3 text-2xl font-semibold text-white">下次输回合能拿多少钱</h2>
            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-5 text-white">
              <div className="text-sm text-cyan-200">基础公式</div>
              <div className="mt-3 text-2xl font-semibold">$1400 + 当前档位 × $500</div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              例如现在是 3 档，那么下一次输回合就是 $1400 + 3 × $500 = $2900；如果是 T 方下包后输，再额外补 $800。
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
