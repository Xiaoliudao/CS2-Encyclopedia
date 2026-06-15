import { useEffect, useMemo, useRef, useState } from "react";
import { simulatorDefaults } from "../data/economy";

function clampMoney(value) {
  return Math.max(0, Number(value) || 0);
}

function clampMeter(value) {
  return Math.min(4, Math.max(0, Number(value) || 0));
}

function getLossReward(meter) {
  return 1400 + clampMeter(meter) * 500;
}

function getNextMeter(currentMeter, wonRound) {
  return wonRound ? Math.max(clampMeter(currentMeter) - 2, 0) : Math.min(clampMeter(currentMeter) + 1, 4);
}

function getRoundReward({ side, wonRound, currentMeter, plantedByT }) {
  if (wonRound) {
    return 3250;
  }

  const lossReward = getLossReward(currentMeter);
  const plantedBonus = side === "t" && plantedByT ? 600 : 0;
  return lossReward + plantedBonus;
}

function fieldCardClassName(accent = false) {
  return [
    "rounded-[1.7rem] border p-4 transition",
    accent
      ? "border-cyan-400/25 bg-cyan-500/10 shadow-[0_18px_50px_rgba(14,165,233,0.08)] backdrop-blur-xl"
      : "border-slate-800/90 bg-slate-950/45 shadow-[0_18px_50px_rgba(2,6,23,0.32)] backdrop-blur-xl",
  ].join(" ");
}

