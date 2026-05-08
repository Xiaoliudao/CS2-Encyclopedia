import { useMemo, useState } from "react";

const chartColors = [
  [34, 211, 238],
  [250, 204, 21],
  [239, 68, 68],
];

const verticalGrid = Array.from({ length: Math.ceil(8) + 1 }, (_, index) => 40 * index);
const horizontalGrid = Array.from({ length: Math.ceil(12) + 1 }, (_, index) => 40 * index);

function getGradientColor(index, total) {
  if (total <= 1) {
    return "rgb(34, 211, 238)";
  }

  const scaled = (index / (total - 1)) * (chartColors.length - 1);
  const baseIndex = Math.min(Math.floor(scaled), chartColors.length - 2);
  const mix = scaled - baseIndex;
  const start = chartColors[baseIndex];
  const end = chartColors[baseIndex + 1];

  return `rgb(${Math.round(start[0] + (end[0] - start[0]) * mix)}, ${Math.round(start[1] + (end[1] - start[1]) * mix)}, ${Math.round(start[2] + (end[2] - start[2]) * mix)})`;
}

function buildSmoothPath(points) {
  if (!points.length) {
    return "";
  }

  if (points.length === 1) {
    return `M ${points[0][0]} ${points[0][1]}`;
  }

  let path = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;

  for (let index = 1; index < points.length; index += 1) {
    const previousPrevious = points[Math.max(index - 2, 0)];
    const previous = points[index - 1];
    const current = points[index];
    const next = points[Math.min(index + 1, points.length - 1)];

    const control1X = previous[0] + (current[0] - previousPrevious[0]) / 6;
    const control1Y = previous[1] + (current[1] - previousPrevious[1]) / 6;
    const control2X = current[0] - (next[0] - previous[0]) / 6;
    const control2Y = current[1] - (next[1] - previous[1]) / 6;

    path += ` C ${control1X.toFixed(2)} ${control1Y.toFixed(2)}, ${control2X.toFixed(2)} ${control2Y.toFixed(2)}, ${current[0].toFixed(2)} ${current[1].toFixed(2)}`;
  }

  return path;
}

function GridLines() {
  return (
    <>
      {verticalGrid.map((value) => (
        <line key={`v-${value}`} x1={value} y1="0" x2={value} y2="480" stroke="#1a2535" strokeWidth="0.5" />
      ))}
      {horizontalGrid.map((value) => (
        <line key={`h-${value}`} x1="0" y1={value} x2="320" y2={value} stroke="#1a2535" strokeWidth="0.5" />
      ))}
    </>
  );
}

function SprayChart({ title, points, replayKey }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/65">
      <div className="border-b border-slate-800 px-4 py-3 text-center text-base font-semibold text-slate-100">
        {title}
      </div>
      <div className="p-5">
        <svg viewBox="0 0 320 480" className="max-w-full rounded-xl bg-[#0d1117]" role="img" aria-label={title}>
          <GridLines />
          <line x1="160" y1="0" x2="160" y2="480" stroke="#2a3f55" strokeWidth="1" />
          <line x1="0" y1="440" x2="320" y2="440" stroke="#2a3f55" strokeWidth="1" />
          {points.map(([x, y], index) => {
            const color = getGradientColor(index, points.length);
            const radius = index === 0 ? 5 : 3.5;
            const isLast = index === points.length - 1;

            return (
              <g key={`${x}-${y}-${index}-${replayKey}`}>
                {isLast ? <circle cx={x} cy={y} r={radius + 6} fill={color} opacity="0.15" /> : null}
                <circle cx={x} cy={y} r={radius + 1} fill="rgba(0,0,0,0.5)" />
                <circle
                  cx={x}
                  cy={y}
                  r={radius}
                  fill={color}
                  style={{
                    opacity: 0,
                    animation: "weapon-dot-reveal 0.01s linear forwards",
                    animationDelay: `${index * 0.03}s`,
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </article>
  );
}

function GuideChart({ title, pathPoints, replayKey }) {
  const path = useMemo(() => buildSmoothPath(pathPoints), [pathPoints]);
  const marker = pathPoints[pathPoints.length - 1];

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/65">
      <div className="border-b border-slate-800 px-4 py-3 text-center text-base font-semibold text-slate-100">
        {title}
      </div>
      <div className="p-5">
        <svg viewBox="0 0 320 480" className="max-w-full rounded-xl bg-[#0d1117]" role="img" aria-label={title}>
          <GridLines />
          <line x1="160" y1="0" x2="160" y2="480" stroke="#2a3f55" strokeWidth="1" />
          <line x1="0" y1="20" x2="320" y2="20" stroke="#2a3f55" strokeWidth="1" />
          <path
            key={`guide-${replayKey}`}
            d={path}
            fill="none"
            stroke="rgba(74,222,128,0.85)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="100"
            style={{
              strokeDasharray: 100,
              strokeDashoffset: 100,
              animation: "weapon-path-draw 1.3s ease forwards",
            }}
          />
          {marker ? (
            <g>
              <circle cx={marker[0]} cy={marker[1]} r="10" fill="rgba(74,222,128,0.15)" />
              <circle cx={marker[0]} cy={marker[1]} r="5" fill="rgba(0,0,0,0.5)" />
              <circle cx={marker[0]} cy={marker[1]} r="4" fill="rgba(74,222,128,0.9)" />
            </g>
          ) : null}
        </svg>
      </div>
    </article>
  );
}

export function WeaponPracticeSection({ weapon, profile }) {
  const [replayKey, setReplayKey] = useState(0);
  const [showPractice, setShowPractice] = useState(false);

  if (!profile) {
    return null;
  }

  return (
    <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
      <style>{`
        @keyframes weapon-dot-reveal {
          from { opacity: 0; transform: scale(0.75); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes weapon-path-draw {
          from { stroke-dashoffset: 100; opacity: 0.35; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }
      `}</style>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white">射击练习面板</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            这里直接使用 OP.GG 的真实喷枪数据来展示这把武器的弹道和压枪方向，只保留有真实弹道的自动武器。
          </p>
        </div>
        <div className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100">
          {weapon.title} · {profile.shots} / {profile.shots} 发 · {profile.rate}
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <SprayChart title={profile.titleLeft} points={profile.sprayPoints} replayKey={replayKey} />
        <GuideChart title={profile.titleRight} pathPoints={profile.guidePath} replayKey={replayKey} />
      </div>

      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <span>{profile.shots} / {profile.shots} 发</span>
          <span>{profile.rate}</span>
          <button
            type="button"
            onClick={() => setReplayKey((value) => value + 1)}
            className="rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-2 text-white transition hover:border-slate-500"
          >
            重播
          </button>
          <button
            type="button"
            onClick={() => setShowPractice((value) => !value)}
            className="rounded-xl border border-amber-500/70 bg-amber-500/10 px-4 py-2 text-amber-200 transition hover:border-amber-400 hover:bg-amber-500/15"
          >
            {showPractice ? "收起练习" : "练习"}
          </button>
        </div>

        <div className="w-full max-w-sm">
          <div className="h-3 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-full bg-[linear-gradient(90deg,#22d3ee_0%,#facc15_50%,#ef4444_100%)]" />
          </div>
          <div className="mt-2 flex justify-between text-sm text-slate-400">
            <span>第1发</span>
            <span>最后一发</span>
          </div>
        </div>
      </div>

      {showPractice ? (
        <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
          <h3 className="text-lg font-semibold text-white">练习方式</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            {profile.practice.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
