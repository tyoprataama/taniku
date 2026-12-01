import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

// =====================================================
// Autentikasi admin
//
//   * Mode produksi / Supabase (.env terisi): autentikasi nyata via Supabase
//     Auth (email + kata sandi). Tidak ada kata sandi statis di bundle produksi.
//
//   * Mode pengembangan lokal (`import.meta.env.DEV` & tanpa Supabase):
//     hanya aktif bila developer menyetel `VITE_DEMO_PASSWORD` di `.env.local`.
// =====================================================

const DEMO_KEY = "fms-admin-dev-session";
const devDemoPassword: string | undefined = import.meta.env.DEV
  ? import.meta.env.VITE_DEMO_PASSWORD
  : undefined;
const isDevDemoEnabled =
  import.meta.env.DEV && !isSupabaseConfigured && Boolean(devDemoPassword);

interface LoginResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
  email: string | null;
  configured: boolean;
  isDevDemo: boolean;
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readDevDemoSession(): boolean {
  if (!isDevDemoEnabled || typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(DEMO_KEY) === "true";
  } catch {
    return false;
  }
}

/** Terjemahkan pesan error Supabase ke bahasa Indonesia yang ramah & tidak membocorkan detail internal. */
function translateAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials"))
    return "Email atau kata sandi salah.";
  if (m.includes("email not confirmed"))
    return "Email belum dikonfirmasi. Cek kotak masuk Anda.";
  if (m.includes("too many requests") || m.includes("rate limit"))
    return "Terlalu banyak percobaan masuk. Coba lagi beberapa saat.";
  if (m.includes("network") || m.includes("fetch"))
    return "Gagal terhubung ke server. Periksa koneksi internet.";
  return "Gagal masuk. Periksa kembali kredensial Anda.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [demoAuthed, setDemoAuthed] = useState<boolean>(readDevDemoSession);
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let active = true;
    const client = supabase;

    client.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      if (!isSupabaseConfigured || !supabase) {
        if (!isDevDemoEnabled || !devDemoPassword) {
          return {
            ok: false,
            error:
              "Layanan autentikasi belum dikonfigurasi. Isi VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY.",
          };
        }
        if (password === devDemoPassword) {
          setDemoAuthed(true);
          try {
            window.sessionStorage.setItem(DEMO_KEY, "true");
          } catch {
            // abaikan
          }
          return { ok: true };
        }
        return { ok: false, error: "Kata sandi pengembangan salah." };
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) return { ok: false, error: translateAuthError(error.message) };
      return { ok: true };
    },
    [],
  );

  const logout = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setDemoAuthed(false);
      try {
        window.sessionStorage.removeItem(DEMO_KEY);
      } catch {
        // abaikan
      }
      return;
    }
    await supabase.auth.signOut();
  }, []);

  const isAuthenticated = isSupabaseConfigured
    ? Boolean(session)
    : isDevDemoEnabled && demoAuthed;
  const email = session?.user?.email ?? null;

  const value = useMemo(
    () => ({
      isAuthenticated,
      isLoading,
      email,
      configured: isSupabaseConfigured,
      isDevDemo: isDevDemoEnabled,
      login,
      logout,
    }),
    [isAuthenticated, isLoading, email, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return ctx;
}
