export const economyPageContent = {
  title: "经济",
  description: "围绕连败奖励和下一把加钱预测来判断回合走向，先把最常用的经济计算逻辑做成可直接模拟的工具。",
};

export const lossBonusTiers = [
  { meter: 0, reward: 1400 },
  { meter: 1, reward: 1900 },
  { meter: 2, reward: 2400 },
  { meter: 3, reward: 2900 },
  { meter: 4, reward: 3400 },
];

export const economyRules = [
  "连败奖励最低 0 档，最高 4 档。",
  "每升一档，输回合奖励增加 $500。",
  "输掉回合后，当前档位 +1，最多只加到 4。",
  "赢下回合后，当前档位 -1，最低只降到 0。",
  "基础公式：$1400 + 当前档位 × $500。",
  "T 方如果成功安包，即使最后输掉回合，也会额外再加 $600。",
];

export const simulatorDefaults = {
  teamMoney: 4300,
  teamSpend: 3900,
  teamMeter: 2,
  enemyMoney: 4100,
  enemySpend: 3700,
  enemyMeter: 1,
  winner: "enemy",
  plantedByT: false,
  teamSide: "t",
};
