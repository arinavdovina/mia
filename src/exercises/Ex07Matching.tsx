import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex7ColA, ex7ColB, ex7Answers } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

export default function Ex07() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const score = Object.entries(answers).filter(([i, v]) => {
    const colBIdx = ex7ColA.findIndex((_, idx) => idx === Number(i));
    const correctBIdx = ex7Answers[colBIdx];
    return Number(v) === correctBIdx;
  }).length;

  return (
    <ExerciseWrapper
      number={7}
      title="Match the Halves"
      instruction="Match each sentence beginning in Column A with the correct ending in Column B. Write the letter of the ending in the box."
      timeMin={6}
      skillBadge="GRAMMAR"
    >
      <div className="grid md:grid-cols-2 gap-6">
        {/* Column A */}
        <div>
          <p className="font-bold text-sm text-amber-700 mb-3 uppercase tracking-wide">Column A — Beginnings</p>
          <div className="space-y-2">
            {ex7ColA.map((beginning, i) => {
              const selected = answers[i] !== undefined ? Number(answers[i]) : null;
              const ok = checked ? selected === ex7Answers[i] : null;
              return (
                <div
                  key={i}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-sm ${
                    ok === null
                      ? "border-slate-200 bg-white"
                      : ok
                      ? "border-emerald-300 bg-emerald-50"
                      : "border-red-200 bg-red-50"
                  }`}
                >
                  <span className="font-bold text-amber-600 w-5">{i + 1}.</span>
                  <span className="flex-1 text-slate-700">{beginning}</span>
                  <select
                    className={`border rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                      ok === null
                        ? "border-slate-300"
                        : ok
                        ? "border-emerald-400 bg-emerald-50"
                        : "border-red-400 bg-red-50"
                    }`}
                    value={answers[i] ?? ""}
                    onChange={(e) => !checked && setAnswers({ ...answers, [i]: e.target.value })}
                    disabled={checked}
                  >
                    <option value="">—</option>
                    {ex7ColB.map((_, bi) => (
                      <option key={bi} value={bi}>{String.fromCharCode(65 + bi)}</option>
                    ))}
                  </select>
                  {checked && !ok && (
                    <span className="text-xs text-emerald-700 font-bold">{String.fromCharCode(65 + ex7Answers[i])}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Column B */}
        <div>
          <p className="font-bold text-sm text-amber-700 mb-3 uppercase tracking-wide">Column B — Endings</p>
          <div className="space-y-2">
            {ex7ColB.map((ending, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-amber-50 p-3 text-sm">
                <span className="font-bold text-amber-600 w-5">{String.fromCharCode(65 + i)}.</span>
                <span className="text-slate-700">{ending}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(answers).length < ex7ColA.length}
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

      {checked && <ScoreBar correct={score} total={ex7ColA.length} label="Matching Halves" />}
    </ExerciseWrapper>
  );
}
