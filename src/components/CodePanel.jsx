import { useMemo } from 'react'

const codeLines = (code) => code.split('\n')

const syntaxClasses = {
  keyword: 'text-indigo-300',
  identifier: 'text-emerald-300',
  literal: 'text-amber-300',
  operator: 'text-orange-300',
  delimiter: 'text-slate-400',
  default: 'text-slate-200',
}

function tokenizeLine(line) {
  const regex = /("[^"]*"|#include <stdio\.h>|<=|>=|==|!=|\+\+|--|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[<>{}();,=+\-*/])/g
  const pieces = []
  let match
  let cursor = 0

  while ((match = regex.exec(line)) !== null) {
    const index = match.index
    if (index > cursor) {
      pieces.push({ text: line.slice(cursor, index), type: 'default' })
    }
    const token = match[0]
    let type = 'default'
    if (/^"[^"]*"$/.test(token) || /^\d+$/.test(token)) type = 'literal'
    else if (/^#include/.test(token) || /^(int|return|do|while)$/.test(token)) type = 'keyword'
    else if (/^(<=|>=|==|!=|\+\+|--|=|\+|-|\*|\/|<|>)$/.test(token)) type = 'operator'
    else if (/^[(){};,]$/.test(token)) type = 'delimiter'
    else type = 'identifier'
    pieces.push({ text: token, type })
    cursor = index + token.length
  }

  if (cursor < line.length) {
    pieces.push({ text: line.slice(cursor), type: 'default' })
  }

  return pieces
}

export default function CodePanel({ sourceCode, highlightedLine, selectedLines }) {
  const lines = useMemo(() => codeLines(sourceCode), [sourceCode])

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Source code</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Read-only C editor</h2>
        </div>
        <span className="rounded-2xl bg-slate-900 px-3 py-2 text-xs text-slate-300 ring-1 ring-slate-700">
          Fixed code sample
        </span>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950 pb-4 shadow-xl shadow-slate-950/20">
        <div className="space-y-0.5 px-4 py-4">
          {lines.map((line, index) => {
            const lineNum = index + 1
            const isHighlighted = highlightedLine === lineNum || selectedLines.includes(lineNum)
            const isFocus = lineNum >= 4 && lineNum <= 7
            return (
              <div
                key={lineNum}
                className={`code-line group flex items-start gap-3 rounded-3xl px-3 py-1 transition ${
                  isHighlighted
                    ? 'bg-indigo-500/10 text-white'
                    : isFocus
                    ? 'bg-slate-900/80'
                    : 'bg-slate-950'
                } hover:bg-slate-900/80`}
              >
                <div className="w-10 select-none text-right text-sm text-slate-500">{lineNum}</div>
                <pre className="m-0 min-w-0 flex-1 overflow-x-auto whitespace-pre text-sm leading-6 text-slate-200">
                  {tokenizeLine(line).map((segment, idx) => (
                    <span key={idx} className={syntaxClasses[segment.type] || syntaxClasses.default}>
                      {segment.text}
                    </span>
                  ))}
                </pre>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
