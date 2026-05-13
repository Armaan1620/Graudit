import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/context/useAuth";

export function AuthPage() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState<"login" | "signup">(
    params.get("mode") === "signup" ? "signup" : "login",
  );

  useEffect(() => {
    const mode = params.get("mode");
    if (mode === "signup") setTab("signup");
    else if (mode === "login") setTab("login");
  }, [params]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { user, loading, login, signup } = useAuth();

  if (!loading && user) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    setError(null);
    setSubmitting(true);
    const fn = tab === "login" ? login : signup;
    const result = await fn(email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
    }
  }

  return (
    <>
      <div className="mx-auto flex w-full max-w-md flex-col gap-5">
        <div>
          <h1 style={{ fontSize: "1.5rem", marginTop: 0, marginBottom: "0.25rem" }}>
            {tab === "login" ? "Log in" : "Create an account"}
          </h1>
          <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.9rem" }}>
            {tab === "login"
              ? "Welcome back — use your email and password."
              : "Sign up — password must be at least 8 characters."}
          </p>
        </div>

        <div className="card flex flex-col gap-4">
          <div className="flex gap-2" role="tablist" aria-label="Auth mode">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "login"}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                tab === "login"
                  ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-[color:var(--on-accent)]"
                  : "border-[color:var(--border)] bg-transparent text-[color:var(--text)]"
              }`}
              onClick={() => {
                setTab("login");
                setError(null);
              }}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "signup"}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                tab === "signup"
                  ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-[color:var(--on-accent)]"
                  : "border-[color:var(--border)] bg-transparent text-[color:var(--text)]"
              }`}
              onClick={() => {
                setTab("signup");
                setError(null);
              }}
            >
              Sign up
            </button>
          </div>

          {error ? (
            <p className="m-0 text-sm text-red-700" role="alert">
              {error}
            </p>
          ) : null}

          <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                type="password"
                autoComplete={tab === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={tab === "signup" ? 8 : undefined}
              />
            </div>
            <button type="submit" disabled={submitting || loading}>
              {submitting ? "Please wait…" : tab === "login" ? "Log in" : "Sign up"}
            </button>
          </form>

          <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>
            <Link to="/">← Back to start audit</Link>
          </p>
        </div>
      </div>
    </>
  );
}
