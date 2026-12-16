"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ApiError } from "@/lib/api/client";
import { fetchCurrentCustomer } from "@/lib/api/customers";
import type { Customer } from "@/types";

const TOKEN_KEY = "lumiere_auth_token";

export type AuthMode = "login" | "signup";

interface AuthApi {
  customer: Customer | null;
  /** True until the stored token (if any) has been checked against the API. */
  loading: boolean;
  modal: { open: boolean; mode: AuthMode };
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
  setMode: (mode: AuthMode) => void;
  /** Persist a freshly issued token and mark the customer as signed in. */
  signIn: (token: string, customer: Customer) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthApi | null>(null);

export function useAuth(): AuthApi {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

function readToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function writeToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable (private mode) — session just won't persist */
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; mode: AuthMode }>({
    open: false,
    mode: "signup",
  });

  // Restore the session from a stored token.
  useEffect(() => {
    const token = readToken();
    if (!token) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    fetchCurrentCustomer(token)
      .then((res) => !cancelled && setCustomer(res.customer))
      .catch((err) => {
        // Only drop the token when the server says it's bad, not on a network blip.
        if (
          err instanceof ApiError &&
          (err.status === 401 || err.status === 403)
        )
          writeToken(null);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const openAuth = useCallback(
    (mode: AuthMode = "login") => setModal({ open: true, mode }),
    [],
  );
  const closeAuth = useCallback(
    () => setModal((m) => ({ ...m, open: false })),
    [],
  );
  const setMode = useCallback(
    (mode: AuthMode) => setModal((m) => ({ ...m, mode })),
    [],
  );
  const signIn = useCallback((token: string, c: Customer) => {
    writeToken(token);
    setCustomer(c);
  }, []);
  const signOut = useCallback(() => {
    writeToken(null);
    setCustomer(null);
  }, []);

  const value = useMemo<AuthApi>(
    () => ({
      customer,
      loading,
      modal,
      openAuth,
      closeAuth,
      setMode,
      signIn,
      signOut,
    }),
    [customer, loading, modal, openAuth, closeAuth, setMode, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
