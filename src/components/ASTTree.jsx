import { useState } from 'react'

function TreeNode({ node, depth, expandedNodes, toggleNode, onSelectLines }) {
  const isExpanded = expandedNodes.has(node.id)
  const hasChildren = node.children && node.children.length > 0

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 rounded-2xl px-3 py-2 transition hover:bg-slate-900/80">
        <button
          onClick={() => hasChildren && toggleNode(node.id)}
          className={`flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 text-xs transition ${
            hasChildren ? 'text-indigo-300 hover:bg-slate-800' : 'cursor-default text-slate-500'
          }`}
        >
          {hasChildren ? (isExpanded ? '−' : '+') : '·'}
        </button>
        <div className="flex-1">
          <button
            onClick={() => onSelectLines(node.lines || [])}
            className="text-left"
          >
            <div className="text-sm font-semibold text-white">{node.name}</div>
            {node.value && <div className="text-xs text-slate-400">{node.value}</div>}
          </button>
        </div>
      </div>
      {hasChildren && isExpanded && (
        <div className="ml-8 border-l border-slate-800 pl-4">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              expandedNodes={expandedNodes}
              toggleNode={toggleNode}
              onSelectLines={onSelectLines}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function ASTTree({ ast, onSelectLines }) {
  const [expandedNodes, setExpandedNodes] = useState(new Set(['root', 'function', 'loop', 'body']))

  const toggleNode = (id) => {
    setExpandedNodes((current) => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Syntax Analysis</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Abstract Syntax Tree</h3>
        </div>
        <p className="text-sm text-slate-400">Click nodes to highlight code structure.</p>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/90 p-4 shadow-inner shadow-slate-950/10">
        <TreeNode node={ast} depth={0} expandedNodes={expandedNodes} toggleNode={toggleNode} onSelectLines={onSelectLines} />
      </div>
    </div>
  )
}
