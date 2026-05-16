type Props = {
  label: string;
  items: string | string[];
};

export function SessionAnalysisCard({ label, items }: Props) {
  const isArray = Array.isArray(items);

  if (isArray && items.length === 0) return null;

  return (
    <div className="rounded-lg border border-border p-4 flex flex-col gap-2">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      {isArray ? (
        <ul className="flex flex-col gap-1">
          {items.map((item, i) => (
            <li key={i} className="text-sm text-foreground">
              — {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-foreground">{items}</p>
      )}
    </div>
  );
}
