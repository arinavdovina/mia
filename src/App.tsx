import Header from "./components/Header";
import GrammarBox from "./components/GrammarBox";
import TeacherNotes from "./components/TeacherNotes";
import SummaryBadge from "./components/SummaryBadge";

import Ex01 from "./exercises/Ex01GuidedDiscovery";
import Ex02 from "./exercises/Ex02Table";
import Ex03 from "./exercises/Ex03TwoOptions";
import Ex04 from "./exercises/Ex04Brackets";
import Ex05 from "./exercises/Ex05FillGap";
import Ex06 from "./exercises/Ex06ABCD";
import Ex07 from "./exercises/Ex07Matching";
import Ex08 from "./exercises/Ex08Rewrite";
import Ex09 from "./exercises/Ex09ErrorCorrection";
import Ex10 from "./exercises/Ex10OddOneOut";
import Ex11 from "./exercises/Ex11Rephrase";
import Ex12 from "./exercises/Ex12Reading";

// Skill section divider
function SectionDivider({ icon, title, color }: { icon: string; title: string; color: string }) {
  return (
    <div className={`flex items-center gap-3 my-8 ${color}`}>
      <span className="text-2xl">{icon}</span>
      <h2 className="text-lg font-extrabold tracking-wide uppercase">{title}</h2>
      <div className="flex-1 h-0.5 bg-current opacity-20 rounded-full" />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Decorative summer background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute top-10 right-10 text-8xl opacity-5">☀️</div>
        <div className="absolute bottom-20 left-5 text-7xl opacity-5">🌊</div>
        <div className="absolute top-1/2 right-5 text-6xl opacity-5">🏖️</div>
        <div className="absolute top-1/3 left-10 text-5xl opacity-5">✈️</div>
      </div>

      {/* Sticky progress bar */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-amber-100 shadow-sm px-4 py-2 flex items-center gap-4">
        <span className="text-sm font-bold text-amber-700 whitespace-nowrap flex items-center gap-1">
          <span>☀️</span> Comparative &amp; Superlative
        </span>
        <div className="flex gap-1 ml-auto flex-wrap">
          {["📐 Grammar", "📝 Vocabulary", "📖 Reading"].map((label) => (
            <span key={label} className="text-xs bg-amber-100 text-amber-700 font-semibold px-2 py-0.5 rounded-full">{label}</span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 py-8 relative">
        <Header />

        {/* ══════════════ GRAMMAR SECTION ══════════════ */}
        <SectionDivider icon="📐" title="Grammar Exercises" color="text-sky-600" />

        {/* Ex 1 — Guided Discovery */}
        <Ex01 />

        {/* Grammar Reference Box (placed before controlled practice) */}
        <GrammarBox />

        {/* Ex 2 — Table (comparative / superlative forms) */}
        <Ex02 />

        {/* Ex 3 — Two Options */}
        <Ex03 />

        {/* Ex 4 — Gaps with Brackets */}
        <Ex04 />

        {/* Ex 6 — ABCD Multiple Choice */}
        <Ex06 />

        {/* Ex 7 — Matching Halves */}
        <Ex07 />

        {/* Ex 8 — Rewrite */}
        <Ex08 />

        {/* Ex 9 — Error Correction */}
        <Ex09 />

        {/* ══════════════ VOCABULARY SECTION ══════════════ */}
        <SectionDivider icon="📝" title="Vocabulary Exercises" color="text-emerald-600" />

        {/* Ex 5 — Fill in the Gap (word list) */}
        <Ex05 />

        {/* Ex 10 — Odd One Out */}
        <Ex10 />

        {/* Ex 11 — Rephrase Using the Word Given */}
        <Ex11 />

        {/* ══════════════ READING SECTION ══════════════ */}
        <SectionDivider icon="📖" title="Reading Exercises" color="text-violet-600" />

        {/* Ex 12 — Reading passage + all reading sub-tasks */}
        <Ex12 />

        {/* Completion badge */}
        <SummaryBadge />

        {/* Teacher Notes */}
        <TeacherNotes />

        {/* Footer */}
        <footer className="mt-10 text-center text-xs text-slate-400 py-6 border-t border-slate-200">
          <p className="font-semibold text-slate-500">Comparative &amp; Superlative — Summer English Workbook</p>
          <p className="mt-1">CEFR A2 · Grade 5 · 60 minutes · Eclectic Methodology (PPP + CLT + Lexical Approach)</p>
          <p className="mt-1 text-slate-300">Interactive auto-check edition · All exercises cover one coherent theme: Summer Travel</p>
        </footer>
      </main>
    </div>
  );
}
