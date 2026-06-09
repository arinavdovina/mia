import { useState } from "react";

export default function TeacherNotes() {
  const [open, setOpen] = useState(false);

  const notes = [
    {
      icon: "⏱",
      title: "Timing",
      text: "Ex 1–2 (13 min) PPP Presentation; Ex 3–7 (32 min) Controlled & semi-controlled practice; Ex 8–9 (15 min) Production & error awareness; Ex 10–12 (25 min) Vocabulary & Reading. Adjust ex 8 & 11 for speed of class.",
    },
    {
      icon: "⚠️",
      title: "Common Errors to Anticipate",
      text: "1) Double marking: *more bigger, more better. 2) Omitting 'the' before superlatives: *She is tallest. 3) -er/-est with long adjectives: *importanter. 4) Irregular forms: *gooder, *badder, *worser. 5) Missing 'than' after comparative: *He is taller me.",
    },
    {
      icon: "🚀",
      title: "Fast-Finisher Extension",
      text: "Ask fast finishers to write 5 TRUE sentences comparing their city to another city they know, or to rank 5 subjects at school from most interesting to least interesting using superlatives, and justify each ranking.",
    },
    {
      icon: "♿",
      title: "Differentiation",
      text: "Support: Allow use of the Grammar Reference Box for ALL exercises. Provide a partially completed table for Ex 2. Challenge: In Ex 8 & 11, remove the hints; in Ex 12 dialogue task, ask students to use 6+ comparatives/superlatives.",
    },
    {
      icon: "🗂️",
      title: "Materials & Methodology Note",
      text: "PPP (Ex 1→2→3–7→8): guided discovery prevents rote learning. CLT (Ex 8, 11, 12 dialogue): personalised production ensures communicative purpose. Lexical Approach (Ex 10): collocations learned in clusters. Nation's 4 Strands covered: input (Ex 12 text), meaning-focused (Ex 5), form-focused (Ex 2–4, 6), fluency (Ex 8, 11, 12).",
    },
  ];

  return (
    <div className="mt-8 rounded-2xl border-2 border-slate-200 bg-slate-50 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-100 transition"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">📝</span>
          <span className="font-bold text-slate-700 text-base">Teacher Notes & Methodology</span>
        </div>
        <span className="text-slate-400 font-bold text-lg">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="border-t border-slate-200 p-5 grid sm:grid-cols-2 gap-4">
          {notes.map((note, i) => (
            <div key={i} className="rounded-xl bg-white border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{note.icon}</span>
                <span className="font-bold text-sm text-slate-700">{note.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{note.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
