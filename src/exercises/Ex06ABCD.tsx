import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex6Items } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

export default function Ex06() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const score = Object.entries(answers).filter(
    ([i, v]) => v === ex6Items[Number(i)].answer
  ).length;

  return (
    <ExerciseWrapper
      number={6}
      title="Multiple-Choice Cloze (A B C D)"
      instruction="Choose the best option (A, B, C or D) to complete each sentence. Only one answer is correct."
      timeMin={7}
      skillBadge="GRAMMAR"
    >
      <div className="space-y-4">
        {ex6Items.map((item, i) => {
          const selected = answers[i];
          const parts = item.sentence.split("___");
          return (
            <div
              key={i}
              className={`rounded-xl border p-4 ${
                checked
                  ? selected === item.answer
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-red-200 bg-red-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <p className="text-sm text-slate-700 mb-3">
                <span className="font-bold text-amber-600 mr-2">{i + 1}.</span>
                {parts[0]}
                <span className="inline-block border-b-2 border-dashed border-amber-400 min-w-[80px] mx-1 text-center text-emerald-700 font-bold">
                  {checked ? item.options.find((o) => o.startsWith(item.answer)) ?? "" : selected ? item.options.find((o) => o.startsWith(selected)) ?? "" : ""}
                </span>
                {parts[1]}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {item.options.map((opt) => {
                  const letter = opt[0]; // "A", "B", "C", "D"
                  const isCorrect = letter === item.answer;
                  const isSelected = selected === letter;
                  return (
                    <button
                      key={opt}
                      onClick={() => !checked && setAnswers({ ...answers, [i]: letter })}
                      disabled={checked}
                      className={`rounded-lg px-3 py-2 text-sm font-semibold border-2 text-left transition
                        ${
                          checked
                            ? isCorrect
                              ? "border-emerald-500 bg-emerald-100 text-emerald-800"
                              : isSelected && !isCorrect
                              ? "border-red-400 bg-red-100 text-red-700"
                              : "border-slate-200 bg-white text-slate-500"
                            : isSelected
                            ? "border-amber-500 bg-amber-100 text-amber-800"
                            : "border-slate-300 bg-white text-slate-700 hover:border-amber-400"
                        }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(answers).length < ex6Items.length}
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

      {checked && <ScoreBar correct={score} total={ex6Items.length} label="Multiple-Choice Cloze" />}
    </ExerciseWrapper>
  );
}
