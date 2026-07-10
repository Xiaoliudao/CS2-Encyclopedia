import { useMemo, useState } from "react";
import { PageHero } from "../components/PageHero";
import { consoleCommandCategories, consolePageContent } from "../data/consoleCommands";

const allCategoryId = "all";

export function Console() {
  const [activeCategory, setActiveCategory] = useState(allCategoryId);
  const [query, setQuery] = useState("");

  const commandCount = consoleCommandCategories.reduce((total, category) => total + category.commands.length, 0);

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return consoleCommandCategories
      .filter((category) => activeCategory === allCategoryId || category.id === activeCategory)
      .map((category) => ({
        ...category,
        commands: normalizedQuery
          ? category.commands.filter((item) => {
              const searchable = `${item.command} ${item.meaning} ${item.note}`.toLowerCase();
              return searchable.includes(normalizedQuery);
            })
          : category.commands,
      }))
      .filter((category) => category.commands.length > 0);
  }, [activeCategory, query]);

  return (
    <>
      <PageHero
        eyebrow="控制台页面"
        title={consolePageContent.title}
        description={consolePageContent.description}
      />

      <section className="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-6 shadow-glow backdrop-blur-xl lg:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">命令查询</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">控制台命令输入大全</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
              目前整理 {commandCount} 条常用命令。练习服相关命令通常需要先输入
              <span className="mx-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 font-mono text-cyan-100">
                sv_cheats 1
              </span>
              才能生效。
            </p>
          </div>

          <label className="block w-full max-w-md">
            <span className="text-sm text-slate-400">搜索命令或含义</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="例如：fps、雷达、烟雾弹、demo"
              className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/70"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory(allCategoryId)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              activeCategory === allCategoryId
                ? "border-cyan-400/70 bg-cyan-400/15 text-cyan-100"
                : "border-slate-700 bg-slate-950/40 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-100"
            }`}
          >
            全部
          </button>
          {consoleCommandCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeCategory === category.id
                  ? "border-cyan-400/70 bg-cyan-400/15 text-cyan-100"
                  : "border-slate-700 bg-slate-950/40 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-100"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        {filteredCategories.map((category) => (
          <article key={category.id} className="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-6 shadow-glow backdrop-blur-xl lg:p-8">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">分类</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">{category.title}</h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-300">{category.description}</p>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {category.commands.map((item) => (
                <div
                  key={item.command}
                  className="group rounded-2xl border border-slate-800 bg-slate-950/55 p-5 transition hover:border-cyan-400/40 hover:bg-slate-950/75"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <code className="break-all rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 font-mono text-sm text-cyan-100">
                      {item.command}
                    </code>
                    <span className="w-fit rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs text-slate-300">
                      {item.note}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.meaning}</p>
                </div>
              ))}
            </div>
          </article>
        ))}

        {filteredCategories.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-8 text-center text-slate-300 shadow-glow">
            没有找到对应命令，可以换一个关键词试试。
          </div>
        ) : null}
      </section>
    </>
  );
}
