import { useState } from "react";

export function ToggleItem({ title, description, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/60">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
      >
        <span className="flex min-w-0 flex-wrap items-center gap-2 text-sm text-slate-200">{title}</span>
        <span className="text-cyan-300">{open ? "−" : "+"}</span>
      </button>
      {open ? (
        <div className="border-t border-slate-800 px-4 py-3 text-sm leading-7 text-slate-300">
          {children ?? description}
        </div>
      ) : null}
    </div>
  );
}
