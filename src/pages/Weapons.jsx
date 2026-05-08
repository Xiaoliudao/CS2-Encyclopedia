import { Link, useSearchParams } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { weaponCategories, weaponPageSummary } from "../data/weapons";

function sideBadgeClass(side) {
  if (side === "t") {
    return "border-orange-500/40 bg-orange-500/15 text-orange-300";
  }

  if (side === "ct") {
    return "border-sky-500/40 bg-sky-500/15 text-sky-300";
  }

  return "border-fuchsia-500/30 bg-gradient-to-r from-orange-500/15 to-sky-500/15 text-slate-200";
}

export function Weapons() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategoryId = searchParams.get("category");
  const activeCategory =
    weaponCategories.find((category) => category.id === requestedCategoryId) ?? weaponCategories[0];

  function handleCategoryChange(categoryId) {
    setSearchParams({ category: categoryId });
  }

  return (
    <>
      <PageHero eyebrow="武器页面" title={weaponPageSummary.title} description={weaponPageSummary.description} />

      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
        <div className="overflow-x-auto">
          <div className="flex min-w-max gap-2 border-b border-slate-800 pb-4">
            {weaponCategories.map((category) => {
              const active = category.id === activeCategory.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryChange(category.id)}
                  className={[
                    "rounded-full border px-4 py-2 text-sm font-medium transition",
                    active
                      ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                      : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white",
                  ].join(" ")}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white">{activeCategory.title}总览</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{activeCategory.description}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {activeCategory.weapons.map((weapon) => (
            <Link
              key={weapon.slug}
              to={`/weapons/${weapon.slug}`}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60 transition hover:-translate-y-1 hover:border-cyan-400/30"
            >
              <div className="flex h-[220px] items-center justify-center bg-slate-900/90 p-6">
                <img
                  src={weapon.image}
                  alt={weapon.title}
                  className="max-h-full w-full object-contain transition duration-300 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-slate-800 px-4 py-4">
                <div className="flex items-center gap-2">
                  <h3 className="line-clamp-1 text-xl font-semibold text-white">{weapon.title}</h3>
                  <span
                    className={[
                      "inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium lowercase",
                      sideBadgeClass(weapon.side),
                    ].join(" ")}
                  >
                    {weapon.side}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-300">{weapon.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
