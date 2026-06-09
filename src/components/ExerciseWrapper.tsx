import React from "react";

interface Props {
  number: number | string;
  title: string;
  instruction: string;
  timeMin: number;
  tag?: string;
  tagColor?: string;
  children: React.ReactNode;
  skillBadge?: "GRAMMAR" | "VOCABULARY" | "READING";
}

const skillColors: Record<string, string> = {
  GRAMMAR: "bg-sky-500",
  VOCABULARY: "bg-emerald-500",
  READING: "bg-violet-500",
};

export default function ExerciseWrapper({ number, title, instruction, timeMin, tag, tagColor, children, skillBadge }: Props) {
  return (
    <section className="exercise-block mb-8 rounded-2xl border-2 border-amber-100 bg-white shadow-sm overflow-hidden">
      {/* header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-amber-400 to-orange-400 px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-amber-600 font-extrabold text-sm shadow">
            {number}
          </span>
          <h2 className="text-white font-bold text-base tracking-wide">{title}</h2>
          {skillBadge && (
            <span className={`hidden sm:inline-block text-white text-xs font-bold px-2 py-0.5 rounded-full ${skillColors[skillBadge]}`}>
              {skillBadge}
            </span>
          )}
        </div>
        <span className="text-white/90 text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">⏱ {timeMin} min</span>
      </div>
      {/* instruction */}
      <div className="bg-amber-50 border-b border-amber-100 px-5 py-2">
        <p className="text-sm text-amber-900 font-medium">{instruction}</p>
        {tag && (
          <span className={`inline-block mt-1 text-xs font-semibold text-white px-2 py-0.5 rounded ${tagColor ?? "bg-slate-400"}`}>
            {tag}
          </span>
        )}
      </div>
      {/* body */}
      <div className="p-5">{children}</div>
    </section>
  );
}
