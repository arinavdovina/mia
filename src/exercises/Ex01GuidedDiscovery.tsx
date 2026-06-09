import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";

const highlighted = [
  { word: "smaller", correct: "comparative" },
  { word: "quieter", correct: "comparative" },
  { word: "more comfortable", correct: "comparative" },
  { word: "the most beautiful", correct: "superlative" },
  { word: "cleaner", correct: "comparative" },
  { word: "the best", correct: "superlative" },
];

const ccqs = [
  { q: "Are the highlighted words adjectives?", a: "Yes" },
  { q: "Do we use '-er / -est' for ALL the highlighted words?", a: "No — long adjectives use 'more / the most'." },
  { q: 'Does "the most beautiful" compare TWO things or MORE THAN TWO?', a: "More than two — superlatives rank within a whole group." },
];

export default function Ex01() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const score = Object.entries(answers).filter(
    ([i, v]) => v === highlighted[Number(i)].correct
  ).length;

  return (
    <ExerciseWrapper
      number={1}
      title="Guided Discovery — Spot the Pattern"
      instruction="Read the text below. Look at the highlighted words. Classify each one: write 'comparative' or 'superlative' in the box. Then answer the concept-check questions (CCQs)."
      timeMin={5}
      skillBadge="GRAMMAR"
    >
      {/* Text */}
      <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm leading-relaxed text-slate-800">
        <p className="font-bold text-amber-700 text-xs mb-2 uppercase tracking-wide">📖 Reading Passage</p>
        <p>
          Last summer, Maya went to two beach resorts with her family. Sunny Bay was{" "}
          <span className="font-bold text-orange-600 bg-orange-100 px-1 rounded">smaller</span> than Palm Coast, but it was also{" "}
          <span className="font-bold text-orange-600 bg-orange-100 px-1 rounded">quieter</span>. The hotel in Palm Coast was{" "}
          <span className="font-bold text-orange-600 bg-orange-100 px-1 rounded">more comfortable</span> than the one in Sunny Bay. However, Sunny Bay had{" "}
          <span className="font-bold text-orange-600 bg-orange-100 px-1 rounded">the most beautiful</span> sunsets of all. The sea in Palm Coast was{" "}
          <span className="font-bold text-orange-600 bg-orange-100 px-1 rounded">cleaner</span> than in Sunny Bay. Maya thinks Sunny Bay was{" "}
          <span className="font-bold text-orange-600 bg-orange-100 px-1 rounded">the best</span> holiday she has ever had!
        </p>
      </div>

      {/* Classification table */}
      <p className="font-semibold text-sm text-slate-700 mb-2">1a. Classify each highlighted word:</p>
      <div className="grid sm:grid-cols-2 gap-2 mb-5">
        {highlighted.map((item, i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <span className="font-bold text-orange-600 w-40 text-sm">{item.word}</span>
            <select
              className="flex-1 border border-slate-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              value={answers[i] ?? ""}
              onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
              disabled={checked}
            >
              <option value="">Choose…</option>
              <option value="comparative">comparative</option>
              <option value="superlative">superlative</option>
            </select>
            {checked && (
              <span className={answers[i] === item.correct ? "text-emerald-600 font-bold" : "text-red-500 font-bold"}>
                {answers[i] === item.correct ? "✓" : `✗ → ${item.correct}`}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* CCQs */}
      <p className="font-semibold text-sm text-slate-700 mb-2">1b. Concept Check Questions (CCQs):</p>
      <div className="space-y-2 mb-4">
        {ccqs.map((ccq, i) => (
          <div key={i} className="rounded-lg bg-sky-50 border border-sky-200 p-3 text-sm">
            <p className="font-medium text-sky-800">❓ {ccq.q}</p>
            {checked && <p className="mt-1 text-emerald-700 font-semibold">✅ {ccq.a}</p>}
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(answers).length < highlighted.length}
          className="rounded-xl bg-amber-500 px-5 py-2 text-white font-bold text-sm hover:bg-amber-600 disabled:opacity-40 transition"
        >
          Check Answers
        </button>
        <button
          onClick={() => { setAnswers({}); setChecked(false); }}
          className="rounded-xl bg-slate-200 px-5 py-2 text-slate-700 font-bold text-sm hover:bg-slate-300 transition"
        >
          Reset
        </button>
      </div>

      {checked && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm">
          <span className="font-bold text-emerald-700">Score: {score} / {highlighted.length}</span>
          {score === highlighted.length ? " 🏆 Excellent!" : score >= 4 ? " 🌟 Well done!" : " 💪 Review the grammar box below!"}
        </div>
      )}
    </ExerciseWrapper>
  );
}
