import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex4Items } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

export default function Ex04() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const normalise = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

  const score = Object.entries(answers).filter(
    ([i, v]) => normalise(v) === normalise(ex4Items[Number(i)].answer)
  ).length;

  return (
    <ExerciseWrapper
      number={4}
      title="Open the Brackets — Write the Correct Form"
      instruction="Write the correct comparative or superlative form of the adjective in brackets. Use the Grammar Reference Box if needed."
      timeMin={6}
      skillBadge="GRAMMAR"
    >
      <div className="space-y-3">
        {ex4Items.map((item, i) => {
          const userAns = answers[i] ?? "";
          const ok = checked ? normalise(userAns) === normalise(item.answer) : null;

          // Split sentence at ___
          const parts = item.sentence.split("___");
          // Extract bracket text e.g. "(short)"
          const bracketMatch = item.sentence.match(/\(([^)]+)\)/);
          const bracketText = bracketMatch ? bracketMatch[0] : "";

          return (
            <div
              key={i}
              className={`rounded-xl border p-3 flex flex-col sm:flex-row sm:items-center gap-2 ${
                ok === null
                  ? "border-slate-200 bg-white"
                  : ok
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-red-300 bg-red-50"
              }`}
            >
              <span className="font-bold text-amber-600 text-sm">{i + 1}.</span>
              <span className="text-sm text-slate-700 flex-1">
                {parts[0].replace(bracketText, "")}
                <input
                  className={`inline-block mx-1 border-b-2 px-1 text-sm focus:outline-none bg-transparent w-36 text-center ${
                    ok === null
                      ? "border-amber-400"
                      : ok
                      ? "border-emerald-500 text-emerald-700 font-bold"
                      : "border-red-400 text-red-600"
                  }`}
                  value={userAns}
                  onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
                  disabled={checked}
                  placeholder="…"
                />
                {parts[1] && <span>{parts[1]}</span>}
              </span>
              <span className="text-xs text-slate-400 italic">{bracketText}</span>
              {checked && !ok && (
                <span className="text-xs font-bold text-emerald-700 ml-2 whitespace-nowrap">→ {item.answer}</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(answers).length < ex4Items.length}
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

      {checked && <ScoreBar correct={score} total={ex4Items.length} label="Open the Brackets" />}
    </ExerciseWrapper>
  );
}
