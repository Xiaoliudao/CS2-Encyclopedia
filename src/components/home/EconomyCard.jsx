import { Link } from "react-router-dom";

export function EconomyCard({ title, description, tags, cta }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-slate-900/90 to-slate-950 px-6 py-8 shadow-glow lg:px-8">
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-cyan-400/10 to-transparent lg:block" />
      <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <div className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
            核心模块
          </div>
          <h2 className="mt-4 text-3xl font-semibold text-white">{title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300 lg:text-base">{description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-xs text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6">
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">经济预测卡片</div>
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3">
              <span className="text-slate-300">下回合建议</span>
              <span className="font-medium text-cyan-300">半起保枪线</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3">
              <span className="text-slate-300">团队状态</span>
              <span className="font-medium text-white">可转长枪局</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3">
              <span className="text-slate-300">关键提醒</span>
              <span className="font-medium text-white">优先保投掷物</span>
            </div>
          </div>
          <Link
            to={cta.path}
            className="mt-6 inline-flex rounded-full border border-cyan-400/60 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
          >
            {cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
