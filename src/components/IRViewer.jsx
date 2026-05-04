export default function IRViewer({ lines }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Intermediate Representation</p>
          <h3 className="mt-2 text-xl font-semibold text-white">3-Address Code</h3>
        </div>
        <span className="rounded-2xl bg-slate-900 px-3 py-2 text-xs text-slate-300 ring-1 ring-slate-700">
          Simplified IR view
        </span>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-inner shadow-slate-950/10">
        <pre className="whitespace-pre-wrap text-sm leading-7 text-slate-200">
          {lines.map((line, index) => (
            <div key={index} className={`${line.startsWith('L') ? 'text-indigo-300' : 'text-slate-200'} ${index > 0 ? 'mt-1' : ''}`}>
              {line}
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}
