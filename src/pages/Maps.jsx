import { PageHero } from "../components/PageHero";
import { Link } from "react-router-dom";
import { mapsDirectory } from "../data/maps";
import { pageContent } from "../data/pages";

export function Maps() {
  const content = pageContent.maps;

  return (
    <>
      <PageHero eyebrow="地图页面" title={content.title} description={content.description} />
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {mapsDirectory.map((map) => (
          <Link
            key={map.slug}
            to={`/maps/${map.slug}`}
            className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
              <img
                src={map.image}
                alt={map.name}
                className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                loading="lazy"
              />
              {map.logo ? (
                <img
                  src={map.logo}
                  alt={`${map.name}标志`}
                  className="absolute left-4 top-4 h-14 w-14 object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
                  loading="lazy"
                />
              ) : null}
            </div>
            <div className="px-5 py-4">
              <h2 className="text-2xl font-semibold text-white">{map.name}</h2>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
