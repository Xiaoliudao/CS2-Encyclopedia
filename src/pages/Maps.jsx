import { PageHero } from "../components/PageHero";
import { Link } from "react-router-dom";
import { activeDutyMaps } from "../data/maps";
import { pageContent } from "../data/pages";

export function Maps() {
  const content = pageContent.maps;

  return (
    <>
      <PageHero eyebrow="地图页面" title={content.title} description={content.description} />
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {activeDutyMaps.map((map) => (
          <Link
            key={map.slug}
            to={`/maps/${map.slug}`}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold text-white">{map.name}</h2>
              <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">{map.side}</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-300">{map.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {map.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-xs text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 text-sm font-medium text-cyan-300">点击查看地图详情</div>
          </Link>
        ))}
      </section>
    </>
  );
}
