import { NavLink, useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { navItems } from "../constants/navigation";
import { useAuth } from "../context/AuthContext";

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    onNavigate?.();
    navigate("/admin/login", { replace: true });
  };

  return (
    <nav className="flex h-full flex-col gap-0.5 overflow-y-auto p-3.5 scrollbar-thin">
      <p className="px-3 pb-2 pt-1 text-[11px] uppercase tracking-[0.14em] text-ink-muted dark:text-white/45">
        Navigasi
      </p>
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/admin"}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
              isActive
                ? "bg-slate-100 text-ink dark:bg-white/10 dark:text-white"
                : "text-ink-muted hover:bg-slate-50 hover:text-ink dark:text-white/60 dark:hover:bg-white/[0.04] dark:hover:text-white"
            }`
          }
        >
          <item.icon size={16} />
          {item.label}
        </NavLink>
      ))}

      <button
        onClick={() => void handleLogout()}
        className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink-muted transition hover:bg-red-50 hover:text-red-600 dark:text-white/60 dark:hover:bg-red-500/15 dark:hover:text-red-300"
      >
        <FiLogOut size={16} /> Keluar
      </button>
    </nav>
  );
}
