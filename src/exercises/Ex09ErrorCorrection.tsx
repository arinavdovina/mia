import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex9Items } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

export default function Ex09() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const normalise = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");
  const score = Object.entries(answers).filter(([i, v]) =>
    normalise(v) === normalise(ex9Items[Number(i)].correction)
  ).length;

  return (
    <ExerciseWrapper
      number={9}
      title="Error Correction — Find & Fix the Mistake"
      instruction="Each sentence has ONE mistake. Find the wrong word or phrase, cross it out, and write the correct form in the box."
      timeMin={7}
      skillBadge="GRAMMAR"
    >
      <div className="space-y-3">
        {ex9Items.map((item, i) => {
          const userAns = answers[i] ?? "";
          const ok = checked ? normalise(userAns) === normalise(item.correction) : null;
          // Highlight the error in the sentence
          const parts = item.sentence.split(item.error);

          return (
            <div
              key={i}
              className={`rounded-xl border p-3 ${
                ok === null
                  ? "border-slate-200 bg-white"
                  : ok
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-red-200 bg-red-50"
              }`}
            >
              <p className="text-sm text-slate-700 mb-2">
                <span className="font-bold text-red-500 mr-2">{i + 1}.</span>
                {parts[0]}
                <span className="bg-red-100 text-red-700 line-through font-semibold px-1 rounded">{item.error}</span>
                {parts[1]}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-500 font-medium">Correction:</span>
                <input
                  className={`border-b-2 px-2 py-0.5 text-sm focus:outline-none bg-transparent w-40 ${
                    ok === null
                      ? "border-amber-400"
                      : ok
                      ? "border-emerald-500 text-emerald-700 font-bold"
                      : "border-red-400 text-red-600"
                  }`}
                  value={userAns}
                  onChange={(e) => !checked && setAnswers({ ...answers, [i]: e.target.value })}
                  disabled={checked}
                  placeholder="correct form…"
                />
                {checked && !ok && (
                  <span className="text-xs font-bold text-emerald-700">→ {item.correction}</span>
                )}
                {checked && ok && <span className="text-emerald-600 font-bold text-sm">✓</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(answers).length < ex9Items.length}
          className="rounded-xl bg-red-500 px-5 py-2 text-white font-bold text-sm hover:bg-red-600 disabled:opacity-40 transition"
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

      {checked && <ScoreBar correct={score} total={ex9Items.length} label="Error Correction" />}
    </ExerciseWrapper>
  );
}
