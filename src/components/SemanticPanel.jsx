export default function SemanticPanel({ semantic }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-inner shadow-slate-950/10">
        <div className="mb-5">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Symbol Table</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Declared identifiers</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-200">
            <thead className="border-b border-slate-800 text-slate-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Initialized</th>
                <th className="px-4 py-3">Scope</th>
                <th className="px-4 py-3">Line</th>
              </tr>
            </thead>
            <tbody>
              {semantic.symbolTable.map((symbol) => (
                <tr key={symbol.name} className="border-b border-slate-800 hover:bg-slate-900/80">
                  <td className="px-4 py-3 text-white">{symbol.name}</td>
                  <td className="px-4 py-3 text-slate-300">{symbol.type}</td>
                  <td className="px-4 py-3 text-slate-300">{symbol.initialized}</td>
                  <td className="px-4 py-3 text-slate-300">{symbol.scope}</td>
                  <td className="px-4 py-3 text-slate-300">{symbol.line}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-inner shadow-slate-950/10">
        <div className="mb-5">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Semantic Checks</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Validation results</h3>
        </div>
        <div className="space-y-3">
          {semantic.checks.map((check) => (
            <div key={check.id} className="flex items-center gap-3 rounded-3xl bg-slate-900/90 px-4 py-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${check.passed ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>
                {check.passed ? '✔' : '✖'}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{check.label}</h4>
                <p className="text-sm text-slate-400">{check.passed ? 'Passed successfully' : 'Detected an issue'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
