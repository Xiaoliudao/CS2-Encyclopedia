import { Link } from "react-router-dom";

function MapIllustration() {
  return (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#071827]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(103,232,249,0.22),transparent_30%),linear-gradient(135deg,rgba(8,145,178,0.18),rgba(2,6,23,0.2)_60%)]" />
      <div className="absolute inset-x-8 top-7 h-[1px] bg-cyan-100/15" />
      <div className="absolute inset-x-8 bottom-9 h-[1px] bg-cyan-100/15" />
      <div className="absolute inset-y-7 left-1/3 w-[1px] bg-cyan-100/12" />
      <div className="absolute inset-y-7 right-1/4 w-[1px] bg-cyan-100/12" />
      <div className="absolute left-9 top-9 h-16 w-24 rotate-[-8deg] rounded-xl border border-cyan-200/25 bg-cyan-300/10 shadow-[0_0_40px_rgba(34,211,238,0.16)]" />
      <div className="absolute right-11 top-10 h-14 w-28 rounded-xl border border-white/15 bg-white/8" />
      <div className="absolute bottom-10 left-24 h-14 w-36 rounded-xl border border-cyan-300/25 bg-cyan-400/10" />
      <div className="absolute bottom-14 right-20 h-10 w-24 rounded-lg border border-amber-300/30 bg-amber-300/10" />
      <div className="absolute left-[34%] top-[43%] h-3 w-3 rounded-full bg-orange-300 shadow-[0_0_24px_rgba(251,146,60,0.8)]" />
      <div className="absolute right-[30%] top-[47%] h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_24px_rgba(103,232,249,0.8)]" />
      <div className="absolute left-[35%] right-[30%] top-[46%] h-[2px] bg-gradient-to-r from-orange-300/80 to-cyan-200/80" />
      <div className="absolute bottom-5 left-8 rounded-full border border-cyan-200/20 bg-slate-950/60 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-cyan-100">
        MAP CONTROL
      </div>
    </div>
  );
}

