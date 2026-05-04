export function StepHeightDiagram() {
  return (
    <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <div className="text-xs uppercase tracking-[0.24em] text-slate-500">图示示例</div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="text-sm font-medium text-emerald-300">可直接走上去</div>
          <svg viewBox="0 0 260 130" className="mt-3 w-full">
            <rect x="8" y="88" width="244" height="28" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(51, 65, 85, 1)" />
            <rect x="136" y="70" width="70" height="18" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="rgba(52, 211, 153, 0.8)" />
            <rect x="80" y="50" width="22" height="38" rx="6" fill="rgba(34, 211, 238, 0.3)" stroke="rgba(103, 232, 249, 0.9)" />
            <circle cx="91" cy="42" r="8" fill="rgba(103, 232, 249, 0.9)" />
            <path d="M104 74 C118 74, 124 74, 138 74" stroke="rgba(52, 211, 153, 0.9)" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M132 68 L140 74 L132 80" stroke="rgba(52, 211, 153, 0.9)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="139" y="62" fill="rgba(167, 243, 208, 1)" fontSize="11">不高于 18 单位</text>
          </svg>
          <p className="mt-3 text-sm leading-6 text-slate-300">台阶高度在规则阈值内时，人物可以直接抬脚走上去，不需要起跳。</p>
        </article>

        <article className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4">
          <div className="text-sm font-medium text-rose-300">必须跳上去</div>
          <svg viewBox="0 0 260 130" className="mt-3 w-full">
            <rect x="8" y="88" width="244" height="28" rx="8" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(51, 65, 85, 1)" />
            <rect x="136" y="46" width="76" height="42" rx="6" fill="rgba(244, 63, 94, 0.18)" stroke="rgba(251, 113, 133, 0.85)" />
            <rect x="74" y="50" width="22" height="38" rx="6" fill="rgba(34, 211, 238, 0.3)" stroke="rgba(103, 232, 249, 0.9)" />
            <circle cx="85" cy="42" r="8" fill="rgba(103, 232, 249, 0.9)" />
            <path d="M98 78 C120 56, 132 40, 150 34" stroke="rgba(251, 113, 133, 0.95)" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M144 28 L152 34 L143 38" stroke="rgba(251, 113, 133, 0.95)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="140" y="38" fill="rgba(254, 205, 211, 1)" fontSize="11">高于 18 单位</text>
          </svg>
          <p className="mt-3 text-sm leading-6 text-slate-300">超过这个高度差后，就不能靠自动抬脚通过，必须借助跳跃或其他位移方式。</p>
        </article>
      </div>
    </div>
  );
}
