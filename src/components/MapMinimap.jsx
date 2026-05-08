import { useEffect, useMemo, useState } from "react";

const MIN_SCALE = 0.8;
const MAX_SCALE = 2.2;
const STEP = 0.2;

function clampScale(value) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(value.toFixed(2))));
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M12 4 4.5 8 12 12 19.5 8 12 4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 11.5 12 14.5 17.5 11.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 15.5 12 18.5 17.5 15.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MapMinimap({ title, layers }) {
  const normalizedLayers = useMemo(() => (Array.isArray(layers) ? layers.filter(Boolean) : []), [layers]);
  const [scale, setScale] = useState(1);
  const [activeLayerId, setActiveLayerId] = useState(normalizedLayers[0]?.id ?? "");
  const [showLayerPanel, setShowLayerPanel] = useState(false);

  useEffect(() => {
    setActiveLayerId(normalizedLayers[0]?.id ?? "");
    setScale(1);
    setShowLayerPanel(false);
  }, [normalizedLayers]);

  const activeLayer =
    normalizedLayers.find((layer) => layer.id === activeLayerId) ?? normalizedLayers[0] ?? null;
  const hasMultipleLayers = normalizedLayers.length > 1;

  function zoomIn() {
    setScale((current) => clampScale(current + STEP));
  }

  function zoomOut() {
    setScale((current) => clampScale(current - STEP));
  }

  function resetZoom() {
    setScale(1);
  }

  function toggleLayerPanel() {
    setShowLayerPanel((current) => !current);
  }

  function selectLayer(layerId) {
    setActiveLayerId(layerId);
    setScale(1);
    setShowLayerPanel(false);
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-glow">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.24em] text-slate-500">小地图</div>
          <h2 className="mt-3 text-2xl font-semibold text-white">{title}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {hasMultipleLayers ? (
            <div className="inline-flex rounded-full border border-slate-700 bg-slate-950/70 p-1">
              {normalizedLayers.map((layer) => {
                const isActive = layer.id === activeLayer?.id;

                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => selectLayer(layer.id)}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      isActive ? "bg-cyan-400/15 text-cyan-200" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          ) : null}
          <button
            type="button"
            onClick={resetZoom}
            className="inline-flex rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600 hover:text-white"
          >
            重置缩放
          </button>
        </div>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-[#161922]">
        <div className="relative flex min-h-[720px] items-center justify-center overflow-hidden p-8">
          <div
            className="relative flex h-[640px] w-full items-center justify-center overflow-hidden"
            style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}
          >
            {normalizedLayers.map((layer) => {
              const isActive = layer.id === activeLayer?.id;

              return (
                <img
                  key={layer.id}
                  src={layer.src}
                  alt={`${title}${layer.label}`}
                  className={`absolute inset-0 m-auto block max-h-full max-w-full select-none object-contain transition-all duration-500 ease-out ${
                    isActive ? "opacity-100 saturate-100" : "opacity-0 saturate-50"
                  }`}
                  style={{
                    clipPath: "inset(0 4px 3px 4px)",
                    filter: isActive ? "brightness(1)" : "brightness(0.92)",
                  }}
                  loading="lazy"
                  draggable="false"
                />
              );
            })}
          </div>
        </div>

        <div className="absolute left-5 top-5 flex flex-wrap items-center gap-3">
          <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
            当前缩放 {Math.round(scale * 100)}%
          </div>
          {activeLayer ? (
            <div className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-xs text-slate-200">
              当前楼层 {activeLayer.label}
            </div>
          ) : null}
        </div>

        <div className="absolute bottom-5 right-5 flex flex-col items-end gap-3">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/85">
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
              -
            </button>
          </div>

          {hasMultipleLayers ? (
            <div className="relative">
              {showLayerPanel ? (
                <div className="absolute bottom-16 right-0 flex min-w-[120px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/95 shadow-2xl">
                  {normalizedLayers.map((layer) => {
                    const isActive = layer.id === activeLayer?.id;

                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => selectLayer(layer.id)}
                        className={`px-4 py-3 text-left text-sm transition ${
                          isActive ? "bg-cyan-400/10 text-cyan-200" : "text-slate-200 hover:bg-slate-800"
                        }`}
                      >
                        {layer.label}
                      </button>
                    );
                  })}
                </div>
              ) : null}
              <button
                type="button"
                onClick={toggleLayerPanel}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-800 bg-slate-950/90 text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                aria-label="切换楼层"
              >
                <LayersIcon />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
