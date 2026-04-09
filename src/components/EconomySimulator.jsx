import { useState } from "react";
import { roundOutcomeOptions, simulatorDefaults } from "../data/economy";

function getLossBonus(meter) {
  return 1400 + meter * 500;
}

function clampMeter(value) {
  return Math.min(4, Math.max(0, Number(value) || 0));
}

function clampMoney(value) {
  return Math.max(0, Number(value) || 0);
}

function resolveRoundReward(outcomeId, lossMeter) {
  const outcome = roundOutcomeOptions.find((item) => item.id === outcomeId) ?? roundOutcomeOptions[0];
  const lossBonus = getLossBonus(lossMeter);

  if (outcome.reward === "loss-bonus") {
    return lossBonus;
  }

  if (outcome.reward === "loss-bonus-plus-plant") {
    return lossBonus + 800;
  }

  return outcome.reward;
}

export function EconomySimulator() {
  const [money, setMoney] = useState(simulatorDefaults.money);
  const [spend, setSpend] = useState(simulatorDefaults.spend);
  const [lossMeter, setLossMeter] = useState(simulatorDefaults.lossMeter);
  const [extraBonus, setExtraBonus] = useState(simulatorDefaults.extraBonus);
  const [outcomeId, setOutcomeId] = useState(simulatorDefaults.outcomeId);
  const [history, setHistory] = useState([]);

  const resolvedMoney = clampMoney(money);
  const resolvedSpend = clampMoney(spend);
  const resolvedLossMeter = clampMeter(lossMeter);
  const resolvedExtraBonus = clampMoney(extraBonus);
  const selectedOutcome = roundOutcomeOptions.find((item) => item.id === outcomeId) ?? roundOutcomeOptions[0];
  const roundReward = resolveRoundReward(selectedOutcome.id, resolvedLossMeter);
  const carryMoney = Math.max(0, resolvedMoney - resolvedSpend);
  const nextLossMeter =
    selectedOutcome.type === "loss" ? Math.min(resolvedLossMeter + 1, 4) : Math.max(resolvedLossMeter - 1, 0);
  const nextMoney = carryMoney + roundReward + resolvedExtraBonus;

  function applyRound() {
    const entry = {
      id: `${Date.now()}-${history.length + 1}`,
      round: history.length + 1,
      startMoney: resolvedMoney,
      spend: resolvedSpend,
      reward: roundReward,
      extraBonus: resolvedExtraBonus,
      nextMoney,
      previousMeter: resolvedLossMeter,
      nextMeter: nextLossMeter,
      outcomeLabel: selectedOutcome.label,
    };

    setHistory((current) => [entry, ...current].slice(0, 8));
    setMoney(nextMoney);
    setSpend(0);
    setLossMeter(nextLossMeter);
    setExtraBonus(0);
  }

  function resetSimulator() {
    setMoney(simulatorDefaults.money);
    setSpend(simulatorDefaults.spend);
    setLossMeter(simulatorDefaults.lossMeter);
    setExtraBonus(simulatorDefaults.extraBonus);
    setOutcomeId(simulatorDefaults.outcomeId);
    setHistory([]);
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow lg:p-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">经济模拟器</div>
          <h2 className="mt-3 text-3xl font-semibold text-white">手动模拟回合资金变化</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            输入当前资金、本回合花费和当前连败档位，再选择回合结果，就能看到下回合资金与连败奖励怎么变化。
          </p>
        </div>
        <button
          type="button"
          onClick={resetSimulator}
          className="inline-flex rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
        >
          重置模拟器
        </button>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-5">
        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="text-sm text-slate-400">当前资金</div>
          <input
            type="number"
            min="0"
            value={money}
            onChange={(event) => setMoney(clampMoney(event.target.value))}
            className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
          />
        </label>

        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="text-sm text-slate-400">本回合花费</div>
          <input
            type="number"
            min="0"
            value={spend}
            onChange={(event) => setSpend(clampMoney(event.target.value))}
            className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
          />
        </label>

        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="text-sm text-slate-400">当前连败档位</div>
          <select
            value={lossMeter}
            onChange={(event) => setLossMeter(clampMeter(event.target.value))}
            className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
          >
            {[0, 1, 2, 3, 4].map((meter) => (
              <option key={meter} value={meter} className="bg-slate-950">
                {meter} 档
              </option>
            ))}
          </select>
        </label>

        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="text-sm text-slate-400">额外个人奖励</div>
          <input
            type="number"
            min="0"
            value={extraBonus}
            onChange={(event) => setExtraBonus(clampMoney(event.target.value))}
            className="mt-3 w-full bg-transparent text-2xl font-semibold text-white outline-none"
          />
          <div className="mt-2 text-xs leading-6 text-slate-500">比如下包者 +300、拆包者 +300，或你想手动补入的击杀奖励。</div>
        </label>

        <label className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4 xl:col-span-1">
          <div className="text-sm text-slate-400">回合结果</div>
          <select
            value={outcomeId}
            onChange={(event) => setOutcomeId(event.target.value)}
            className="mt-3 w-full bg-transparent text-base font-medium text-white outline-none"
          >
            {roundOutcomeOptions.map((option) => (
              <option key={option.id} value={option.id} className="bg-slate-950">
                {option.label}
              </option>
            ))}
          </select>
          <div className="mt-2 text-xs leading-6 text-slate-500">{selectedOutcome.description}</div>
        </label>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-4">
        <article className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-5">
          <div className="text-sm text-cyan-200">本回合奖励</div>
          <div className="mt-3 text-3xl font-semibold text-white">${roundReward}</div>
          <div className="mt-2 text-sm text-cyan-100">
            当前 {resolvedLossMeter} 档，对应输回合奖励 ${getLossBonus(resolvedLossMeter)}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <div className="text-sm text-slate-400">花费后剩余</div>
          <div className="mt-3 text-3xl font-semibold text-white">${carryMoney}</div>
          <div className="mt-2 text-sm text-slate-400">当前资金 ${resolvedMoney} - 花费 ${resolvedSpend}</div>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <div className="text-sm text-slate-400">下回合资金</div>
          <div className="mt-3 text-3xl font-semibold text-white">${nextMoney}</div>
          <div className="mt-2 text-sm text-slate-400">已包含回合奖励与额外个人奖励 ${resolvedExtraBonus}</div>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <div className="text-sm text-slate-400">下回合连败档位</div>
          <div className="mt-3 text-3xl font-semibold text-white">{nextLossMeter} 档</div>
          <div className="mt-2 text-sm text-slate-400">下一次输回合可拿 ${getLossBonus(nextLossMeter)}</div>
        </article>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={applyRound}
          className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
        >
          应用这一回合
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/40 p-5">
        <div className="text-lg font-semibold text-white">最近模拟记录</div>
        {history.length === 0 ? (
          <p className="mt-3 text-sm leading-7 text-slate-400">还没有记录。先设置一组参数，再点“应用这一回合”就能连续模拟真实对局。</p>
        ) : (
          <div className="mt-4 space-y-3">
            {history.map((entry) => (
              <article key={entry.id} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                  <div className="text-sm font-medium text-white">
                    第 {entry.round} 次模拟：{entry.outcomeLabel}
                  </div>
                  <div className="text-sm text-slate-400">
                    连败档位 {entry.previousMeter} 档 → {entry.nextMeter} 档
                  </div>
                </div>
                <div className="mt-3 grid gap-2 text-sm text-slate-300 lg:grid-cols-4">
                  <div>起始资金：${entry.startMoney}</div>
                  <div>本回合花费：${entry.spend}</div>
                  <div>回合奖励：${entry.reward} + 额外 ${entry.extraBonus}</div>
                  <div>下回合资金：${entry.nextMoney}</div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
