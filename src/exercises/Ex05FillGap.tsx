import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex5WordList, ex5Answers } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

const sentences = [
  "Every summer, millions of tourists visit the Mediterranean coast. It is one of [1] destinations in the world.",
  "The sea is [2] than in the north of Europe — perfect for swimming!",
  "Some people say the beaches here are [3] they have ever seen.",
  "Smaller villages are often [4] than the big tourist towns.",
  "The weather in July is [5] than in June — sometimes over 35 degrees.",
  "For families, a seaside holiday can be much [6] than staying in a city.",
  "Greece is [7] of all Mediterranean countries.",
  "Many of the local buildings are [8] than the ones back home.",
];

const gapLabels = ["[1]", "[2]", "[3]", "[4]", "[5]", "[6]", "[7]", "[8]"];

export default function Ex05() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const normalise = (s: string) => s.trim().toLowerCase();
  const score = Object.entries(answers).filter(
    ([i, v]) => normalise(v) === normalise(ex5Answers[Number(i)])
  ).length;

  const usedWords = Object.values(answers);

  return (
    <ExerciseWrapper
      number={5}
      title="Fill in the Gaps — Word List"
      instruction="Choose the correct word from the word box below to fill each gap [1]–[8]. Each word is used only once."
      timeMin={6}
      skillBadge="VOCABULARY"
    >
      {/* Word box */}
      <div className="mb-4 rounded-xl bg-violet-50 border border-violet-200 p-3">
        <p className="text-xs font-bold text-violet-700 mb-2 uppercase tracking-wide">📦 Word Box</p>
        <div className="flex flex-wrap gap-2">
          {ex5WordList.map((word) => {
            const used = usedWords.includes(word);
            return (
              <span
                key={word}
                className={`rounded-full px-3 py-1 text-sm font-semibold border-2 transition ${
                  used && !checked
                    ? "border-violet-300 bg-violet-100 text-violet-500 line-through"
                    : checked && usedWords.includes(word)
                    ? "border-violet-300 bg-violet-50 text-violet-600"
                    : "border-violet-400 bg-white text-violet-700"
                }`}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>

      {/* Sentences */}
      <div className="space-y-3">
        {sentences.map((sentence, i) => {
          const gapLabel = gapLabels[i];
          const userAns = answers[i] ?? "";
          const ok = checked ? normalise(userAns) === normalise(ex5Answers[i]) : null;
          const parts = sentence.split(gapLabel);

          return (
            <div
              key={i}
              className={`rounded-xl border p-3 text-sm ${
                ok === null
                  ? "border-slate-200 bg-white"
                  : ok
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-red-300 bg-red-50"
              }`}
            >
              <span className="font-bold text-violet-600 mr-2">{i + 1}.</span>
              {parts[0]}
              <select
                className={`inline-block mx-1 border-b-2 rounded px-2 py-0.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-violet-400 ${
                  ok === null
                    ? "border-violet-400"
                    : ok
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 font-bold"
                    : "border-red-400 bg-red-50 text-red-700"
                }`}
                value={userAns}
                onChange={(e) => {
                  if (!checked) setAnswers({ ...answers, [i]: e.target.value });
                }}
                disabled={checked}
              >
                <option value="">choose…</option>
                {ex5WordList.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
              {parts[1]}
              {checked && !ok && (
                <span className="ml-2 text-xs font-bold text-emerald-700">→ {ex5Answers[i]}</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(answers).length < sentences.length}
          className="rounded-xl bg-violet-500 px-5 py-2 text-white font-bold text-sm hover:bg-violet-600 disabled:opacity-40 transition"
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

      {checked && <ScoreBar correct={score} total={sentences.length} label="Fill in the Gaps" />}
    </ExerciseWrapper>
  );
}
