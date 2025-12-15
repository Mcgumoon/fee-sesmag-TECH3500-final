export default function HistoryPanel({ items }) {
  if (!items?.length) {
    return (
      <p className="text-xs text-fee-ink/60 italic">
        Your past reviews will show up here so you can revisit what Fee said.
      </p>
    );
  }

  return (
    <div className="mt-3 space-y-2 max-h-48 overflow-y-auto pr-1">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-xl bg-lavender-soft border border-lilac/60 px-3 py-2"
        >
          <p className="text-xs font-semibold truncate">{item.fileName}</p>
          <p className="text-[11px] text-fee-ink/70 line-clamp-2">
            {item.snippet}
          </p>
        </div>
      ))}
    </div>
  );
}
