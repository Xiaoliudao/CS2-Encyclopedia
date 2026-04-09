import { NavLink } from "react-router-dom";
import { navigationItems } from "../../data/navigation";

function linkClassName({ isActive }) {
  return [
    "rounded-full border px-4 py-2 text-sm transition",
    isActive
      ? "border-cyan-400/70 bg-cyan-400/10 text-cyan-200"
      : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white",
  ].join(" ");
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <NavLink to="/" className="text-lg font-semibold tracking-[0.24em] text-slate-100">
          CS2 百科大全
        </NavLink>
        <nav className="flex flex-wrap gap-2">
          {navigationItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClassName}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
