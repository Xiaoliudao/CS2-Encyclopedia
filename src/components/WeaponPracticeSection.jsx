import { useEffect, useMemo, useState } from "react";

const chartColors = [
  [34, 211, 238],
  [250, 204, 21],
  [239, 68, 68],
];

const verticalGrid = Array.from({ length: 9 }, (_, index) => 40 * index);
const horizontalGrid = Array.from({ length: 13 }, (_, index) => 40 * index);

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

function getMagazineDisplay(weapon, profile) {
  const matched = String(weapon.magazine ?? "").match(/\d+/);
  return matched ? matched[0] : String(profile.shots);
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

function SprayChart({ title, points, activeCount }) {
  const visiblePoints = points.slice(0, activeCount);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/65">
      <div className="border-b border-slate-800 px-4 py-3 text-center text-base font-semibold text-slate-100">{title}</div>
      <div className="flex justify-center p-3">
        <svg viewBox="0 0 320 480" className="w-full max-w-[360px] rounded-xl bg-[#0d1117]" role="img" aria-label={title}>
          <GridLines />
          <line x1="160" y1="0" x2="160" y2="480" stroke="#2a3f55" strokeWidth="1" />
          <line x1="0" y1="440" x2="320" y2="440" stroke="#2a3f55" strokeWidth="1" />
          {visiblePoints.map(([x, y], index) => {
            const color = getGradientColor(index, points.length);
            const radius = index === 0 ? 5 : 3.5;
            const isLast = index === visiblePoints.length - 1;

            return (
              <g key={`${x}-${y}-${index}`}>
                {isLast ? <circle cx={x} cy={y} r={radius + 6} fill={color} opacity="0.15" /> : null}
                <circle cx={x} cy={y} r={radius + 1} fill="rgba(0,0,0,0.5)" />
                <circle cx={x} cy={y} r={radius} fill={color} />
              </g>
            );
          })}
        </svg>
      </div>
    </article>
  );
}

function GuideChart({ title, pathPoints, activeCount }) {
  const visiblePathPoints = pathPoints.slice(0, activeCount);
  const path = useMemo(() => buildSmoothPath(visiblePathPoints), [visiblePathPoints]);
  const marker = visiblePathPoints[visiblePathPoints.length - 1];

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/65">
      <div className="border-b border-slate-800 px-4 py-3 text-center text-base font-semibold text-slate-100">{title}</div>
      <div className="flex justify-center p-3">
        <svg viewBox="0 0 320 480" className="w-full max-w-[360px] rounded-xl bg-[#0d1117]" role="img" aria-label={title}>
          <GridLines />
          <line x1="160" y1="0" x2="160" y2="480" stroke="#2a3f55" strokeWidth="1" />
          <line x1="0" y1="20" x2="320" y2="20" stroke="#2a3f55" strokeWidth="1" />
          {path ? <path d={path} fill="none" stroke="rgba(74,222,128,0.85)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /> : null}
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
  const [currentShot, setCurrentShot] = useState(1);
  const [showPractice, setShowPractice] = useState(false);

  if (!profile) {
    return null;
  }

  const magazineDisplay = getMagazineDisplay(weapon, profile);
  const maxShots = profile.sprayPoints.length;
  const activeCount = Math.min(Math.max(Number(currentShot) || 1, 1), maxShots);
  const progress = ((activeCount - 1) / Math.max(maxShots - 1, 1)) * 100;

  useEffect(() => {
    setCurrentShot(1);
  }, [weapon.slug]);

  useEffect(() => {
    if (activeCount >= maxShots) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCurrentShot((value) => Math.min(value + 1, maxShots));
    }, 70);

    return () => window.clearTimeout(timer);
  }, [activeCount, maxShots]);

  return (
    <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-glow">
      <style>{`
        .weapon-practice-range {
          appearance: none;
          height: 18px;
          border-radius: 999px;
          background:
            linear-gradient(90deg, #22d3ee 0%, #facc15 50%, #ef4444 100%) 0 / var(--progress) 100% no-repeat,
            #1e293b;
          outline: none;
        }

        .weapon-practice-range::-webkit-slider-thumb {
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 999px;
          border: 3px solid #fb923c;
          background: #020617;
          box-shadow: 0 0 0 5px rgba(251, 146, 60, 0.18);
          cursor: pointer;
        }

        .weapon-practice-range::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 999px;
          border: 3px solid #fb923c;
          background: #020617;
          box-shadow: 0 0 0 5px rgba(251, 146, 60, 0.18);
          cursor: pointer;
        }
      `}</style>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white">射击练习面板</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">这里使用真实喷枪数据展示弹道和压枪方向，只保留有喷枪数据的自动武器。</p>
        </div>
        <div className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100">
          {weapon.title} · {activeCount} / {magazineDisplay} 发 · {profile.rate}
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <SprayChart title={profile.titleLeft} points={profile.sprayPoints} activeCount={activeCount} />
        <GuideChart title={profile.titleRight} pathPoints={profile.guidePath} activeCount={activeCount} />
      </div>

      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
          <span>{activeCount} / {magazineDisplay} 发</span>
          <span>{profile.rate}</span>
          <button
            type="button"
            onClick={() => setCurrentShot(1)}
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
          <input
            type="range"
            min="1"
            max={maxShots}
            value={activeCount}
            onChange={(event) => setCurrentShot(Number(event.target.value))}
            className="weapon-practice-range w-full"
            aria-label="选择弹道进度"
            style={{ "--progress": `${progress}%` }}
          />
          <div className="mt-2 flex justify-between text-sm text-slate-400">
            <span>第 1 发</span>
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
