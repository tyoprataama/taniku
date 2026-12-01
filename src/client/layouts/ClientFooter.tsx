import { Link } from "react-router-dom";
import { FiMail, FiMapPin } from "react-icons/fi";
import { Container } from "../components/Container";
import { clientNav, profile } from "../constants/clientNav";
import { BrandLogo } from "../components/BrandLogo";

export function ClientFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-white/10 dark:bg-[#111315]">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <BrandLogo className="h-8 w-8" />
              <span className="font-display text-base text-ink dark:text-white">
                Taniku
              </span>
            </div>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-ink-muted dark:text-white/55">
              Studi kasus portfolio: sistem manajemen operasi lapangan berbasis
              data, dirancang untuk pengambilan keputusan yang jelas dan
              terukur.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-ink-muted dark:text-white/45">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {clientNav.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-ink-soft transition-colors hover:text-ink dark:text-white/70 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.14em] text-ink-muted dark:text-white/45">
              Kontak
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft dark:text-white/70">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-ink dark:hover:text-white"
                >
                  <FiMail size={15} /> {profile.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <FiMapPin size={15} /> {profile.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-ink-muted dark:border-white/10 dark:text-white/45 sm:flex-row">
          <p>
            Taniku © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Field Management System</p>
        </div>
      </Container>
    </footer>
  );
}
