import { Link, useParams } from "react-router-dom";
import { MapMinimap } from "../components/MapMinimap";
import { PageHero } from "../components/PageHero";
import { mapsDirectory } from "../data/maps";

export function MapDetail() {
  const { slug } = useParams();
  const map = mapsDirectory.find((item) => item.slug === slug);

  if (!map) {
    return (
      <>
        <PageHero eyebrow="地图详情" title="未找到这张地图" description="这个地图页面不存在，可能是链接有误。" />
        <Link
          to="/maps"
          className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
        >
          返回地图页面
        </Link>
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow="地图详情" title={map.name} description={map.overview} />
      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">{map.side}</div>
          <h2 className="mt-4 text-2xl font-semibold text-white">地图观察</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{map.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {map.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-700 bg-slate-950/60 px-3 py-1 text-xs text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">建议切入点</div>
          <div className="mt-4 space-y-4">
            {map.highlights.map((item) => (
              <div key={item} className="rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm leading-7 text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </article>
      </section>
      {map.minimapLayers ? (
        <div className="mt-6">
          <MapMinimap title={map.name} layers={map.minimapLayers} />
        </div>
      ) : null}
      <Link
        to="/maps"
        className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
      >
        返回全部地图
      </Link>
    </>
  );
}
