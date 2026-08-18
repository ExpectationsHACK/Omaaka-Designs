export default function HorizontalBarList({
  items,
  emptyLabel = "No data yet.",
}: {
  items: { label: string; value: number; display: string }[];
  emptyLabel?: string;
}) {
  if (items.length === 0) {
    return <p className="text-sm text-ink/50">{emptyLabel}</p>;
  }

  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i}>
          <div className="flex justify-between text-sm mb-1">
            <span className="truncate pr-2">{item.label}</span>
            <span className="text-ink/60 shrink-0">{item.display}</span>
          </div>
          <div className="h-1.5 bg-cream-soft">
            <div
              className="h-full bg-ink"
              style={{ width: `${Math.max((item.value / max) * 100, 3)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
