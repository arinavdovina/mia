interface Props {
  total: number;
  completed: number;
}

export default function ProgressTracker({ total, completed }: Props) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-amber-100 shadow-sm px-4 py-2 flex items-center gap-4">
      <span className="text-xs font-bold text-amber-700 whitespace-nowrap">☀️ Summer Workbook</span>
      <div className="flex-1 h-2 rounded-full bg-amber-100 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-bold text-slate-500 whitespace-nowrap">{pct}% done</span>
    </div>
  );
}
