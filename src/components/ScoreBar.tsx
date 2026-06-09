interface Props {
  correct: number;
  total: number;
  label?: string;
}

export default function ScoreBar({ correct, total, label }: Props) {
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const color =
    pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-400" : "bg-red-400";
  const msg =
    pct === 100
      ? "🏆 Perfect!"
      : pct >= 80
      ? "🌟 Great job!"
      : pct >= 50
      ? "👍 Good try!"
      : "💪 Keep practising!";

  return (
    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-bold text-slate-600">{label ?? "Score"}</span>
        <span className="text-xs font-bold text-slate-800">
          {correct}/{total} {msg}
        </span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-slate-200">
        <div
          className={`h-2.5 rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
