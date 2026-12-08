export function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

/** A small uppercase label followed by technology tags. */
export function Stack({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="stack">
      <p className="stack__label">{label}</p>
      <Tags items={items} label={label} />
    </div>
  );
}
