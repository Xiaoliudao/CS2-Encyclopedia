import { Link } from "react-router-dom";

export function FeaturedSection({ articles, moreLink }) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">精选内容</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">值得先看的专题内容</h2>
        </div>
        <Link
          to={moreLink.path}
          className="inline-flex rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
        >
          {moreLink.label}
        </Link>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {articles.map((article) => (
          <article key={article.title} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
              {article.category}
            </span>
            <h3 className="mt-4 text-2xl font-semibold text-white">{article.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{article.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
