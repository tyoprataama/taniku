import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMap, FiActivity, FiPieChart } from "react-icons/fi";
import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";
import { SectionTitle } from "../components/SectionTitle";
import { Stat } from "../components/Stat";
import { FieldShowcaseCard } from "../components/FieldShowcaseCard";
import { FieldDetailModal } from "../components/FieldDetailModal";
import { useSeason } from "../../context/SeasonContext";
import type { Field, Season } from "../../types";
import {
  activities,
  gallery,
  fieldsByYear,
  seasonsByYear,
  getSeasonByFieldYear,
  totalRevenueByYear,
  totalExpensesByYear,
  haFromM2,
} from "../../data";
import { formatCompactCurrency, formatNumber } from "../../utils/format";
import { growthProgress } from "../../utils/harvest";
import { periodIsRunning } from "../utils/analytics";

const capabilities = [
  {
    no: "01",
    icon: FiMap,
    title: "Pemetaan & Status Aset",
    text: "Setiap lahan terdokumentasi lengkap: lokasi, komoditas, luas, dan status operasional secara real-time dengan pendekatan yang sama dipakai untuk memantau status blok/site tambang.",
  },
  {
    no: "02",
    icon: FiActivity,
    title: "Monitoring Operasional",
    text: "Perkembangan, skor kondisi, dan risiko dipantau berkala. Logika monitoring ini mudah dialihkan ke pemantauan produksi dan kepatuhan (HSE) di pertambangan.",
  },
  {
    no: "03",
    icon: FiPieChart,
    title: "Analisis Ekonomi & Biaya",
    text: "Biaya operasional dan pendapatan dirangkum menjadi margin yang jelas dengan kerangka cost control yang relevan untuk efisiensi operasi tambang.",
  },
];