function WeaponIllustration() {
  return (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-orange-300/20 bg-[#21170e]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_28%,rgba(251,146,60,0.24),transparent_32%),linear-gradient(135deg,rgba(251,146,60,0.16),rgba(2,6,23,0.12)_62%)]" />
      <div className="absolute left-8 right-8 top-1/2 h-5 -translate-y-1/2 rounded-full bg-gradient-to-r from-stone-300/35 via-orange-200/25 to-amber-100/10" />
      <div className="absolute left-12 top-[3.7rem] h-16 w-40 rounded-[1.5rem] border border-orange-200/20 bg-black/20" />
      <div className="absolute left-24 top-[5.3rem] h-12 w-6 rounded-b-2xl bg-orange-200/22" />
      <div className="absolute left-[11.8rem] top-[4.15rem] h-4 w-16 rounded-r-full bg-stone-200/28" />
      <div className="absolute right-12 top-11 h-20 w-20 rounded-full border border-amber-200/20 bg-orange-300/5" />
      <div className="absolute right-[5.3rem] top-[5.55rem] h-3 w-3 rounded-full bg-amber-200 shadow-[0_0_30px_rgba(251,191,36,0.75)]" />
      <div className="absolute bottom-5 left-8 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-orange-100">
        <span className="h-2 w-8 rounded-full bg-orange-300" />
        RECOIL DATA
      </div>
    </div>
  );
}

function EconomyIllustration() {
  return (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-emerald-300/20 bg-[#071b16]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_24%,rgba(52,211,153,0.2),transparent_34%),linear-gradient(135deg,rgba(16,185,129,0.16),rgba(2,6,23,0.18)_62%)]" />
      <div className="absolute bottom-9 left-8 h-16 w-16 rounded-xl border border-emerald-200/20 bg-emerald-300/12" />
      <div className="absolute bottom-9 left-28 h-24 w-16 rounded-xl border border-emerald-200/25 bg-emerald-300/16" />
      <div className="absolute bottom-9 left-48 h-20 w-16 rounded-xl border border-emerald-200/20 bg-emerald-300/12" />
      <div className="absolute right-10 top-8 rounded-full border border-emerald-200/20 bg-slate-950/55 px-4 py-2 text-xs font-semibold text-emerald-100">
        $1400 - $3400
      </div>
      <div className="absolute bottom-9 right-12 grid h-24 w-28 grid-cols-4 items-end gap-2">
        <span className="h-8 rounded-t bg-emerald-200/20" />
        <span className="h-14 rounded-t bg-emerald-200/30" />
        <span className="h-20 rounded-t bg-orange-300/45" />
        <span className="h-11 rounded-t bg-emerald-200/25" />
      </div>
      <div className="absolute bottom-5 left-8 rounded-full border border-emerald-200/20 bg-slate-950/60 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-emerald-100">
        BUY ROUND
      </div>
    </div>
  );
}

function MechanicsIllustration() {
  return (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-sky-300/20 bg-[#07111f]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_38%,rgba(96,165,250,0.18),transparent_34%),linear-gradient(135deg,rgba(14,165,233,0.13),rgba(251,146,60,0.08)_60%,rgba(2,6,23,0.16))]" />
      <div className="absolute left-8 right-8 top-1/2 h-[1px] bg-sky-100/18" />
      <div className="absolute bottom-6 top-6 left-1/2 w-[1px] bg-sky-100/16" />
      <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-200/70 bg-orange-300/25 shadow-[0_0_35px_rgba(251,146,60,0.7)]" />
      <div className="absolute left-[38%] top-[40%] h-10 w-[2px] rotate-[35deg] bg-sky-200/35" />
      <div className="absolute left-[58%] top-[36%] h-16 w-[2px] -rotate-[28deg] bg-sky-200/25" />
      <div className="absolute left-[28%] top-[68%] h-[2px] w-28 rotate-[-10deg] bg-gradient-to-r from-cyan-200/10 via-cyan-200/60 to-transparent" />
      <div className="absolute right-10 top-8 rounded-full border border-sky-200/20 bg-slate-950/55 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-sky-100">
        SUBTICK
      </div>
      <div className="absolute bottom-5 left-8 rounded-full border border-sky-200/20 bg-slate-950/60 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-sky-100">
        TIMING
      </div>
    </div>
  );
}

function ConsoleIllustration() {
  return (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-lime-300/20 bg-[#10160b]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(190,242,100,0.22),transparent_32%),linear-gradient(135deg,rgba(132,204,22,0.16),rgba(2,6,23,0.18)_64%)]" />
      <div className="absolute inset-6 rounded-2xl border border-lime-200/15 bg-slate-950/35" />
      <div className="absolute left-10 top-10 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-red-300/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-300/70" />
        <span className="h-3 w-3 rounded-full bg-lime-300/70" />
      </div>
      <div className="absolute left-10 right-10 top-16 h-px bg-lime-100/15" />
      <div className="absolute left-12 top-24 font-mono text-lg font-semibold text-lime-100">
        &gt; sv_cheats 1
      </div>
      <div className="absolute left-12 top-32 font-mono text-sm text-lime-200/75">
        &gt; mp_buy_anywhere 1
      </div>
      <div className="absolute bottom-5 left-8 rounded-full border border-lime-200/20 bg-slate-950/60 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-lime-100">
        COMMANDS
      </div>
    </div>
  );
}

const quickLinkThemes = {
  "/maps": {
    eyebrow: "空间结构",
    glow: "from-cyan-400/20 via-sky-400/10 to-transparent",
    border: "group-hover:border-cyan-400/45",
    accent: "text-cyan-200",
    illustration: <MapIllustration />,
  },
  "/weapons": {
    eyebrow: "枪械体系",
    glow: "from-orange-400/24 via-amber-300/10 to-transparent",
    border: "group-hover:border-orange-300/45",
    accent: "text-orange-200",
    illustration: <WeaponIllustration />,
  },
  "/economy": {
    eyebrow: "回合预算",
    glow: "from-emerald-400/22 via-teal-300/10 to-transparent",
    border: "group-hover:border-emerald-300/45",
    accent: "text-emerald-200",
    illustration: <EconomyIllustration />,
  },
  "/mechanics": {
    eyebrow: "核心机制",
    glow: "from-sky-400/20 via-orange-300/10 to-transparent",
    border: "group-hover:border-sky-300/45",
    accent: "text-sky-200",
    illustration: <MechanicsIllustration />,
  },
  "/console": {
    eyebrow: "命令索引",
    glow: "from-lime-400/20 via-cyan-300/10 to-transparent",
    border: "group-hover:border-lime-300/45",
    accent: "text-lime-200",
    illustration: <ConsoleIllustration />,
  },
};

export function QuickLinksSection({ links }) {
  return (
    <section className="space-y-5">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">快捷入口</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">快速进入重点模块</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {links.map((item) => {
          const theme = quickLinkThemes[item.path] ?? quickLinkThemes["/maps"];

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative min-h-[22rem] overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/65 p-6 shadow-glow backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-slate-900/80 ${theme.border}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-85 transition duration-300 group-hover:opacity-100`} />
              <div className="absolute inset-x-6 top-0 h-px bg-white/10" />

              <div className="relative flex h-full flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-xs uppercase tracking-[0.24em] ${theme.accent}`}>{theme.eyebrow}</p>
                    <h3 className="mt-3 text-[2rem] font-semibold leading-none text-white">{item.title}</h3>
                  </div>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-slate-950/45 text-sm ${theme.accent} backdrop-blur-md transition group-hover:translate-x-1`}>
                    →
                  </span>
                </div>

                {theme.illustration}

                <p className="max-w-[34rem] text-sm leading-7 text-slate-200/90">{item.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
