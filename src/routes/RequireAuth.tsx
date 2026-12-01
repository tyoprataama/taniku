import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const redirectState = { from: location.pathname };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-ink dark:bg-[#111315] dark:text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-tulus-600 dark:border-white/15 dark:border-t-white" />
          <p className="text-sm text-ink-muted dark:text-white/60">
            Memeriksa sesi...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={redirectState} />;
  }
  return <>{children}</>;
}
