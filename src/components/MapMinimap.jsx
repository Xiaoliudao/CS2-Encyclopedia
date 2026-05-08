import { useState } from "react";

const MIN_SCALE = 0.8;
const MAX_SCALE = 2.2;
const STEP = 0.2;

function clampScale(value) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(value.toFixed(2))));
}

export function MapMinimap({ title, src }) {
  const [scale, setScale] = useState(1);

  function zoomIn() {
    setScale((current) => clampScale(current + STEP));
  }

  function zoomOut() {
    setScale((current) => clampScale(current - STEP));
  }

  function resetZoom() {
    setScale(1);
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">小地图</div>
          <h2 className="mt-3 text-2xl font-semibold text-white">{title}</h2>
        </div>
        <button
          type="button"
          onClick={resetZoom}
          className="inline-flex rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
        >
          重置缩放
        </button>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-[#161922]">
        <div className="flex min-h-[720px] items-center justify-center overflow-auto p-8">
          <img
            src={src}
            alt={`${title}小地图`}
            className="max-w-none select-none transition-transform duration-200"
            style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}
            loading="lazy"
            draggable="false"
          />
        </div>

        <div className="absolute bottom-5 right-5 flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/85">
          <button
            type="button"
            onClick={zoomIn}
            className="px-5 py-4 text-2xl text-white transition hover:bg-slate-800"
            aria-label="放大"
          >
            +
          </button>
          <div className="border-t border-slate-800" />
          <button
            type="button"
            onClick={zoomOut}
            className="px-5 py-4 text-2xl text-white transition hover:bg-slate-800"
            aria-label="缩小"
          >
            −
          </button>
        </div>

        <div className="absolute left-5 top-5 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
          当前缩放 {Math.round(scale * 100)}%
        </div>
      </div>
    </section>
  );
}
