export function PlaceholderCards({ items }) {
  return (
    <section className="grid gap-5 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">{item.label}</div>
          <h2 className="mt-4 text-2xl font-semibold text-white">{item.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
        </article>
      ))}
    </section>
  );
}
