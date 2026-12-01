import { useEffect } from "react";
import type { ReactNode } from "react";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { SeasonProvider } from "./context/SeasonContext";
import { ThemeProvider } from "./client/theme";
import { initData, reloadData, useDataStatus, getDataError } from "./data";

function DataGate({ children }: { children: ReactNode }) {
  const status = useDataStatus();

  useEffect(() => {
    void initData();
  }, []);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-ink dark:bg-[#111315] dark:text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-tulus-600 dark:border-white/15 dark:border-t-white" />
          <p className="text-sm text-ink-muted dark:text-white/60">
            Memuat data...
          </p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-ink dark:bg-[#111315] dark:text-white">
        <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 text-center dark:border-white/10 dark:bg-[#171a1d]">
          <h1 className="font-display text-xl text-ink dark:text-white">
            Gagal memuat data
          </h1>
          <p className="mt-2 text-sm text-ink-muted dark:text-white/60">
            {getDataError() ?? "Terjadi kesalahan saat menghubungi server."}
          </p>
          <p className="mt-2 text-xs text-ink-muted dark:text-white/45">
            Periksa konfigurasi .env serta pastikan skema SQL sudah dijalankan.
          </p>
          <button
            onClick={() => void reloadData()}
            className="mt-6 rounded-xl bg-ink px-5 py-2.5 text-sm text-white transition hover:bg-ink-soft dark:bg-white dark:text-ink dark:hover:bg-slate-200"
          >
            Coba lagi
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataGate>
          <SeasonProvider>
            <AppRoutes />
          </SeasonProvider>
        </DataGate>
      </AuthProvider>
    </ThemeProvider>
  );
}
