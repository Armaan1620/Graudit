import { NavLink } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { GrauditLogo } from "./GrauditLogo";

const linkStyle = ({ isActive }: { isActive: boolean }) =>
  ({
    color: isActive ? "var(--text)" : "var(--muted)",
    background: isActive ? "rgba(220, 243, 101, 0.6)" : "transparent",
    borderColor: isActive ? "rgba(44, 44, 46, 0.06)" : "transparent",
    fontWeight: isActive ? 600 : 500,
    transition: "all 180ms ease",
  }) as const;

function NavUnderline() {
  return (
    <span
      className="absolute inset-x-2 -bottom-1 h-px scale-x-0 transition-transform duration-200 group-hover:scale-x-100"
      style={{
        background: "rgba(44, 44, 46, 0.24)",
      }}
    />
  );
}

export function AppNav() {
  const { user, logout } = useAuth();

  return (
    <header className="nav-shell">
      <div className="nav">
        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            end
            aria-label="Graudit home"
            className="group flex items-center gap-2.5 no-underline transition-opacity duration-200 hover:opacity-85"
            style={{ color: "var(--text)" }}
          >
            <GrauditLogo size={34} className="drop-shadow-[0_10px_20px_rgba(44,44,46,0.06)]" />

            <span className="relative text-[0.98rem] font-semibold tracking-tight">
              Graudit
              <NavUnderline />
            </span>
          </NavLink>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
            <NavLink
              to="/"
              end
              style={linkStyle}
              className="group relative rounded-full border px-3.5 py-2 text-sm"
            >
              Start audit
              <NavUnderline />
            </NavLink>

            <NavLink
              to="/audits"
              style={linkStyle}
              className="group relative rounded-full border px-3.5 py-2 text-sm"
            >
              Reports
              <NavUnderline />
            </NavLink>

            <NavLink
              to="/proposal/demo-proposal"
              style={linkStyle}
              className="group relative rounded-full border px-3.5 py-2 text-sm"
            >
              Proposals
              <NavUnderline />
            </NavLink>

            <NavLink
              to="/export/demo-export"
              style={linkStyle}
              className="group relative rounded-full border px-3.5 py-2 text-sm"
            >
              Export
              <NavUnderline />
            </NavLink>
          </nav>
        </div>

        <div className="ml-auto flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm md:inline" style={{ color: "var(--muted)" }}>
                {user.email}
              </span>

              <button
                type="button"
                onClick={() => logout()}
                className="border px-4 py-2 text-sm font-medium"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text)",
                  background: "rgba(255,255,255,0.55)",
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                style={linkStyle}
                className="group relative rounded-full border border-transparent px-3.5 py-2 text-sm"
              >
                Log in
                <NavUnderline />
              </NavLink>

              <NavLink
                to="/login?mode=signup"
                className="rounded-full border border-transparent px-5 py-2.5 text-sm font-semibold no-underline"
                style={{
                  background: "var(--accent)",
                  color: "var(--on-accent)",
                }}
              >
                Try for free
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
