import { formatPrice } from "@/lib/data";

export default function RevenueTrendChart({ days }: { days: { label: string; revenue: number }[] }) {
  const max = Math.max(...days.map((d) => d.revenue), 1);
  const total = days.reduce((sum, d) => sum + d.revenue, 0);

  if (total === 0) {
    return <p className="text-sm text-ink/50">No orders in this period yet.</p>;
  }

  return (
    <div>
      <div className="flex items-end gap-1.5 h-32 mb-2">
        {days.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full group relative">
            <div
              className="w-full bg-ink hover:bg-blush transition-colors"
              style={{ height: `${Math.max((d.revenue / max) * 100, d.revenue > 0 ? 4 : 0)}%` }}
            />
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-ink text-cream text-[10px] px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {formatPrice(d.revenue)}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-1.5">
        {days.map((d, i) => (
          <span key={i} className="flex-1 text-center text-[9px] text-ink/40 truncate">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
