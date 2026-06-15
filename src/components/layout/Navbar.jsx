import { NavLink, useLocation } from "react-router-dom";
import { navigationItems } from "../../data/navigation";

function splitTarget(target) {
  const [pathname, search = ""] = target.split("?");
  return {
    pathname,
    search: search ? `?${search}` : "",
  };
}

function isActiveLink(location, target) {
  const parsed = splitTarget(target);

  if (parsed.search) {
    return location.pathname === parsed.pathname && location.search === parsed.search;
  }

  if (parsed.pathname !== "/weapons") {
    return location.pathname === parsed.pathname;
  }

  return location.pathname === "/weapons" && location.search !== "?category=grenades";
}

function buildLinkClassName(active) {
  return [
    "rounded-full border px-4 py-2 text-sm transition",
    active
      ? "border-cyan-400/70 bg-cyan-400/10 text-cyan-200"
      : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white",
  ].join(" ");
}

export function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6 xl:px-8">
        <NavLink to="/" className="text-lg font-semibold tracking-[0.24em] text-slate-100">
          CS2 百科大全
        </NavLink>
        <nav className="flex flex-wrap gap-2">
          {navigationItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={buildLinkClassName(isActiveLink(location, item.path))}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
