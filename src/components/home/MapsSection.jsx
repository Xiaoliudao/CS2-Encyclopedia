import { Link } from "react-router-dom";

export function MapsSection({ title, description, cards, moreLink }) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">地图模块</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{title}</h2>
          {description ? <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">{description}</p> : null}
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
          <Link
            key={card.slug}
            to={`/maps/${card.slug}`}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-2xl font-semibold text-white">{card.name}</h3>
              <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">{card.side}</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-300">{card.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {card.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-xs text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
