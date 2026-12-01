import { Link } from "react-router-dom";
import { FiMail, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";
import { profile } from "../constants/clientNav";

const links = [
  {
    icon: FiMail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: FiMapPin,
    label: "Lokasi",
    value: profile.location,
    href: null,
  },
];

export default function Contact() {
  return (
    <section className="bg-white dark:bg-[#111315]">
      <Container className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-xs text-ink-muted dark:border-white/10 dark:bg-white/[0.04] dark:text-white/70">
                Kontak
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 font-display text-4xl leading-[1.1] text-ink dark:text-white sm:text-5xl">
                Mari berkenalan
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted dark:text-white/60 sm:text-lg">
                Saya Tyo Pratama Priyanto Putra, lulusan ekonomi dengan
                pengalaman di bidang software dan data. Proyek ini merupakan
                bagian dari portfolio saya dengan fokus karier berkontribusi di
                industri pertambangan.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-leaf-500/25 bg-leaf-50 px-4 py-1.5 text-xs text-leaf-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
                Terbuka untuk peran di sektor pertambangan
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-white transition-colors hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                >
                  Kirim Email <FiArrowUpRight size={15} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-slate-200/80 bg-[#fafafa] p-7 dark:border-white/10 dark:bg-[#171a1d] sm:p-8">
              <ul className="divide-y divide-slate-200/80 dark:divide-white/10">
                {links.map((l) => (
                  <li
                    key={l.label}
                    className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200/80 bg-white text-ink dark:border-white/10 dark:bg-white/[0.05] dark:text-white">
                      <l.icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-ink-muted dark:text-white/50">
                        {l.label}
                      </p>
                      {l.href ? (
                        <a
                          href={l.href}
                          target={
                            l.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            l.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="break-all text-sm text-ink transition-colors hover:text-tulus-600 dark:text-white dark:hover:text-[#93c5fd]"
                        >
                          {l.value}
                        </a>
                      ) : (
                        <p className="text-sm text-ink dark:text-white">
                          {l.value}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-slate-200/80 bg-white p-6 text-center dark:border-white/10 dark:bg-[#111315]">
                <p className="font-display text-lg text-ink dark:text-white">
                  Penasaran dengan hasilnya?
                </p>
                <p className="mt-1 text-xs text-ink-muted dark:text-white/55">
                  Jelajahi data lengkap atau baca latar belakang teknisnya.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <Link
                    to="/showcase"
                    className="rounded-full bg-ink px-4 py-2 text-xs text-white transition-colors hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                  >
                    Showcase Data
                  </Link>
                  <Link
                    to="/case-study"
                    className="rounded-full border border-slate-200/90 px-4 py-2 text-xs text-ink transition-colors hover:bg-slate-50 dark:border-white/15 dark:text-white dark:hover:bg-white/[0.05]"
                  >
                    Studi Kasus
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
