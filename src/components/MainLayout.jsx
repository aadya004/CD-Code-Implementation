export default function MainLayout({ left, right }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[42%_58%]">
      <div className="rounded-3xl border border-slate-800 bg-panel/95 p-5 shadow-2xl shadow-slate-950/20">
        {left}
      </div>
      <div>{right}</div>
    </div>
  )
}
