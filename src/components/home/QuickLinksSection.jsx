import { Link } from "react-router-dom";

export function QuickLinksSection({ links }) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">快捷入口</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">快速进入重点模块</h2>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow transition hover:-translate-y-1 hover:border-cyan-400/30"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <span className="text-cyan-300 transition group-hover:translate-x-1">→</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
