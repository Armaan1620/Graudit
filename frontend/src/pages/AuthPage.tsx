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
  const [rememberMe, setRememberMe] = useState(true);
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
    const result =
      tab === "login"
        ? await login(email, password, { rememberMe })
        : await signup(email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
    }
  }

  return (
    <>
      <div
        className="pointer-events-none absolute left-[-120px] top-[-80px] h-[320px] w-[320px] rounded-full blur-3xl opacity-40"
        style={{
          background: "rgba(220,243,101,0.16)",
        }}
      />

      <div
        className="pointer-events-none absolute right-[-100px] top-[180px] h-[280px] w-[280px] rounded-full blur-3xl opacity-25"
        style={{
          background: "rgba(203,205,213,0.26)",
        }}
      />
      <div className="relative z-10 mx-auto text-center flex w-full max-w-md flex-col gap-5">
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

        <div
          className="
            relative
            flex
            flex-col
            gap-5
            overflow-hidden
            rounded-2xl
            border
            border-[color:var(--border)]
            bg-[rgba(255,255,255,0.68)]
            p-6
            shadow-[0_20px_48px_rgba(44,44,46,0.06)]
            backdrop-blur-xl
          "
        >
          <div className="flex gap-4" role="tablist" aria-label="Auth mode">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "login"}
              className={`flex-1 rounded-xl border px-2 py-1 text-13px font-semibold transition-colors ${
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
              className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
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

          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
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
            {tab === "login" ? (
              <div className="flex items-center justify-between gap-4 pt-1">
                <label
  htmlFor="auth-remember"
  className="
    flex
    items-center
    gap-2.5
    text-sm
  "
  style={{ color: "var(--muted)" }}
>
<input
    id="auth-remember"
    type="checkbox"
    checked={!rememberMe}
    onChange={(e) => setRememberMe(!e.target.checked)}
    className="
  h-4
  w-4
  shrink-0
  rounded-md
  border-[color:var(--border)]
  accent-[color:var(--accent)]
  transition-all
  duration-300
  hover:scale-105
"
  />
<span className="ml-4">
    Remember me
  </span>



</label>
                <Link
                  to="/login"
                  className=" text-sm no-underline text-[color:var(--accent)] transition-colors duration-300
  hover:text-[var(--rose)]"
                >
                  Forgot password?
                </Link>
              </div>
            ) : null}
            <button type="submit" >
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
