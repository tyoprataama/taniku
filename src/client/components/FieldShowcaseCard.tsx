import { FiMapPin, FiArrowUpRight } from "react-icons/fi";
import type { Field, Season } from "../../types";
import { haFromM2 } from "../../data";
import { formatNumber } from "../../utils/format";
import { growthProgress } from "../../utils/harvest";
import { WeatherBadge } from "./WeatherBadge";
import { StatusChip } from "./DetailPrimitives";

const progressStyle = (pct: number) => ({
  width: `${Math.min(100, Math.max(0, pct))}%`,
});
const ownershipLabel: Record<string, string> = {
  owned: "Milik Sendiri",
  rental: "Sewa",
};

export function FieldShowcaseCard({
  field,
  season,
  onSelect,
}: {
  field: Field;
  season: Season;
  onSelect: () => void;
}) {
  const progressPct = growthProgress(season);
  const overdue = progressPct > 100;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Buka detail ${field.name}`}
      className="group flex h-full w-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 text-left transition duration-200 hover:border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-tulus-500/40 dark:border-white/10 dark:bg-[#171a1d] dark:hover:border-white/25"
    >
      <div className="flex items-center justify-between gap-3">
        <StatusChip status={season.status} />
        <WeatherBadge bmkgCode={field.bmkgCode} seed={field.location} />
      </div>

      <div className="mt-5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-snug text-ink dark:text-white">
            {field.name}
          </h3>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-muted dark:text-white/55">
            <FiMapPin size={12} /> {field.location}
          </p>
        </div>
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-200/80 text-ink-muted transition group-hover:border-ink group-hover:bg-ink group-hover:text-white dark:border-white/12 dark:text-white/60 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-ink">
          <FiArrowUpRight size={14} />
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-3.5 text-sm dark:divide-white/10 dark:border-white/10">
        <div className="min-w-0 pr-3">
          <dt className="text-[11px] text-ink-muted dark:text-white/45">
            Komoditas
          </dt>
          <dd className="mt-1 truncate text-ink dark:text-white">
            {season.crop}
          </dd>
        </div>
        <div className="min-w-0 px-3">
          <dt className="text-[11px] text-ink-muted dark:text-white/45">
            Luas
          </dt>
          <dd className="mt-1 truncate tabular-nums text-ink dark:text-white">
            {formatNumber(haFromM2(field.areaM2))} ha
          </dd>
        </div>
        <div className="min-w-0 pl-3">
          <dt className="text-[11px] text-ink-muted dark:text-white/45">
            Kepemilikan
          </dt>
          <dd className="mt-1 truncate text-ink dark:text-white">
            {ownershipLabel[field.ownership]}
          </dd>
        </div>
      </dl>

      <div className="mt-auto pt-4">
        <div className="flex items-baseline justify-between gap-3 text-xs">
          <span className="min-w-0 flex-1 truncate text-ink-muted dark:text-white/50">
            Progress · {season.label}
          </span>
          <span
            className={`shrink-0 tabular-nums ${
              overdue
                ? "text-red-600 dark:text-red-400"
                : "text-ink dark:text-white"
            }`}
          >
            {formatNumber(progressPct)}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
          <div
            className={`h-full rounded-full transition-all ${
              overdue ? "bg-red-500" : "bg-tulus-600 dark:bg-[#60a5fa]"
            }`}
            style={progressStyle(progressPct)}
          />
        </div>
      </div>
    </button>
  );
}