function CustomSelectField({ label, value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const selected = options.find((option) => String(option.value) === String(value)) ?? options[0];

  useEffect(() => {
    function handlePointerDown(event) {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className={`${fieldCardClassName()} relative ${open ? "z-[10000]" : "z-0"}`}>
      <div className="text-sm text-slate-400">{label}</div>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="mt-3 flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-700/80 bg-slate-950/30 px-4 py-3 text-left text-2xl font-semibold text-white outline-none transition hover:border-slate-600 focus:border-cyan-400/60"
        >
        <span className="min-w-0 flex-1 whitespace-nowrap pr-3">{selected.label}</span>
        <span className="shrink-0 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs text-slate-300 backdrop-blur-md">
          {open ? "▴" : "▾"}
        </span>
      </button>

      <div
        className={[
          "absolute left-4 right-4 top-[calc(100%-0.3rem)] z-[10001] origin-top overflow-hidden rounded-2xl border border-slate-700/90 bg-slate-950 shadow-[0_30px_80px_rgba(2,6,23,0.82)] transition duration-200",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
        ].join(" ")}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]" />
        <div className="relative p-2">
          {options.map((option) => {
            const active = String(option.value) === String(value);

            return (
              <button
                key={String(option.value)}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={[
                  "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-lg transition",
                  active
                    ? "bg-cyan-400/14 text-cyan-100 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.22)]"
                    : "text-slate-200 hover:bg-white/8 hover:text-white",
                ].join(" ")}
              >
                <span className="whitespace-nowrap">{option.label}</span>
                {active ? <span className="text-xs text-cyan-200">当前</span> : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <label className={fieldCardClassName()}>
      <div className="text-sm text-slate-400">{label}</div>
      <input
        type="number"
        min="0"
        value={value}
        onChange={onChange}
        className="mt-3 w-full rounded-2xl border border-slate-700/80 bg-slate-950/30 px-4 py-3 text-2xl font-semibold text-white outline-none transition hover:border-slate-600 focus:border-cyan-400/60"
      />
    </label>
  );
}

function ResultCard({ title, result }) {
  return (
    <article className="rounded-[1.7rem] border border-slate-800/90 bg-slate-950/45 p-5 shadow-[0_18px_50px_rgba(2,6,23,0.32)] backdrop-blur-xl">
      <div className="text-sm text-slate-400">{title}</div>
      <div className="mt-4 grid gap-3 text-sm text-slate-300">
        <div>
          花费后剩余：<span className="text-white">${result.carry}</span>
        </div>
        <div>
          本回合奖励：<span className="text-white">${result.reward}</span>
        </div>
        <div>
          下回合资金：<span className="text-white">${result.nextMoney}</span>
        </div>
        <div>
          下回合档位：<span className="text-white">{result.nextMeter} 档</span>
        </div>
        <div>
          下次输回合奖励：<span className="text-white">${result.nextLossReward}</span>
        </div>
      </div>
    </article>
  );
}

export function EconomySimulator() {
  const [teamMoney, setTeamMoney] = useState(simulatorDefaults.teamMoney);
  const [teamSpend, setTeamSpend] = useState(simulatorDefaults.teamSpend);
  const [teamMeter, setTeamMeter] = useState(simulatorDefaults.teamMeter);
  const [enemyMoney, setEnemyMoney] = useState(simulatorDefaults.enemyMoney);
  const [enemySpend, setEnemySpend] = useState(simulatorDefaults.enemySpend);
  const [enemyMeter, setEnemyMeter] = useState(simulatorDefaults.enemyMeter);
  const [winner, setWinner] = useState(simulatorDefaults.winner);
  const [plantedByT, setPlantedByT] = useState(simulatorDefaults.plantedByT);
  const [teamSide, setTeamSide] = useState(simulatorDefaults.teamSide);

  const enemySide = teamSide === "t" ? "ct" : "t";

  const result = useMemo(() => {
    const normalizedTeamMoney = clampMoney(teamMoney);
    const normalizedTeamSpend = clampMoney(teamSpend);
    const normalizedTeamMeter = clampMeter(teamMeter);
    const normalizedEnemyMoney = clampMoney(enemyMoney);
    const normalizedEnemySpend = clampMoney(enemySpend);
    const normalizedEnemyMeter = clampMeter(enemyMeter);

    const teamWon = winner === "team";
    const enemyWon = winner === "enemy";

    const teamReward = getRoundReward({
      side: teamSide,
      wonRound: teamWon,
      currentMeter: normalizedTeamMeter,
      plantedByT,
    });

    const enemyReward = getRoundReward({
      side: enemySide,
      wonRound: enemyWon,
      currentMeter: normalizedEnemyMeter,
      plantedByT,
    });

    const teamNextMeter = getNextMeter(normalizedTeamMeter, teamWon);
    const enemyNextMeter = getNextMeter(normalizedEnemyMeter, enemyWon);

    return {
      team: {
        carry: Math.max(0, normalizedTeamMoney - normalizedTeamSpend),
        reward: teamReward,
        nextMoney: Math.max(0, normalizedTeamMoney - normalizedTeamSpend) + teamReward,
        nextMeter: teamNextMeter,
        nextLossReward: getLossReward(teamNextMeter),
      },
      enemy: {
        carry: Math.max(0, normalizedEnemyMoney - normalizedEnemySpend),
        reward: enemyReward,
        nextMoney: Math.max(0, normalizedEnemyMoney - normalizedEnemySpend) + enemyReward,
        nextMeter: enemyNextMeter,
        nextLossReward: getLossReward(enemyNextMeter),
      },
    };
  }, [enemyMeter, enemyMoney, enemySide, enemySpend, plantedByT, teamMeter, teamMoney, teamSide, teamSpend, winner]);

  function resetSimulator() {
    setTeamMoney(simulatorDefaults.teamMoney);
    setTeamSpend(simulatorDefaults.teamSpend);
    setTeamMeter(simulatorDefaults.teamMeter);
    setEnemyMoney(simulatorDefaults.enemyMoney);
    setEnemySpend(simulatorDefaults.enemySpend);
    setEnemyMeter(simulatorDefaults.enemyMeter);
    setWinner(simulatorDefaults.winner);
    setPlantedByT(simulatorDefaults.plantedByT);
    setTeamSide(simulatorDefaults.teamSide);
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow lg:p-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">经济模拟器</div>
          <h2 className="mt-3 text-3xl font-semibold text-white">预测下一把加钱情况</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            输入我方和对方当前资金、花费以及双方的连败奖励状态，就能直接看到下一把两边的资金和档位变化。
          </p>
        </div>
        <button
          type="button"
          onClick={resetSimulator}
          className="inline-flex rounded-full border border-slate-700 bg-slate-950/35 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur-xl transition hover:border-slate-500 hover:bg-slate-900/60"
        >
          重置
        </button>
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-4">
        <CustomSelectField
          label="我方阵营"
          value={teamSide}
          onChange={setTeamSide}
          options={[
            { value: "t", label: "T" },
            { value: "ct", label: "CT" },
          ]}
        />

        <CustomSelectField
          label="本回合谁赢"
          value={winner}
          onChange={setWinner}
          options={[
            { value: "team", label: "我方赢" },
            { value: "enemy", label: "对方赢" },
          ]}
        />

        <CustomSelectField
          label="T 方是否安包"
          value={plantedByT ? "yes" : "no"}
          onChange={(nextValue) => setPlantedByT(nextValue === "yes")}
          options={[
            { value: "no", label: "否" },
            { value: "yes", label: "是" },
          ]}
        />

        <article className={fieldCardClassName(true)}>
          <div className="text-sm text-cyan-200">规则速记</div>
          <div className="mt-3 text-xl font-semibold text-white">$1400 + 档位 × $500</div>
          <div className="mt-2 text-sm leading-6 text-cyan-100">最低 0 档，最高 4 档；赢回合减 2 档；T 方安包额外 +$600。</div>
        </article>
      </div>

      <div className="relative z-40 mt-8 grid gap-6 lg:grid-cols-2">
        <section className="relative z-40 rounded-[1.8rem] border border-slate-800/90 bg-slate-950/35 p-5 shadow-[0_18px_50px_rgba(2,6,23,0.32)] backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">我方当前状态</h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <InputField label="当前资金" value={teamMoney} onChange={(event) => setTeamMoney(clampMoney(event.target.value))} />
            <InputField label="本回合花费" value={teamSpend} onChange={(event) => setTeamSpend(clampMoney(event.target.value))} />
            <CustomSelectField
              label="当前连败档位"
              value={teamMeter}
              onChange={(nextValue) => setTeamMeter(clampMeter(nextValue))}
              options={[0, 1, 2, 3, 4].map((meter) => ({ value: meter, label: `${meter} 档` }))}
            />
          </div>
        </section>

        <section className="relative z-40 rounded-[1.8rem] border border-slate-800/90 bg-slate-950/35 p-5 shadow-[0_18px_50px_rgba(2,6,23,0.32)] backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">对方当前状态</h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <InputField label="当前资金" value={enemyMoney} onChange={(event) => setEnemyMoney(clampMoney(event.target.value))} />
            <InputField label="本回合花费" value={enemySpend} onChange={(event) => setEnemySpend(clampMoney(event.target.value))} />
            <CustomSelectField
              label="对方连败档位"
              value={enemyMeter}
              onChange={(nextValue) => setEnemyMeter(clampMeter(nextValue))}
              options={[0, 1, 2, 3, 4].map((meter) => ({ value: meter, label: `${meter} 档` }))}
            />
          </div>
        </section>
      </div>

      <div className="relative z-0 mt-8 grid gap-4 lg:grid-cols-2">
        <ResultCard title="我方下一把" result={result.team} />
        <ResultCard title="对方下一把" result={result.enemy} />
      </div>
    </section>
  );
}
