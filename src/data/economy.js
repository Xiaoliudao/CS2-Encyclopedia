export const economyPageContent = {
  title: "经济",
  description: "把连败奖励、回合奖金与下回合资金变化拆开看清楚，方便在实战里更快判断该强起、半起还是直接存钱。",
};

export const lossBonusTiers = [
  {
    meter: 0,
    reward: 1400,
    label: "$1400",
    summary: "最低档",
    description: "通常出现在你刚赢过回合，或连败档位已经被连续胜利压回 0 的情况下。",
  },
  {
    meter: 1,
    reward: 1900,
    label: "$1900",
    summary: "一档连败",
    description: "每个半场开始时默认从 1 档起步，所以首个失利回合通常拿到的是 $1900。",
  },
  {
    meter: 2,
    reward: 2400,
    label: "$2400",
    summary: "二档连败",
    description: "连续再输一分后会上到 2 档，开始接近半起和轻甲长枪的门槛。",
  },
  {
    meter: 3,
    reward: 2900,
    label: "$2900",
    summary: "三档连败",
    description: "这一档已经足以支撑更多半起和混枪局判断，但 CT 仍然容易缺道具。",
  },
  {
    meter: 4,
    reward: 3400,
    label: "$3400",
    summary: "四档封顶",
    description: "连败奖励封顶档。之后继续输，奖励仍然保持在 $3400，不再继续增加。",
  },
];

export const lossBonusRules = [
  "连败奖励看的是当前 loss bonus meter，范围是 0 到 4。",
  "输掉回合后，meter +1，最多加到 4。",
  "赢下回合后，meter -1，不会直接清零；最低只会降到 0。",
  "每个半场开始时，meter 默认是 1，所以首个失利回合通常拿到 $1900。",
  "下一次输回合能拿多少钱，公式就是 $1400 + meter × $500。",
  "T 方如果下包后输回合，整队会在连败奖励之外额外再拿 $800。",
  "个人额外收入例如下包者 +$300、拆包者 +$300、击杀奖励，不会改变连败档位，只会额外加到个人资金里。",
];

export const roundOutcomeOptions = [
  {
    id: "win-standard",
    label: "赢下回合（常规胜利）",
    type: "win",
    reward: 3250,
    description: "常规胜利按 $3250 计算。",
  },
  {
    id: "win-objective",
    label: "赢下回合（炸弹爆炸 / 拆包）",
    type: "win",
    reward: 3500,
    description: "目标型胜利按 $3500 计算。",
  },
  {
    id: "lose",
    label: "输掉回合",
    type: "loss",
    reward: "loss-bonus",
    description: "按当前连败档位结算连败奖励。",
  },
  {
    id: "lose-plant",
    label: "T 方下包后输回合",
    type: "loss",
    reward: "loss-bonus-plus-plant",
    description: "按当前连败奖励结算，并额外补 $800。",
  },
];

export const simulatorDefaults = {
  money: 3900,
  spend: 3600,
  lossMeter: 2,
  extraBonus: 0,
  outcomeId: "lose",
};
