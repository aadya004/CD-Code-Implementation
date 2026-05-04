const badgeStyles = {
  keyword: 'bg-slate-800 text-indigo-300',
  identifier: 'bg-slate-800 text-emerald-300',
  operator: 'bg-slate-800 text-orange-300',
  literal: 'bg-slate-800 text-amber-300',
  delimiter: 'bg-slate-800 text-slate-300',
}

export default function TokenTable({ tokens, onHoverLine }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Lexical Analysis</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Token stream</h3>
        </div>
        <p className="text-sm text-slate-400">Hover a token to see the corresponding source line.</p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/90 shadow-inner shadow-slate-950/10">
        <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
          <thead className="bg-slate-900/90 text-slate-400">
            <tr>
              <th className="border-b border-slate-800 px-4 py-3">Token Type</th>
              <th className="border-b border-slate-800 px-4 py-3">Value</th>
              <th className="border-b border-slate-800 px-4 py-3">Line</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token) => (
              <tr
                key={token.id}
                className="transition duration-200 hover:bg-slate-900"
                onMouseEnter={() => onHoverLine(token.line)}
                onMouseLeave={() => onHoverLine(null)}
              >
                <td className="border-b border-slate-800 px-4 py-3 text-slate-200">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${badgeStyles[token.type] || badgeStyles.default}`}>
                    {token.type}
                  </span>
                </td>
                <td className="border-b border-slate-800 px-4 py-3 text-slate-100">{token.value}</td>
                <td className="border-b border-slate-800 px-4 py-3 text-slate-400">{token.line}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
