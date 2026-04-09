import { featureCards } from "../data/homepage";

export function FeatureGrid() {
  return (
    <section className="grid gap-5 lg:grid-cols-3">
      {featureCards.map((card) => (
        <article
          key={card.title}
          className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30"
        >
          <span className="inline-flex rounded-full border border-slate-700 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-400">
            {card.tag}
          </span>
          <h2 className="mt-5 text-2xl font-semibold text-white">{card.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{card.description}</p>
        </article>
      ))}
    </section>
  );
}
