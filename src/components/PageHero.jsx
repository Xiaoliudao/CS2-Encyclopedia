export function PageHero({ eyebrow, title, description }) {
  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-900/70 px-6 py-12 shadow-glow lg:px-10">
      <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
        {eyebrow}
      </span>
      <h1 className="mt-6 text-4xl font-semibold text-white lg:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300 lg:text-lg">{description}</p>
    </section>
  );
}
