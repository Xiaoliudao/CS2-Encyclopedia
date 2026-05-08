import { opggSprayPatterns } from "./opggSprayPatterns";

const sprayPatternKeyMap = {
  "mac-10": "mac10",
  mp9: "mp9",
  mp7: "mp7",
  "mp5-sd": "mp5sd",
  "ump-45": "ump45",
  p90: "p90",
  bizon: "bizon",
  negev: "negev",
  "galil-ar": "galilar",
  famas: "famas",
  "ak-47": "ak47",
  m4a4: "m4a1",
  "m4a1-s": "m4a1_silencer",
  aug: "aug",
  "sg-553": "sg556",
};

const shotRateOverrides = {
  "mac-10": "12.5/s",
  mp9: "12.5/s",
  mp7: "12.5/s",
  "mp5-sd": "12.5/s",
  "ump-45": "12.5/s",
  p90: "12.5/s",
  bizon: "12.5/s",
  negev: "12.5/s",
  "galil-ar": "11.1/s",
  famas: "11.1/s",
  "ak-47": "10.0/s",
  m4a4: "11.1/s",
  "m4a1-s": "10.0/s",
  aug: "10.0/s",
  "sg-553": "9.1/s",
};

const practiceTextMap = {
  "ak-47": [
    "先记住前 10 发近似竖直上拉，再练中后段向左再向右的修正。",
    "从近距离开始压整梭，确认前 15 发能留在人物宽度内，再逐步拉远。",
    "如果后段失控，先单练 10 到 20 发这一段，不要一上来就追求整梭命中。",
  ],
  m4a4: [
    "先把前半段偏左的上拉节奏练熟，再处理后段更长的横向拖动。",
    "M4A4 更适合连续压枪，练习时重点看 15 发之后是否还能稳定贴住胸线。",
    "把站定压枪和短距离转移压枪分开练，会更容易建立节奏感。",
  ],
  "m4a1-s": [
    "这把枪前半段更容易控，优先把 10 发以内压成稳定竖线。",
    "后段左侧拖动幅度不大，重点是保持节奏，不要拉过头。",
    "推荐把 10 发短喷和 20 发整梭分成两组单独练。",
  ],
};

function getScale(pattern) {
  const maxAbsX = Math.max(...pattern.map((point) => Math.abs(point[0])), 0.1);
  const maxAbsY = Math.max(...pattern.map((point) => Math.abs(point[1])), 0.1);
  return 0.88 * Math.min(135 / maxAbsX, 420 / maxAbsY);
}

function buildGuidePath(pattern, scale) {
  return pattern.map(([x, y]) => [160 + x * scale, 20 - y * scale]);
}

function buildSprayPoints(pattern, scale) {
  return pattern.map(([x, y]) => [160 - x * scale, 440 + y * scale]);
}

export function getWeaponPracticeProfile(weapon) {
  if (!weapon) {
    return null;
  }

  const sprayKey = sprayPatternKeyMap[weapon.slug];
  const source = sprayKey ? opggSprayPatterns[sprayKey] : null;

  if (!source) {
    return null;
  }

  const scale = getScale(source.pattern);

  return {
    mode: "opgg-real",
    titleLeft: "喷枪弹道",
    titleRight: "后坐力控制指南",
    shots: source.maxShots,
    rate: shotRateOverrides[weapon.slug] ?? "12.5/s",
    sprayPoints: buildSprayPoints(source.pattern, scale),
    guidePath: buildGuidePath(source.pattern, scale),
    practice:
      practiceTextMap[weapon.slug] ?? [
        "这张图已经按 OP.GG 的真实后坐力数据绘制，先记前半段，再练后半段横向修正。",
        "先在近距离压完整条弹道，确认拐点位置后，再把训练距离逐步拉远。",
        "如果后段开始飘，先拆开发数练中段和后段，不要急着整梭一口气压完。",
      ],
  };
}
