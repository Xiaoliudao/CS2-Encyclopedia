import { PageHero } from "../components/PageHero";

export function PlaceholderPage({ title, description }) {
  return (
    <>
      <PageHero eyebrow="栏目页面" title={title} description={description} />
      <section className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
          <h2 className="text-2xl font-semibold text-white">内容建设中</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            这个页面已经接入路由和统一布局，后续可以继续拆分成专题卡片、筛选区块或更详细的攻略内容。
          </p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
          <h2 className="text-2xl font-semibold text-white">下一步建议</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            可以先补齐每个栏目的一组精选条目，再逐步扩展成完整的地图、武器和战术知识库。
          </p>
        </article>
      </section>
    </>
  );
}
