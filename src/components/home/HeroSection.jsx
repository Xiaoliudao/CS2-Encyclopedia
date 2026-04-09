export function HeroSection({ stats }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/70 px-6 py-12 shadow-glow lg:px-10 lg:py-16">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-slate-950/30" />
      <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
            百科 + 工具 + 实战辅助
          </span>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white lg:text-6xl">
              GO学长的第一个中文CS2知识库
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 lg:text-lg">
              围绕地图、武器、道具、经济、机制、战术与赛事七大模块，快速查阅重点内容。
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map((stat) => (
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
