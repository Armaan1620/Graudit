import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getJson, postJson } from "@/lib/api";

import {
  AUTH_SESSION_TOKEN_STORAGE_KEY,
  AUTH_TOKEN_STORAGE_KEY,
} from "@/context/authToken";

export type AuthUser = {
  id: string;
  email: string;
};

type AuthPayload = {
  token: string;
  user: AuthUser;
};

type MePayload = {
  user: AuthUser;
};

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (
    email: string,
    password: string,
    options?: { rememberMe?: boolean },
  ) => Promise<{ error?: string }>;
  signup: (email: string, password: string) => Promise<{ error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredToken(): string | null {
  try {
    return (
      localStorage.getItem(AUTH_TOKEN_STORAGE_KEY) ??
      sessionStorage.getItem(AUTH_SESSION_TOKEN_STORAGE_KEY)
    );
  } catch {
    return null;
  }
}

function clearStoredTokens() {
  try {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_SESSION_TOKEN_STORAGE_KEY);
  } catch {
    // ignore storage access errors
  }
}

function persistToken(token: string, rememberMe: boolean) {
  try {
    if (rememberMe) {
      localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
      sessionStorage.removeItem(AUTH_SESSION_TOKEN_STORAGE_KEY);
    } else {
      sessionStorage.setItem(AUTH_SESSION_TOKEN_STORAGE_KEY, token);
      localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage access errors
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => readStoredToken());
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    clearStoredTokens();
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    void (async () => {
      const result = await getJson<MePayload>("/api/auth/me", token);
      if (cancelled) return;
      if (result.ok) {
        setUser(result.data.user);
      } else {
        clearStoredTokens();
        setToken(null);
        setUser(null);
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = useCallback(
    async (
      email: string,
      password: string,
      options?: { rememberMe?: boolean },
    ) => {
      const rememberMe = options?.rememberMe ?? true;
    const result = await postJson<AuthPayload>("/api/auth/login", {
      email,
      password,
    });
    if (!result.ok) {
      return { error: result.message };
    }
      persistToken(result.data.token, rememberMe);
    setToken(result.data.token);
    setUser(result.data.user);
    return {};
    },
    [],
  );

  const signup = useCallback(async (email: string, password: string) => {
    const result = await postJson<AuthPayload>("/api/auth/register", {
      email,
      password,
    });
    if (!result.ok) {
      return { error: result.message };
    }
    persistToken(result.data.token, true);
    setToken(result.data.token);
    setUser(result.data.user);
    return {};
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      loading,
      login,
      signup,
      logout,
    }),
    [user, token, loading, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
