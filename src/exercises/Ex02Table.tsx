import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex2Adjectives } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

export default function Ex02() {
  type CellKey = `${number}-${"comp" | "sup"}`;
  const [answers, setAnswers] = useState<Record<CellKey, string>>({});
  const [checked, setChecked] = useState(false);

  const setVal = (key: CellKey, val: string) =>
    setAnswers((prev) => ({ ...prev, [key]: val }));

  const isCorrect = (key: CellKey, expected: string) => {
    const a = (answers[key] ?? "").trim().toLowerCase();
    return a === expected.toLowerCase();
  };

  let score = 0;
  ex2Adjectives.forEach((row, i) => {
    if (isCorrect(`${i}-comp`, row.comparative)) score++;
    if (isCorrect(`${i}-sup`, row.superlative)) score++;
  });

  return (
    <ExerciseWrapper
      number={2}
      title="Write the Comparative and Superlative Forms"
      instruction="Complete the table. Write the comparative and superlative forms of each adjective. Use the Grammar Reference Box to help you."
      timeMin={8}
      skillBadge="GRAMMAR"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-amber-100">
              <th className="border border-amber-200 px-3 py-2 text-left text-amber-800 w-1/3">Adjective</th>
              <th className="border border-amber-200 px-3 py-2 text-left text-amber-800 w-1/3">Comparative</th>
              <th className="border border-amber-200 px-3 py-2 text-left text-amber-800 w-1/3">Superlative</th>
            </tr>
          </thead>
          <tbody>
            {ex2Adjectives.map((row, i) => {
              const compKey: CellKey = `${i}-comp`;
              const supKey: CellKey = `${i}-sup`;
              const compOk = checked ? isCorrect(compKey, row.comparative) : null;
              const supOk = checked ? isCorrect(supKey, row.superlative) : null;
              return (
                <tr key={row.base} className="even:bg-amber-50">
                  <td className="border border-amber-200 px-3 py-2 font-semibold text-slate-700">{row.base}</td>
                  <td className="border border-amber-200 px-2 py-1">
                    <div className="flex items-center gap-1">
                      <input
                        className={`w-full rounded-lg border px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                          compOk === null ? "border-slate-300" : compOk ? "border-emerald-400 bg-emerald-50" : "border-red-400 bg-red-50"
                        }`}
                        value={answers[compKey] ?? ""}
                        onChange={(e) => setVal(compKey, e.target.value)}
                        disabled={checked}
                        placeholder="…"
                      />
                      {checked && !compOk && (
                        <span className="text-xs text-emerald-700 whitespace-nowrap font-semibold">{row.comparative}</span>
                      )}
                    </div>
                  </td>
                  <td className="border border-amber-200 px-2 py-1">
                    <div className="flex items-center gap-1">
                      <input
                        className={`w-full rounded-lg border px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                          supOk === null ? "border-slate-300" : supOk ? "border-emerald-400 bg-emerald-50" : "border-red-400 bg-red-50"
                        }`}
                        value={answers[supKey] ?? ""}
                        onChange={(e) => setVal(supKey, e.target.value)}
                        disabled={checked}
                        placeholder="…"
                      />
                      {checked && !supOk && (
                        <span className="text-xs text-emerald-700 whitespace-nowrap font-semibold">{row.superlative}</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked}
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

      {checked && <ScoreBar correct={score} total={ex2Adjectives.length * 2} label="Comparative & Superlative Table" />}
    </ExerciseWrapper>
  );
}
