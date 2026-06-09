export default function SummaryBadge() {
  return (
    <div className="mt-8 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 p-1 shadow-xl shadow-orange-200">
      <div className="rounded-[20px] bg-white p-6 text-center">
        <div className="text-5xl mb-3">🏆</div>
        <h2 className="text-2xl font-extrabold text-slate-800 mb-1">Well done!</h2>
        <p className="text-slate-600 text-sm mb-4">You have completed the <strong>Comparative &amp; Superlative</strong> Summer Workbook.</p>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Grammar", icon: "📐", color: "bg-sky-50 border-sky-200 text-sky-700" },
            { label: "Vocabulary", icon: "📝", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
            { label: "Reading", icon: "📖", color: "bg-violet-50 border-violet-200 text-violet-700" },
          ].map((item) => (
            <div key={item.label} className={`rounded-xl border px-3 py-3 ${item.color}`}>
              <div className="text-2xl">{item.icon}</div>
              <div className="text-xs font-bold mt-1">{item.label}</div>
              <div className="text-xs opacity-70">Completed ✓</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800">
          <p className="font-bold mb-1">🎯 Structures practised:</p>
          <p className="text-xs">comparative (-er / more), superlative (the -est / the most), (not) as … as, irregular forms (good/better/best · bad/worse/worst)</p>
        </div>
      </div>
    </div>
  );
}
