import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiExternalLink,
  FiLogOut,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../client/theme";
import { BrandLogo } from "../client/components/BrandLogo";

function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      title={isDark ? "Mode terang" : "Mode gelap"}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200/80 bg-white text-ink-muted transition hover:border-slate-300 hover:text-ink dark:border-white/12 dark:bg-white/[0.04] dark:text-white/70 dark:hover:text-white"
    >
      {isDark ? <FiSun size={16} /> : <FiMoon size={15} />}
    </button>
  );
}

export function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { logout, email } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const initials = email ? email.slice(0, 2).toUpperCase() : "TP";

  return (
    <header className="clean-bar sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 dark:border-white/10 dark:bg-[#111315]/90">
      <div className="flex h-16 items-center justify-between gap-3 px-4 lg:px-8">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onMenuClick}
            aria-label="Buka menu"
            className="rounded-lg p-2 text-ink-muted transition hover:bg-slate-100 dark:hover:bg-white/10 lg:hidden"
          >
            <FiMenu size={19} />
          </button>
          <Link to="/admin" className="flex items-center gap-2.5">
            <BrandLogo className="h-8 w-8" />
            <span className="flex items-center gap-2 text-sm text-ink dark:text-white">
              <span>Taniku</span>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] text-ink-muted dark:border-white/10 dark:bg-white/[0.06] dark:text-white/65">
                Admin
              </span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 px-3.5 py-1.5 text-xs text-ink-muted transition hover:border-slate-300 hover:text-ink dark:border-white/12 dark:text-white/70 dark:hover:text-white sm:inline-flex"
          >
            <FiExternalLink size={13} /> Situs Publik
          </Link>
          <button
            onClick={() => void handleLogout()}
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-ink-muted transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/15 dark:hover:text-red-300 sm:inline-flex"
          >
            <FiLogOut size={13} /> Keluar
          </button>
          <ThemeToggle />
          <div
            title={email ?? "Admin"}
            className="grid h-8 w-8 place-items-center rounded-full border border-slate-200/80 bg-slate-100 text-xs text-ink dark:border-white/12 dark:bg-white/10 dark:text-white"
          >
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}
