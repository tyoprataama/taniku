import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiLock,
  FiMail,
  FiArrowRight,
  FiArrowLeft,
  FiAlertCircle,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { BrandLogo } from "../client/components/BrandLogo";

interface LoginForm {
  email: string;
  password: string;
}

function getSafeAdminRedirect(raw: unknown): string {
  if (typeof raw !== "string") return "/admin";
  if (
    raw.startsWith("/admin") &&
    !raw.startsWith("/admin/login") &&
    !raw.startsWith("//")
  ) {
    return raw;
  }
  return "/admin";
}

export default function AdminLogin() {
  const { login, configured, isDevDemo, isAuthenticated, isLoading } =
    useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [authError, setAuthError] = useState<string | null>(null);

  const fromState = location.state as { from?: unknown } | null;
  const redirectTo = getSafeAdminRedirect(fromState?.from);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ defaultValues: { email: "", password: "" } });

  if (!isLoading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const emailReg = register("email", {
    required: configured ? "Email wajib diisi" : false,
  });
  const passwordReg = register("password", {
    required: "Kata sandi wajib diisi",
  });

  const onSubmit = handleSubmit(async (values) => {
    setAuthError(null);
    const res = await login(values.email, values.password);
    if (res.ok) {
      navigate(redirectTo, { replace: true });
    } else {
      setAuthError(res.error ?? "Gagal masuk. Silakan coba lagi.");
    }
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50/70 px-5 py-16 text-ink dark:bg-[#111315] dark:text-white">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs text-ink-muted transition hover:text-ink dark:text-white/55 dark:hover:text-white"
        >
          <FiArrowLeft size={14} /> Kembali ke beranda
        </Link>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8 dark:border-white/10 dark:bg-[#171a1d]">
          <div className="mb-7">
            <BrandLogo className="h-9 w-9" />
            <h1 className="mt-5 font-display text-2xl text-ink dark:text-white">
              Masuk Admin
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted dark:text-white/60">
              Akses khusus pemilik sistem untuk mengelola data lahan.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs text-ink-muted dark:text-white/65"
              >
                Email
              </label>
              <div className="relative">
                <FiMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted dark:text-white/45" />
                <input
                  id="email"
                  type="email"
                  autoFocus
                  autoComplete="email"
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-ink outline-none transition focus:border-ink dark:border-white/12 dark:bg-[#111315] dark:text-white dark:focus:border-white/40"
                  {...emailReg}
                  onChange={(e) => {
                    if (authError) setAuthError(null);
                    void emailReg.onChange(e);
                  }}
                />
              </div>
              {errors.email ? (
                <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs text-ink-muted dark:text-white/65"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted dark:text-white/45" />
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-ink outline-none transition focus:border-ink dark:border-white/12 dark:bg-[#111315] dark:text-white dark:focus:border-white/40"
                  {...passwordReg}
                  onChange={(e) => {
                    if (authError) setAuthError(null);
                    void passwordReg.onChange(e);
                  }}
                />
              </div>
              {errors.password ? (
                <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            {authError ? (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50/80 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-300">
                <FiAlertCircle className="mt-0.5 shrink-0" />
                <span>{authError}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting || (!configured && !isDevDemo)}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm text-white transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-ink dark:hover:bg-slate-200"
            >
              {isSubmitting ? "Memproses..." : "Masuk Dashboard"}
              <FiArrowRight className="transition group-hover:translate-x-0.5" />
            </button>

            {!configured ? (
              <p className="pt-1 text-center text-xs text-ink-muted dark:text-white/50">
                {isDevDemo
                  ? "Mode pengembangan lokal aktif (VITE_DEMO_PASSWORD)."
                  : "Supabase belum dikonfigurasi pada environment ini."}
              </p>
            ) : null}
          </form>
        </div>
      </motion.div>
    </main>
  );
}
