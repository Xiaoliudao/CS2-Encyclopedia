import { useMemo, useState } from "react";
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
  return wonRound ? Math.max(clampMeter(currentMeter) - 1, 0) : Math.min(clampMeter(currentMeter) + 1, 4);
}

function getRoundReward({ side, wonRound, currentMeter, plantedByT }) {
  if (wonRound) {
    return 3250;
  }

  const lossReward = getLossReward(currentMeter);
  const plantedBonus = side === "t" && plantedByT ? 600 : 0;
  return lossReward + plantedBonus;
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

    return {
      teamCarry: Math.max(0, normalizedTeamMoney - normalizedTeamSpend),
      enemyCarry: Math.max(0, normalizedEnemyMoney - normalizedEnemySpend),
      teamReward,
      enemyReward,
      teamNextMoney: Math.max(0, normalizedTeamMoney - normalizedTeamSpend) + teamReward,
      enemyNextMoney: Math.max(0, normalizedEnemyMoney - normalizedEnemySpend) + enemyReward,
      teamNextMeter: getNextMeter(normalizedTeamMeter, teamWon),
      enemyNextMeter: getNextMeter(normalizedEnemyMeter, enemyWon),
      teamNextLossReward: getLossReward(getNextMeter(normalizedTeamMeter, teamWon)),
      enemyNextLossReward: getLossReward(getNextMeter(normalizedEnemyMeter, enemyWon)),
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
          className="inline-flex rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
        >
          重置
        </button>
      </div>

      <div className="mt-8 grid gap-4 xl:grid-cols-4">
        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="text-sm text-slate-400">我方阵营</div>
          <select
            value={teamSide}
            onChange={(event) => setTeamSide(event.target.value)}
            className="mt-3 w-full bg-transparent text-xl font-semibold text-white outline-none"
          >
            <option value="t" className="bg-slate-950">
              T
            </option>
            <option value="ct" className="bg-slate-950">
              CT
            </option>
          </select>
        </label>

        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="text-sm text-slate-400">本回合谁赢</div>
          <select
            value={winner}
            onChange={(event) => setWinner(event.target.value)}
            className="mt-3 w-full bg-transparent text-xl font-semibold text-white outline-none"
          >
            <option value="team" className="bg-slate-950">
              我方赢
            </option>
            <option value="enemy" className="bg-slate-950">
              对方赢
            </option>
          </select>
        </label>

        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="text-sm text-slate-400">T 方是否安包</div>
          <select
            value={plantedByT ? "yes" : "no"}
            onChange={(event) => setPlantedByT(event.target.value === "yes")}
            className="mt-3 w-full bg-transparent text-xl font-semibold text-white outline-none"
          >
            <option value="no" className="bg-slate-950">
              否
            </option>
            <option value="yes" className="bg-slate-950">
              是
            </option>
          </select>
        </label>

        <article className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
          <div className="text-sm text-cyan-200">规则速记</div>
          <div className="mt-3 text-xl font-semibold text-white">$1400 + 档位 × $500</div>
          <div className="mt-2 text-sm leading-6 text-cyan-100">最低 0 档，最高 4 档；T 方安包后输回合额外 +$600。</div>
        </article>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
          <h3 className="text-xl font-semibold text-white">我方当前状态</h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
              <div className="text-sm text-slate-400">当前资金</div>
              <input
                type="number"
                min="0"
                value={teamMoney}
                onChange={(event) => setTeamMoney(clampMoney(event.target.value))}
                className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
              />
            </label>
            <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
              <div className="text-sm text-slate-400">本回合花费</div>
              <input
                type="number"
                min="0"
                value={teamSpend}
                onChange={(event) => setTeamSpend(clampMoney(event.target.value))}
                className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
              />
            </label>
            <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
              <div className="text-sm text-slate-400">当前连败档位</div>
              <select
                value={teamMeter}
                onChange={(event) => setTeamMeter(clampMeter(event.target.value))}
                className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
              >
                {[0, 1, 2, 3, 4].map((meter) => (
                  <option key={meter} value={meter} className="bg-slate-950">
                    {meter} 档
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
          <h3 className="text-xl font-semibold text-white">对方当前状态</h3>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
              <div className="text-sm text-slate-400">当前资金</div>
              <input
                type="number"
                min="0"
                value={enemyMoney}
                onChange={(event) => setEnemyMoney(clampMoney(event.target.value))}
                className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
              />
            </label>
            <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
              <div className="text-sm text-slate-400">本回合花费</div>
              <input
                type="number"
                min="0"
                value={enemySpend}
                onChange={(event) => setEnemySpend(clampMoney(event.target.value))}
                className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
              />
            </label>
            <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
              <div className="text-sm text-slate-400">对方连败档位</div>
              <select
                value={enemyMeter}
                onChange={(event) => setEnemyMeter(clampMeter(event.target.value))}
                className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
              >
                {[0, 1, 2, 3, 4].map((meter) => (
                  <option key={meter} value={meter} className="bg-slate-950">
                    {meter} 档
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <div className="text-sm text-slate-400">我方下一把</div>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <div>
              花费后剩余：<span className="text-white">${result.teamCarry}</span>
            </div>
            <div>
              本回合奖励：<span className="text-white">${result.teamReward}</span>
            </div>
            <div>
              下回合资金：<span className="text-white">${result.teamNextMoney}</span>
            </div>
            <div>
              下回合档位：<span className="text-white">{result.teamNextMeter} 档</span>
            </div>
            <div>
              下次输回合奖励：<span className="text-white">${result.teamNextLossReward}</span>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <div className="text-sm text-slate-400">对方下一把</div>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <div>
              花费后剩余：<span className="text-white">${result.enemyCarry}</span>
            </div>
            <div>
              本回合奖励：<span className="text-white">${result.enemyReward}</span>
            </div>
            <div>
              下回合资金：<span className="text-white">${result.enemyNextMoney}</span>
            </div>
            <div>
              下回合档位：<span className="text-white">{result.enemyNextMeter} 档</span>
            </div>
            <div>
              下次输回合奖励：<span className="text-white">${result.enemyNextLossReward}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
