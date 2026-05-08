import { Link, useParams } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { getWeaponBySlug, getWeaponCategoryTitle } from "../data/weapons";

function statRows(weapon) {
  return [
    { label: "分类", value: weapon.detailType === "utility" ? "投掷物" : getWeaponCategoryTitle(weapon.categoryId) },
    { label: "使用方", value: weapon.sideLabel },
    { label: "价格", value: weapon.price },
    { label: "击杀奖励", value: weapon.killReward },
    { label: "基础伤害", value: weapon.baseDamage },
    { label: "穿墙", value: weapon.penetration },
    { label: "射击模式", value: weapon.fireMode },
    { label: "弹夹", value: weapon.magazine },
    { label: "备弹", value: weapon.reserve },
    { label: "射速", value: weapon.rateOfFire },
    { label: "精准射击距离", value: weapon.accurateRange },
    { label: "持枪时移动速度", value: weapon.moveSpeed },
    { label: "近距离有头甲击杀", value: weapon.helmetNote },
  ];
}

function UtilitySection({ weapon }) {
  if (!weapon.utilityInfo) {
    return null;
  }

  return (
    <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
      <h2 className="text-3xl font-semibold text-white">投掷物说明</h2>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
          <h3 className="text-lg font-semibold text-white">基本职能</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
            {weapon.utilityInfo.rolePoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
          <h3 className="text-lg font-semibold text-white">投掷时滞空 / 生效逻辑</h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">{weapon.utilityInfo.airTime}</p>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
          <h3 className="text-lg font-semibold text-white">持续时间</h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">{weapon.utilityInfo.duration}</p>
        </article>
      </div>
    </section>
  );
}

export function WeaponDetail() {
  const { slug } = useParams();
  const weapon = getWeaponBySlug(slug);

  if (!weapon) {
    return (
      <>
        <PageHero eyebrow="武器详情" title="未找到这个条目" description="这个武器详情页不存在，可能是链接有误。" />
        <Link
          to="/weapons"
          className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
        >
          返回武器页面
        </Link>
      </>
    );
  }

  return (
    <>
      <PageHero eyebrow="武器详情" title={weapon.title} description={weapon.role} />

      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-wrap gap-6 text-sm text-slate-300">
            <div>
              <div className="text-slate-500">分类：</div>
              <div className="mt-2 text-xl font-semibold text-white">
                {weapon.detailType === "utility" ? "投掷物" : getWeaponCategoryTitle(weapon.categoryId)}
              </div>
            </div>
            <div>
              <div className="text-slate-500">使用方：</div>
              <div className="mt-2 text-xl font-semibold text-white">{weapon.sideLabel}</div>
            </div>
            <div>
              <div className="text-slate-500">价格：</div>
              <div className="mt-2 text-xl font-semibold text-white">{weapon.price}</div>
            </div>
          </div>
          <p className="text-sm leading-7 text-slate-300">
            {weapon.role}
            {weapon.damageNote ? ` ${weapon.damageNote}` : ""}
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60">
          <div className="flex min-h-[420px] items-center justify-center p-8">
            <img src={weapon.image} alt={weapon.title} className="max-h-[360px] w-full object-contain" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
        <h2 className="text-3xl font-semibold text-white">统计数据</h2>
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800">
          <div className="flex items-center justify-center border-b border-slate-800 bg-slate-950/70 p-5">
            <img src={weapon.image} alt={`${weapon.title}图标`} className="h-12 object-contain" loading="lazy" />
          </div>
          <div className="divide-y divide-slate-800">
            {statRows(weapon).map((row) => (
              <div key={row.label} className="grid grid-cols-[0.9fr_1.1fr]">
                <div className="border-r border-slate-800 bg-slate-950/40 px-5 py-4 text-sm text-slate-300">{row.label}</div>
                <div className="px-5 py-4 text-sm text-white">{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <UtilitySection weapon={weapon} />

      {weapon.bodyDamageTable ? (
        <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
          <h2 className="text-3xl font-semibold text-white">命中部位伤害</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800">
            <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-950/70">
              <div className="px-5 py-4 text-sm font-medium text-slate-300">命中部位</div>
              <div className="border-l border-slate-800 px-5 py-4 text-sm font-medium text-slate-300">无护甲</div>
              <div className="border-l border-slate-800 px-5 py-4 text-sm font-medium text-slate-300">有护甲</div>
            </div>
            <div className="divide-y divide-slate-800">
              {weapon.bodyDamageTable.map((row) => (
                <div key={row.area} className="grid grid-cols-3">
                  <div className="px-5 py-4 text-sm text-white">{row.area}</div>
                  <div className="border-l border-slate-800 px-5 py-4 text-sm text-slate-300">{row.noArmor}</div>
                  <div className="border-l border-slate-800 px-5 py-4 text-sm text-slate-300">{row.armor}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Link
        to="/weapons"
        className="mt-6 inline-flex w-fit rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
      >
        返回武器页面
      </Link>
    </>
  );
}
