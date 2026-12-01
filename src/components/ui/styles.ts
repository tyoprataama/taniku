export const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-ink dark:border-white/12 dark:bg-[#111315] dark:text-white dark:focus:border-white/40";

export const labelClass =
  "mb-1.5 block text-xs text-ink-muted dark:text-white/60";

export const helpClass = "mt-1.5 text-xs text-ink-muted dark:text-white/50";

export const selectSmClass =
  "rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-ink-muted outline-none transition focus:border-ink dark:border-white/12 dark:bg-[#111315] dark:text-white/75";

export const tableWrap = "overflow-x-auto scrollbar-thin";
export const theadClass =
  "border-b border-slate-200/80 text-xs text-ink-muted dark:border-white/10 dark:text-white/50";
export const thClass = "px-4 py-3 whitespace-nowrap";
export const tdClass = "px-4 py-3.5";
export const trClass =
  "border-b border-slate-100 last:border-b-0 transition-colors hover:bg-slate-50/70 dark:border-white/[0.06] dark:hover:bg-white/[0.02]";

export const signTone = (v: number) =>
  v < 0
    ? "text-red-600 dark:text-red-400"
    : v > 0
      ? "text-leaf-700 dark:text-emerald-400"
      : "text-ink-muted dark:text-white/60";

export const iconButton =
  "grid h-8 w-8 place-items-center rounded-lg text-ink-muted transition hover:bg-slate-100 hover:text-ink dark:text-white/55 dark:hover:bg-white/10 dark:hover:text-white";
