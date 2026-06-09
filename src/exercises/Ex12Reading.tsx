import { useState } from "react";
import ExerciseWrapper from "../components/ExerciseWrapper";
import { readingText, ex12TrueFalse, ex12VocabContext, dialogue } from "../data/exercises";
import ScoreBar from "../components/ScoreBar";

type TFAnswer = "True" | "False" | "Not Given";

export default function Ex12() {
  const [tfAnswers, setTfAnswers] = useState<Record<number, TFAnswer>>({});
  const [tfChecked, setTfChecked] = useState(false);

  const [vocabAnswers, setVocabAnswers] = useState<Record<number, string>>({});
  const [vocabChecked, setVocabChecked] = useState(false);

  const [opinion, setOpinion] = useState("");

  const tfScore = Object.entries(tfAnswers).filter(
    ([i, v]) => v === ex12TrueFalse[Number(i)].answer
  ).length;

  const vocabScore = Object.entries(vocabAnswers).filter(
    ([i, v]) => v === ex12VocabContext[Number(i)].answer
  ).length;

  return (
    <div className="space-y-6">
      {/* Reading Text */}
      <section className="rounded-2xl border-2 border-violet-200 bg-white shadow overflow-hidden">
        <div className="flex items-center gap-3 bg-gradient-to-r from-violet-500 to-purple-600 px-5 py-3">
          <span className="text-2xl">📰</span>
          <div>
            <h2 className="text-white font-extrabold text-base">{readingText.title}</h2>
            <p className="text-violet-200 text-xs">{readingText.source}</p>
          </div>
          <span className="ml-auto text-white/80 text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">📖 READING</span>
        </div>
        <div className="p-5">
          <div className="bg-violet-50 rounded-xl border border-violet-200 p-5 font-serif text-sm leading-7 text-slate-800">
            {readingText.body.map((line) =>
              line.text === "" ? (
                <br key={line.line} />
              ) : (
                <p key={line.line} className="flex gap-2">
                  <span className="text-violet-300 text-xs font-mono select-none w-4 shrink-0 mt-1">{line.line}</span>
                  <span>{line.text}</span>
                </p>
              )
            )}
          </div>
        </div>
      </section>

      {/* Pre-reading schema */}
      <ExerciseWrapper
        number="12a"
        title="Pre-reading Schema Activation"
        instruction="Before reading, look at the title. Predict: which THREE things will the text mention? Tick your predictions, then read to check."
        timeMin={2}
        skillBadge="READING"
      >
        <div className="grid sm:grid-cols-2 gap-2 text-sm">
          {[
            "Mediterranean beaches",
            "Hotel prices in Tokyo",
            "South-East Asia",
            "English grammar rules",
            "The Caribbean islands",
            "Camping vs hotels",
          ].map((item) => (
            <label key={item} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 cursor-pointer hover:bg-amber-50 hover:border-amber-300 transition">
              <input type="checkbox" className="accent-amber-500 w-4 h-4" />
              <span>{item}</span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500 italic">Now read the text and check your predictions. ✅ Correct ones: Mediterranean beaches, South-East Asia, The Caribbean islands, Camping vs hotels.</p>
      </ExerciseWrapper>

      {/* Skimming for Gist */}
      <ExerciseWrapper
        number="12b"
        title="Skimming for Gist — One-Sentence Summary"
        instruction="Read the whole text in 90 seconds. Then write one sentence to describe the main idea. Click 'Show Model' to compare."
        timeMin={3}
        skillBadge="READING"
      >
        <textarea
          rows={2}
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"
          placeholder="The text is about…"
          value={opinion}
          onChange={(e) => setOpinion(e.target.value)}
        />
        <details className="mt-2">
          <summary className="text-xs text-slate-500 cursor-pointer hover:text-violet-600">Show Model Summary</summary>
          <div className="mt-2 rounded-lg bg-violet-50 border border-violet-200 p-2 text-xs text-violet-800">
            ✅ Model: <em>"The text compares three popular summer holiday destinations and explains the advantages and disadvantages of each."</em>
          </div>
        </details>
      </ExerciseWrapper>

      {/* True / False / Not Given */}
      <ExerciseWrapper
        number="12c"
        title="True / False / Not Given"
        instruction="Read each statement. Decide if it is True (T), False (F), or Not Given (NG) based on the text. Write the line number as evidence."
        timeMin={8}
        skillBadge="READING"
      >
        <div className="space-y-3">
          {ex12TrueFalse.map((item, i) => {
            const selected = tfAnswers[i];
            const ok = tfChecked ? selected === item.answer : null;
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
                  <span className="font-bold text-violet-600 mr-2">{i + 1}.</span>
                  {item.statement}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {(["True", "False", "Not Given"] as TFAnswer[]).map((opt) => {
                    const isSelected = selected === opt;
                    const isCorrect = opt === item.answer;
                    return (
                      <button
                        key={opt}
                        onClick={() => !tfChecked && setTfAnswers({ ...tfAnswers, [i]: opt })}
                        disabled={tfChecked}
                        className={`rounded-full px-4 py-1 text-xs font-bold border-2 transition
                          ${
                            tfChecked
                              ? isCorrect
                                ? "border-emerald-500 bg-emerald-100 text-emerald-800"
                                : isSelected && !isCorrect
                                ? "border-red-400 bg-red-100 text-red-700"
                                : "border-slate-200 bg-white text-slate-400"
                              : isSelected
                              ? "border-violet-500 bg-violet-100 text-violet-800"
                              : "border-slate-300 bg-white text-slate-600 hover:border-violet-400"
                          }`}
                      >
                        {opt === "Not Given" ? "Not Given" : opt}
                      </button>
                    );
                  })}
                  <span className="text-xs text-slate-400 self-center ml-1">Line(s): {item.lineHint}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-3 mt-4">
          <button
            onClick={() => setTfChecked(true)}
            disabled={tfChecked || Object.keys(tfAnswers).length < ex12TrueFalse.length}
            className="rounded-xl bg-violet-500 px-5 py-2 text-white font-bold text-sm hover:bg-violet-600 disabled:opacity-40 transition"
          >
            Check Answers
          </button>
          <button
            onClick={() => { setTfAnswers({}); setTfChecked(false); }}
            className="rounded-xl bg-slate-200 px-5 py-2 text-slate-700 font-bold text-sm hover:bg-slate-300 transition"
          >
            Reset
          </button>
        </div>
        {tfChecked && <ScoreBar correct={tfScore} total={ex12TrueFalse.length} label="True / False / Not Given" />}
      </ExerciseWrapper>

      {/* Vocabulary from Context */}
      <ExerciseWrapper
        number="12d"
        title="Vocabulary from Context — Infer the Meaning"
        instruction="Look at each highlighted word from the text and its line number. Choose the best meaning based on the context."
        timeMin={5}
        skillBadge="READING"
      >
        <div className="space-y-4">
          {ex12VocabContext.map((item, i) => {
            const selected = vocabAnswers[i];
            const ok = vocabChecked ? selected === item.answer : null;
            return (
              <div key={i} className={`rounded-xl border p-4 ${ok === null ? "border-slate-200 bg-white" : ok ? "border-emerald-300 bg-emerald-50" : "border-red-200 bg-red-50"}`}>
                <p className="text-sm font-bold text-violet-700 mb-2">
                  "<span className="bg-yellow-200 px-1 rounded">{item.word}</span>"
                  <span className="ml-2 text-xs text-slate-400 font-normal">(line {item.line})</span>
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {item.options.map((opt) => {
                    const isSelected = selected === opt;
                    const isCorrect = opt === item.answer;
                    return (
                      <button
                        key={opt}
                        onClick={() => !vocabChecked && setVocabAnswers({ ...vocabAnswers, [i]: opt })}
                        disabled={vocabChecked}
                        className={`rounded-lg px-3 py-2 text-sm text-left border-2 transition
                          ${
                            vocabChecked
                              ? isCorrect
                                ? "border-emerald-500 bg-emerald-100 text-emerald-800 font-bold"
                                : isSelected && !isCorrect
                                ? "border-red-400 bg-red-100 text-red-700"
                                : "border-slate-200 bg-white text-slate-500"
                              : isSelected
                              ? "border-violet-500 bg-violet-100 text-violet-800"
                              : "border-slate-300 bg-white text-slate-700 hover:border-violet-400"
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
            onClick={() => setVocabChecked(true)}
            disabled={vocabChecked || Object.keys(vocabAnswers).length < ex12VocabContext.length}
            className="rounded-xl bg-violet-500 px-5 py-2 text-white font-bold text-sm hover:bg-violet-600 disabled:opacity-40 transition"
          >
            Check Answers
          </button>
          <button
            onClick={() => { setVocabAnswers({}); setVocabChecked(false); }}
            className="rounded-xl bg-slate-200 px-5 py-2 text-slate-700 font-bold text-sm hover:bg-slate-300 transition"
          >
            Reset
          </button>
        </div>
        {vocabChecked && <ScoreBar correct={vocabScore} total={ex12VocabContext.length} label="Vocabulary from Context" />}
      </ExerciseWrapper>

      {/* Dialogue */}
      <ExerciseWrapper
        number="12e"
        title="Read & Analyse — Summer Holiday Dialogue"
        instruction="Read the dialogue between Leo and Mia. Underline all comparative and superlative adjectives. Then write your own version comparing two places you know."
        timeMin={8}
        tag="✍️ CREATE (Bloom's)"
        tagColor="bg-indigo-500"
        skillBadge="READING"
      >
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 mb-4 space-y-2 text-sm">
          {dialogue.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span
                className={`font-bold shrink-0 w-10 text-right ${
                  line.speaker === "Leo" ? "text-sky-600" : "text-pink-600"
                }`}
              >
                {line.speaker}:
              </span>
              <span className="text-slate-700">{line.text}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
          <p className="font-bold text-sm text-amber-800 mb-2">✍️ Your turn! Write your own dialogue (6–8 lines) comparing two places you know. Use at least 4 comparatives or superlatives.</p>
          <textarea
            rows={6}
            className="w-full rounded-xl border border-amber-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none bg-white"
            placeholder="A: Have you ever been to…?&#10;B: Yes! It's more… than…&#10;A: Really? I think… is the most…"
          />
        </div>
      </ExerciseWrapper>

      {/* Post-reading opinion */}
      <ExerciseWrapper
        number="12f"
        title="Post-Reading Opinion — Your Summer Dream"
        instruction="Answer the question in 3–5 sentences. Use comparatives and superlatives in your answer."
        timeMin={5}
        tag="🌟 EVALUATE (Bloom's)"
        tagColor="bg-orange-500"
        skillBadge="READING"
      >
        <p className="text-sm text-slate-700 font-medium mb-3">
          💬 "Which destination from the text would you most like to visit — the Mediterranean, South-East Asia, or the Caribbean? Why? Compare it with one other place."
        </p>
        <textarea
          rows={4}
          className="w-full rounded-xl border border-orange-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
          placeholder="I would most like to visit… because it is the most… It is also… than… I think…"
        />
        <div className="mt-3 rounded-lg bg-orange-50 border border-orange-200 p-3 text-xs text-orange-800">
          <span className="font-bold">💡 Model answer: </span>
          "I would most like to visit the Caribbean because it sounds the most beautiful. The water is clearer than in the Mediterranean, and the sand is whiter. I also think it is more exciting than staying in Europe. However, it is the most expensive of the three, so the Mediterranean might be a better choice for my family."
        </div>
      </ExerciseWrapper>
    </div>
  );
}
