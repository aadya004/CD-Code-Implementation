import { useState } from 'react'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export default function ExecutionPanel() {
  const [isRunning, setIsRunning] = useState(false)
  const [output, setOutput] = useState([])

  const handleExecute = async () => {
    if (isRunning) return
    setOutput([])
    setIsRunning(true)

    await delay(1000)

    for (let i = 1; i <= 5; i += 1) {
      await delay(250)
      setOutput((current) => [...current, `Value: ${i}`])
    }

    await delay(250)
    setOutput((current) => [...current, 'Done'])
    setIsRunning(false)
  }

  const handleClear = () => {
    if (isRunning) return
    setOutput([])
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-xl shadow-slate-950/20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Execution simulation</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Execute Code</h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExecute}
            disabled={isRunning}
            className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 ${
              isRunning
                ? 'cursor-not-allowed bg-slate-700/80'
                : 'bg-gradient-to-r from-indigo-500 to-blue-500 shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-indigo-500/40'
            }`}
          >
            {isRunning ? (
              <>
                <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Executing...
              </>
            ) : (
              <>▶ Execute Code</>
            )}
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={isRunning || output.length === 0}
            className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear Output
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-3xl bg-[#020617] p-4 text-sm text-emerald-300 ring-1 ring-slate-800">
        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-slate-500">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          <span>Program output</span>
        </div>
        <div className="min-h-[160px] overflow-y-auto rounded-2xl bg-slate-950/90 px-4 py-4 font-mono text-[0.92rem] leading-6 text-emerald-300 shadow-inner shadow-slate-950/30">
          {output.length === 0 ? (
            <div className="text-slate-500">Press Execute Code to simulate the program output.</div>
          ) : (
            output.map((line, index) => (
              <div key={`${line}-${index}`} className="relative">
                <span>{line}</span>
                {isRunning && index === output.length - 1 && (
                  <span className="ml-1 animate-blink">|</span>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <style>
        {`.animate-blink { animation: blink 1.1s step-start infinite; }
          @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`}
      </style>
    </div>
  )
}
