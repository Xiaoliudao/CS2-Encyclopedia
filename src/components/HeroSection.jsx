import { heroStats } from "../data/homepage";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/70 px-6 py-12 shadow-glow lg:px-10 lg:py-16">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-slate-950/30" />
      <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.8fr] lg:items-end">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
            面向新手与进阶玩家的 CS2 中文主页
          </span>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white lg:text-6xl">
              用更清晰的结构，
              <br />
              快速搭建你的 CS2 知识地图。
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 lg:text-lg">
              从地图、武器到经济和战术，把常用知识整理成一套容易查、容易学、容易继续扩展的中文入口。
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {heroStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <div className="text-3xl font-semibold text-cyan-300">{stat.value}</div>
              <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
