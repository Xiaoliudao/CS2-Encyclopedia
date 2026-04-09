import { Link } from "react-router-dom";

export function EsportsSection({ cards, moreLink }) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">赛事模块</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">用更轻松的方式看懂职业比赛</h2>
        </div>
        <Link
          to={moreLink.path}
          className="inline-flex rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
        >
          {moreLink.label}
        </Link>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((card) => (
          <article key={card.title} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">{card.label}</div>
            <h3 className="mt-4 text-2xl font-semibold text-white">{card.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
