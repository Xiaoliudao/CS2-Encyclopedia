import { Link } from "react-router-dom";
import { quickLinks } from "../data/homepage";

export function QuickLinkCards() {
  return (
    <section className="grid gap-5 lg:grid-cols-3">
      {quickLinks.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow transition hover:border-cyan-400/30 hover:bg-slate-900"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <span className="text-cyan-300 transition group-hover:translate-x-1">→</span>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
        </Link>
      ))}
    </section>
  );
}
