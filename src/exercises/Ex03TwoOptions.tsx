import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex3Items } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

export default function Ex03() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const score = Object.entries(answers).filter(
    ([i, v]) => v === ex3Items[Number(i)].answer
  ).length;

  return (
    <ExerciseWrapper
      number={3}
      title="Two Options — Circle the Correct Form"
      instruction="Read each sentence. Circle the correct option (A or B). Only one answer is correct."
      timeMin={5}
      skillBadge="GRAMMAR"
    >
      <div className="space-y-3">
        {ex3Items.map((item, i) => {
          const userAns = answers[i];
          return (
            <div
              key={i}
              className={`rounded-xl border p-3 ${
                checked
                  ? userAns === item.answer
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-red-300 bg-red-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <p className="text-sm text-slate-700 mb-2">
                <span className="font-bold text-amber-600 mr-2">{i + 1}.</span>
                {item.sentence.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j === 0 && (
                      <span className="inline-block w-24 border-b-2 border-dashed border-amber-400 mx-1" />
                    )}
                  </span>
                ))}
              </p>
              <div className="flex gap-3 flex-wrap">
                {item.options.map((opt) => {
                  const selected = userAns === opt;
                  const isCorrectOpt = opt === item.answer;
                  return (
                    <button
                      key={opt}
                      onClick={() => !checked && setAnswers({ ...answers, [i]: opt })}
                      className={`rounded-full px-4 py-1 text-sm font-semibold border-2 transition
                        ${
                          checked
                            ? isCorrectOpt
                              ? "border-emerald-500 bg-emerald-100 text-emerald-800"
                              : selected && !isCorrectOpt
                              ? "border-red-400 bg-red-100 text-red-700 line-through"
                              : "border-slate-200 bg-white text-slate-500"
                            : selected
                            ? "border-amber-500 bg-amber-100 text-amber-800"
                            : "border-slate-300 bg-white text-slate-700 hover:border-amber-400"
                        }`}
                      disabled={checked}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {checked && userAns !== item.answer && (
                <p className="text-xs text-emerald-700 mt-1 font-semibold">✅ Correct: {item.answer}</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(answers).length < ex3Items.length}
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

      {checked && <ScoreBar correct={score} total={ex3Items.length} label="Two Options" />}
    </ExerciseWrapper>
  );
}
