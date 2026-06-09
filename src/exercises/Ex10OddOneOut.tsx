import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex10Groups } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

export default function Ex10() {
  const [selectedWord, setSelectedWord] = useState<Record<number, string>>({});
  const [justification, setJustification] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const score = Object.entries(selectedWord).filter(
    ([i, v]) => v === ex10Groups[Number(i)].oddOne
  ).length;

  return (
    <ExerciseWrapper
      number={10}
      title="Odd One Out — Identify & Justify"
      instruction="Circle the word that does NOT belong to the group. Then write one sentence explaining your choice."
      timeMin={8}
      tag="🧠 EVALUATE (Bloom's)"
      tagColor="bg-purple-600"
      skillBadge="VOCABULARY"
    >
      <div className="space-y-5">
        {ex10Groups.map((group, i) => (
          <div key={i} className="rounded-xl border border-emerald-200 bg-white p-4">
            <p className="font-bold text-sm text-emerald-700 mb-2">{i + 1}.</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {group.words.map((word) => {
                const isSelected = selectedWord[i] === word;
                const isOdd = word === group.oddOne;
                return (
                  <button
                    key={word}
                    onClick={() => !checked && setSelectedWord({ ...selectedWord, [i]: word })}
                    disabled={checked}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold border-2 transition
                      ${
                        checked
                          ? isOdd
                            ? "border-emerald-500 bg-emerald-100 text-emerald-800 ring-2 ring-emerald-300"
                            : isSelected && !isOdd
                            ? "border-red-400 bg-red-100 text-red-700 line-through"
                            : "border-slate-200 bg-white text-slate-500"
                          : isSelected
                          ? "border-emerald-500 bg-emerald-100 text-emerald-800"
                          : "border-slate-300 bg-white text-slate-700 hover:border-emerald-400"
                      }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
            <textarea
              rows={2}
              placeholder="Write your reason here… e.g. 'The word … is different because …'"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 resize-none"
              value={justification[i] ?? ""}
              onChange={(e) => setJustification({ ...justification, [i]: e.target.value })}
            />
            {checked && (
              <div className="mt-2 rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-xs text-emerald-800">
                <span className="font-bold">✅ Odd one out: </span><span className="font-semibold">{group.oddOne}</span>
                <br />
                <span className="font-bold">Model reason: </span>{group.reason}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setChecked(true)}
          disabled={checked || Object.keys(selectedWord).length < ex10Groups.length}
          className="rounded-xl bg-emerald-500 px-5 py-2 text-white font-bold text-sm hover:bg-emerald-600 disabled:opacity-40 transition"
        >
          Check Answers
        </button>
        <button
          onClick={() => { setSelectedWord({}); setJustification({}); setChecked(false); }}
          className="rounded-xl bg-slate-200 px-5 py-2 text-slate-700 font-bold text-sm hover:bg-slate-300 transition"
        >
          Reset
        </button>
      </div>

      {checked && <ScoreBar correct={score} total={ex10Groups.length} label="Odd One Out" />}
    </ExerciseWrapper>
  );
}
