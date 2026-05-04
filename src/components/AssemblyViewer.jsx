export default function AssemblyViewer({ lines }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Code Generation</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Pseudo Assembly</h3>
        </div>
        <span className="rounded-2xl bg-slate-900 px-3 py-2 text-xs text-slate-300 ring-1 ring-slate-700">
          Terminal style output
        </span>
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/90 shadow-inner shadow-slate-950/10">
        <div className="bg-slate-950/95 px-5 py-5 text-sm text-slate-200">
          <div className="mb-4 rounded-3xl bg-slate-900/90 p-4 text-slate-100 ring-1 ring-slate-800">
            <span className="text-slate-400">▶ pseudo-assembly</span>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-sm leading-7">
            {lines.map((line, index) => (
              <div key={index} className={line.endsWith(':') ? 'text-indigo-300' : 'text-slate-200'}>
                {line}
              </div>
            ))}
          </pre>
          <div className="mt-4 text-slate-400">Executing in a virtual instruction stream... <span className="blinking-cursor" /></div>
        </div>
      </div>
    </div>
  )
}
