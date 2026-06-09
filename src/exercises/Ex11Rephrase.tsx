import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { ex11Items } from "../data/exercises";

export default function Ex11() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  return (
    <ExerciseWrapper
      number={11}
      title="Rephrase Using the Word Given"
      instruction="Rewrite each sentence using the word in CAPITALS. Do NOT change the word given. Keep the same meaning."
      timeMin={8}
      tag="✍️ CREATE (Bloom's)"
      tagColor="bg-indigo-500"
      skillBadge="VOCABULARY"
    >
      <div className="space-y-4">
        {ex11Items.map((item, i) => (
          <div key={i} className="rounded-xl border border-indigo-200 bg-white p-4">
            <p className="text-sm text-slate-700 mb-1">
              <span className="font-bold text-indigo-600 mr-2">{i + 1}.</span>
              {item.sentence}
            </p>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block bg-indigo-600 text-white text-xs font-extrabold px-3 py-1 rounded-full tracking-wider">
                {item.word}
              </span>
            </div>
            <textarea
              rows={2}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              placeholder={`Write your sentence using '${item.word}'…`}
              value={answers[i] ?? ""}
              onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
            />
            <button
              onClick={() => setRevealed({ ...revealed, [i]: true })}
              className="mt-2 text-xs rounded-lg bg-slate-100 border border-slate-300 px-3 py-1 text-slate-600 hover:bg-slate-200 transition"
            >
              Show Model Answer
            </button>
            {revealed[i] && (
              <div className="mt-2 rounded-lg bg-indigo-50 border border-indigo-200 px-3 py-2 text-sm">
                <span className="font-bold text-indigo-700">✅ Model: </span>
                <span className="text-slate-800">{item.answer}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </ExerciseWrapper>
  );
}
