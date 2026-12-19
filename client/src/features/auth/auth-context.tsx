import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

import { api } from "@/lib/api";
import { getItem, removeItem, setItem } from "@/lib/storage";

const TOKEN_KEY = "token";

export type User = { id: number; email: string; role: "ADMIN" | "USER" };

type AuthContextValue = {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const value = use(AuthContext);
  if (!value) throw new Error("useAuth must be used inside <AuthProvider />");
  return value;
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const clearSession = useCallback(async () => {
    await removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  // Restore the saved session; a rejected token means it expired
  useEffect(() => {
    (async () => {
      try {
        const saved = await getItem(TOKEN_KEY);
        if (!saved) return;

        setUser(await api<User>("/auth/me", { token: saved }));
        setToken(saved);
      } catch {
        await clearSession();
      } finally {
        setIsLoading(false);
      }
    })();
  }, [clearSession]);

  const signIn = useCallback(async (email: string, password: string) => {
    const { token: newToken } = await api<{ token: string }>("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    const me = await api<User>("/auth/me", { token: newToken });

    await setItem(TOKEN_KEY, newToken);
    setUser(me);
    setToken(newToken);
  }, []);

  const signUp = useCallback(
    async (name: string, email: string, password: string) => {
      await api("/auth/register", {
        method: "POST",
        body: { name, email, password },
      });
      await signIn(email, password);
    },
    [signIn],
  );

  const value = useMemo(
    () => ({ token, user, isLoading, signIn, signUp, signOut: clearSession }),
    [token, user, isLoading, signIn, signUp, clearSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
