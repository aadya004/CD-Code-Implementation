export default function OptimizationCompare({ optimization }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Code Optimization</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Before / After</h3>
        </div>
        <span className="rounded-2xl bg-slate-900 px-3 py-2 text-xs text-slate-300 ring-1 ring-slate-700">
          Temp elimination demo
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-inner shadow-slate-950/10">
          <h4 className="mb-4 text-sm uppercase tracking-[0.25em] text-slate-400">Before Optimization</h4>
          <div className="space-y-2 text-sm text-slate-200">
            {optimization.before.map((line, index) => (
              <div key={index} className="rounded-2xl bg-slate-900/80 px-4 py-3">
                {line}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-inner shadow-slate-950/10">
          <h4 className="mb-4 text-sm uppercase tracking-[0.25em] text-slate-400">After Optimization</h4>
          <div className="space-y-2 text-sm">
            {optimization.diff.map((entry, index) => {
              const classes =
                entry.status === 'improved'
                  ? 'bg-emerald-500/10 text-emerald-200 ring-1 ring-emerald-500/20'
                  : entry.status === 'removed'
                  ? 'bg-rose-500/10 text-rose-200 ring-1 ring-rose-500/20 line-through'
                  : 'bg-slate-900/80 text-slate-200'
              return (
                <div key={index} className={`rounded-2xl px-4 py-3 ${classes}`}>
                  {entry.text}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
