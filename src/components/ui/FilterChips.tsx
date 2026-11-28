// Deretan chip filter (mis. pilih lahan). Dipakai Timeline & Gallery.
export function FilterChips<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string; count?: number }>;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-tulus-600/40 ${
              active
                ? "bg-tulus-700 text-white dark:bg-[#5E9FE8] dark:text-[#0a1830]"
                : "bg-white text-ink-muted ring-1 ring-slate-200 hover:text-ink dark:bg-white/5 dark:text-white/65 dark:ring-white/15 dark:hover:text-white"
            }`}
          >
            {o.label}
            {o.count !== undefined ? (
              <span className="text-xs tabular-nums opacity-70">{o.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
