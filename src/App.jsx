import { useMemo, useState } from 'react'
import { sourceCode, tokenize, generateAST, semanticAnalysis, generateIR, optimizeIR, generateAssembly } from './data/compilerData'
import MainLayout from './components/MainLayout'
import CodePanel from './components/CodePanel'
import ExecutionPanel from './components/ExecutionPanel'
import TabsPanel from './components/TabsPanel'
import TokenTable from './components/TokenTable'
import ASTTree from './components/ASTTree'
import SemanticPanel from './components/SemanticPanel'
import IRViewer from './components/IRViewer'
import OptimizationCompare from './components/OptimizationCompare'
import AssemblyViewer from './components/AssemblyViewer'

const tabs = [
  { id: 'tokens', label: 'Tokens' },
  { id: 'ast', label: 'AST' },
  { id: 'semantic', label: 'Semantic' },
  { id: 'ir', label: 'IR' },
  { id: 'optimization', label: 'Optimization' },
  { id: 'codegen', label: 'CodeGen' },
]

const explanations = {
  tokens:
    'Lexical analysis splits source code into meaningful pieces called tokens. The table shows the type and value for each fragment.',
  ast:
    'Syntax analysis builds a hierarchical structure (AST) that represents the relationships between declarations, loops, and expressions.',
  semantic:
    'Semantic analysis verifies that symbols are declared correctly, types are consistent, and the loop condition is valid.',
  ir:
    'Intermediate code expresses the program in a simplified three-address representation that is easy to transform and optimize.',
  optimization:
    'Optimization rewrites the intermediate code to remove unnecessary temporaries and simplify expressions.',
  codegen:
    'Code generation converts the optimized intermediate representation into low-level pseudo assembly instructions.',
}

function App() {
  const [activeTab, setActiveTab] = useState('tokens')
  const [hoveredLine, setHoveredLine] = useState(null)
  const [selectedLines, setSelectedLines] = useState([])
  const [explainOpen, setExplainOpen] = useState(false)

  const tokens = useMemo(() => tokenize(sourceCode), [])
  const ast = useMemo(() => generateAST(), [])
  const semantic = useMemo(() => semanticAnalysis(), [])
  const ir = useMemo(() => generateIR(), [])
  const optimization = useMemo(() => optimizeIR(ir), [ir])
  const assembly = useMemo(() => generateAssembly(optimization.after), [optimization])

  const sectionContent = () => {
    switch (activeTab) {
      case 'tokens':
        return <TokenTable tokens={tokens} onHoverLine={setHoveredLine} />
      case 'ast':
        return <ASTTree ast={ast} onSelectLines={setSelectedLines} />
      case 'semantic':
        return <SemanticPanel semantic={semantic} />
      case 'ir':
        return <IRViewer lines={ir} />
      case 'optimization':
        return <OptimizationCompare optimization={optimization} />
      case 'codegen':
        return <AssemblyViewer lines={assembly} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg text-slate-100 px-4 py-5 sm:px-6">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <header className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-300/80">Compiler Visualizer</p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">C Compiler Phases Explorer</h1>
            </div>
            <div className="rounded-2xl bg-slate-900/90 px-4 py-3 text-sm text-slate-300 ring-1 ring-slate-700">
              <p className="font-medium text-slate-100">Team:</p>
              <p className="mt-1 text-slate-300">
                Aadya · Olivia Rose Praveen · Keshav Jhalani
              </p>
            </div>
          </div>
        </header>

        <MainLayout
          left={
            <div className="space-y-6">
              <CodePanel
                sourceCode={sourceCode}
                highlightedLine={hoveredLine}
                selectedLines={selectedLines}
              />
              <ExecutionPanel />
            </div>
          }
          right={
            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 shadow-xl shadow-slate-950/20">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Compiler phase</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">Interactive phase explorer</h2>
                  </div>
                  <button
                    onClick={() => setExplainOpen((value) => !value)}
                    className="rounded-2xl bg-indigo-500/15 px-4 py-2 text-sm font-semibold text-indigo-200 ring-1 ring-indigo-500/30 transition hover:bg-indigo-500/25"
                  >
                    {explainOpen ? 'Hide Explanation' : 'Explain'}
                  </button>
                </div>
                <div className="mt-4 overflow-hidden rounded-3xl bg-slate-900/90 p-4 text-slate-300 ring-1 ring-slate-700">
                  <div className="flex gap-2 text-[10px] uppercase tracking-[0.35em] text-slate-500">
                    {tabs.map((tab, index) => (
                      <span key={tab.id} className={`flex-1 rounded-full border px-3 py-1 ${activeTab === tab.id ? 'border-indigo-500 bg-indigo-500/10 text-indigo-100' : 'border-slate-700 bg-slate-950/80'}`}>
                        {index === 0 ? 'Code' : tab.label}
                      </span>
                    ))}
                  </div>
                  {explainOpen && (
                    <div className="mt-4 rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-200 ring-1 ring-slate-700">
                      {explanations[activeTab]}
                    </div>
                  )}
                </div>
              </div>

              <TabsPanel activeTab={activeTab} tabs={tabs} onChange={setActiveTab} />
              <div className="fade-panel rounded-3xl border border-slate-800 bg-slate-950/90 p-5 shadow-2xl shadow-slate-950/20 transition-opacity duration-300">
                {sectionContent()}
              </div>
            </div>
          }
        />
      </div>
    </div>
  )
}

export default App
