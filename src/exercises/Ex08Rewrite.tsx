import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex8Items } from "../data/exercises";

export default function Ex08() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  return (
    <ExerciseWrapper
      number={8}
      title="Rewrite the Sentence — Keep the Meaning"
      instruction="Rewrite each sentence so it has the same meaning. Use the hint to start. Then click 'Show Answer' to compare."
      timeMin={8}
      tag="🔍 ANALYSE (Bloom's)"
      tagColor="bg-purple-500"
      skillBadge="GRAMMAR"
    >
      <div className="space-y-4">
        {ex8Items.map((item, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-700 mb-1">
              <span className="font-bold text-amber-600 mr-2">{i + 1}.</span>
              {item.original}
            </p>
            <p className="text-xs text-slate-400 italic mb-2">Hint: <span className="text-amber-600 font-medium">{item.hint}</span></p>
            <textarea
              rows={2}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
              placeholder="Write your sentence here…"
              value={answers[i] ?? ""}
              onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
            />
            <div className="mt-2 flex items-center gap-3">
              <button
                onClick={() => setRevealed({ ...revealed, [i]: true })}
                className="text-xs rounded-lg bg-slate-100 border border-slate-300 px-3 py-1 text-slate-600 hover:bg-slate-200 transition"
              >
                Show Model Answer
              </button>
            </div>
            {revealed[i] && (
              <div className="mt-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm">
                <span className="font-bold text-emerald-700">✅ Model: </span>
                <span className="text-slate-800">{item.answer}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-purple-50 border border-purple-200 p-3 text-sm text-purple-800">
        <span className="font-bold">💡 Remember: </span>
        There may be more than one correct way to express the same meaning. Compare your sentence with the model and check: same meaning? correct grammar? natural English?
      </div>
    </ExerciseWrapper>
  );
}