export default function ClientHome() {
  const { year } = useSeason();
  const [selected, setSelected] = useState<{
    field: Field;
    season: Season;
  } | null>(null);

  const yearFields = fieldsByYear(year);
  const seasonIds = new Set(seasonsByYear(year).map((s) => s.id));
  const yearActivities = activities.filter((a) => seasonIds.has(a.seasonId));
  const yearGallery = gallery.filter((g) => seasonIds.has(g.seasonId));

  const paired = yearFields
    .map((field) => ({
      field,
      season: getSeasonByFieldYear(field.id, year),
    }))
    .filter(
      (x): x is { field: Field; season: Season } => x.season !== undefined,
    );

  const activeFields = paired.filter(
    (p) => p.season.status === "active",
  ).length;
  const totalArea = yearFields.reduce((s, f) => s + haFromM2(f.areaM2), 0);
  const revenue = totalRevenueByYear(year);
  const expense = totalExpensesByYear(year);
  const net = revenue - expense;
  const running = periodIsRunning(year);

  const featured = [...paired]
    .sort((a, b) => growthProgress(b.season) - growthProgress(a.season))
    .slice(0, 3);

  const metrics = [
    {
      v: `${yearFields.length}`,
      l: "Lahan dikelola",
      s: `musim ${year}`,
    },
    {
      v: `${totalArea.toFixed(1)} ha`,
      l: "Total luas lahan",
      s: "tersebar di Kediri",
    },
    {
      v: formatCompactCurrency(revenue),
      l: "Pendapatan tercatat",
      s: `musim ${year}`,
    },
    {
      v: `${yearActivities.length}`,
      l: "Aktivitas lapangan",
      s: "terdokumentasi",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="border-b border-slate-200/80 bg-white dark:border-white/10 dark:bg-[#111315]">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3.5 py-1 text-xs text-ink-muted dark:border-white/10 dark:bg-white/[0.04] dark:text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
                Portfolio · Manajemen Aset & Operasi
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 font-display text-4xl leading-[1.1] text-ink dark:text-white sm:text-5xl lg:text-[3.35rem]">
                Mengelola aset lapangan dengan data yang{" "}
                <span className="text-tulus-600 dark:text-[#93c5fd]">
                  jelas & terukur
                </span>
                .
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted dark:text-white/60 sm:text-lg">
                Taniku merangkum operasi lapangan dari aktivitas harian hingga
                hasil & biaya menjadi informasi yang bersih dan mudah dibaca.
                Kerangka kerjanya (manajemen aset, monitoring, cost control,
                catatan keputusan) dirancang transferable ke{" "}
                <span className="text-ink dark:text-white">
                  sektor industri & pertambangan
                </span>
                .
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/showcase"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-white transition-colors hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                >
                  Lihat Showcase Data <FiArrowRight size={15} />
                </Link>
                <Link
                  to="/case-study"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 px-6 py-3 text-sm text-ink transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:text-white dark:hover:bg-white/[0.05]"
                >
                  Baca Studi Kasus
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Clean Snapshot Panel */}
          <Reveal delay={0.18}>
            <div className="rounded-2xl border border-slate-200/80 bg-[#fafafa] p-6 sm:p-7 dark:border-white/10 dark:bg-[#171a1d]">
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-white/10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted dark:text-white/45">
                    Ringkasan Musim
                  </p>
                  <p className="mt-0.5 font-display text-lg text-ink dark:text-white">
                    Musim Tanam {year}
                  </p>
                </div>
                <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs text-ink dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                  {year}
                </span>
              </div>

              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-xs text-ink-muted dark:text-white/55">
                    {running ? "Margin sementara" : "Margin bersih"}
                    {running ? (
                      <span className="rounded-full bg-tulus-50 px-2 py-0.5 text-[10px] text-tulus-700 dark:bg-white/10 dark:text-[#93c5fd]">
                        Berjalan
                      </span>
                    ) : null}
                  </p>
                  <p
                    className={`mt-1.5 font-display text-3xl leading-none tabular-nums ${
                      net < 0 && !running
                        ? "text-red-600 dark:text-red-400"
                        : "text-ink dark:text-white"
                    }`}
                  >
                    {formatCompactCurrency(net)}
                  </p>
                </div>
                <p className="pb-0.5 text-right text-xs text-ink-muted dark:text-white/50">
                  {activeFields} dari {yearFields.length} lahan aktif
                </p>
              </div>

              <ul className="mt-6 space-y-3.5">
                {paired.slice(0, 4).map(({ field, season }) => {
                  const pct = growthProgress(season);
                  const overdue = pct > 100;
                  return (
                    <li key={field.id}>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="min-w-0 truncate text-ink dark:text-white">
                          {field.name}
                        </span>
                        <span
                          className={`shrink-0 text-xs tabular-nums ${
                            overdue
                              ? "text-red-600 dark:text-red-400"
                              : "text-ink-muted dark:text-white/70"
                          }`}
                        >
                          {formatNumber(pct)}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
                        <div
                          className={`h-full rounded-full ${
                            overdue
                              ? "bg-red-500"
                              : "bg-tulus-600 dark:bg-[#60a5fa]"
                          }`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>

              {running ? (
                <p className="mt-5 rounded-xl border border-slate-200/70 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted dark:border-white/10 dark:bg-white/[0.03] dark:text-white/65">
                  Musim masih berjalan: pendapatan baru masuk setelah panen,
                  jadi angka minus ini bersifat sementara.
                </p>
              ) : null}

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200/70 pt-4 text-xs dark:border-white/10">
                <div>
                  <span className="text-ink-muted dark:text-white/50">
                    Aktivitas tercatat
                  </span>
                  <p className="mt-0.5 text-sm text-ink dark:text-white">
                    {yearActivities.length} kegiatan
                  </p>
                </div>
                <div>
                  <span className="text-ink-muted dark:text-white/50">
                    Dokumentasi visual
                  </span>
                  <p className="mt-0.5 text-sm text-ink dark:text-white">
                    {yearGallery.length} foto
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* METRICS STRIP */}
      <section className="border-b border-slate-200/80 bg-[#fafafa] dark:border-white/10 dark:bg-[#14171a]">
        <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.l} delay={i * 0.05}>
              <Stat value={m.v} label={m.l} sub={m.s} />
            </Reveal>
          ))}
        </Container>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-white py-20 dark:bg-[#111315] lg:py-24">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Arsitektur Informasi"
              title="Tiga lapisan informasi untuk keputusan yang lebih baik"
              description="Data mentah dari lapangan diolah menjadi tampilan ringkas. Kerangka yang sama dapat dipakai untuk memantau aset, produksi, dan biaya di sektor pertambangan."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {capabilities.map((c, i) => (
              <Reveal key={c.no} delay={i * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition-colors hover:border-slate-300 dark:border-white/10 dark:bg-[#171a1d] dark:hover:border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200/80 bg-slate-50 text-ink dark:border-white/10 dark:bg-white/[0.05] dark:text-white">
                      <c.icon size={18} />
                    </span>
                    <span className="font-display text-sm text-ink-muted/60 dark:text-white/30">
                      {c.no}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg text-ink dark:text-white">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-white/60">
                    {c.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FEATURED FIELDS */}
      <section className="border-t border-slate-200/80 bg-[#fafafa] py-20 dark:border-white/10 dark:bg-[#14171a] lg:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <SectionTitle
                eyebrow="Lahan Unggulan"
                title="Sorotan lahan musim ini"
              />
            </Reveal>
            <Reveal>
              <Link
                to="/showcase"
                className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-tulus-600 dark:text-white/80 dark:hover:text-white"
              >
                Lihat semua lahan <FiArrowRight size={15} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((f, i) => (
              <Reveal key={f.field.id} delay={i * 0.07}>
                <FieldShowcaseCard
                  field={f.field}
                  season={f.season}
                  onSelect={() => setSelected(f)}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CLEAN CTA */}
      <section className="border-t border-slate-200/80 bg-white py-20 dark:border-white/10 dark:bg-[#111315] lg:py-24">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-slate-200/80 bg-[#fafafa] px-8 py-14 text-center dark:border-white/10 dark:bg-[#171a1d] sm:px-16">
              <h2 className="mx-auto max-w-2xl font-display text-3xl leading-tight text-ink dark:text-white sm:text-4xl">
                Ingin melihat bagaimana data ini dirangkum?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted dark:text-white/60">
                Jelajahi showcase data lengkap dengan ringkasan ekonomi,
                monitoring tanaman, dan dokumentasi, atau baca latar belakang
                teknis di studi kasus.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  to="/showcase"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-white transition-colors hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                >
                  Lihat Showcase Data <FiArrowRight size={15} />
                </Link>
                <Link
                  to="/case-study"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-6 py-3 text-sm text-ink transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:bg-transparent dark:text-white dark:hover:bg-white/[0.05]"
                >
                  Baca Studi Kasus
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <FieldDetailModal
        open={selected !== null}
        field={selected?.field ?? null}
        season={selected?.season ?? null}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
