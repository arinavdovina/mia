import { learningObjectives } from "../data/exercises";

export default function Header() {
  return (
    <header className="mb-8">
      {/* Top bar */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 p-1 shadow-xl shadow-orange-200">
        <div className="rounded-[20px] bg-white px-6 py-6">
          {/* Title row */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-3xl">☀️</span>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">Summer English • Grade 5 • A2</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 leading-tight">
                Comparative &amp; Superlative
              </h1>
              <p className="text-slate-500 text-sm mt-1 font-medium">A 60-minute interactive workbook</p>
            </div>
            {/* Stats */}
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { icon: "📚", label: "12 Exercises" },
                { icon: "⏱", label: "60 min" },
                { icon: "🎯", label: "CEFR A2" },
                { icon: "🌍", label: "Topic: Travel" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-1 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5">
                  <span>{s.icon}</span>
                  <span className="font-semibold text-amber-800">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skill badges */}
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { label: "GRAMMAR", color: "bg-sky-500", icon: "📐" },
              { label: "VOCABULARY", color: "bg-emerald-500", icon: "📝" },
              { label: "READING", color: "bg-violet-500", icon: "📖" },
            ].map((b) => (
              <span key={b.label} className={`${b.color} text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow`}>
                <span>{b.icon}</span> {b.label}
              </span>
            ))}
          </div>

          {/* Learning Objectives */}
          <div className="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-4">
            <p className="text-xs font-bold text-amber-700 uppercase tracking-widest mb-3">🎯 Learning Objectives — By the end of this lesson I will be able to…</p>
            <div className="space-y-2">
              {learningObjectives.map((obj, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-amber-500 font-extrabold text-lg leading-none">✦</span>
                  <div>
                    <span className="text-slate-800 text-sm">{obj.text}</span>
                    <span className="ml-2 text-xs text-amber-600 font-semibold bg-amber-100 px-2 py-0.5 rounded-full">{obj.bloom}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
