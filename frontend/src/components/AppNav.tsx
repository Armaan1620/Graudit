import { NavLink } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { GrauditLogo } from "./GrauditLogo";

const linkStyle = ({ isActive }: { isActive: boolean }) => ({
  color: isActive ? "var(--text)" : "var(--muted)",
  fontWeight: isActive ? 500 : 450,
  transition: "all 0.25s ease",
});

function NavUnderline() {
  return (
    <span
      className="
        absolute
        -bottom-1
        left-0
        h-px
        w-0
        transition-all
        duration-300
        group-hover:w-full
      "
      style={{
        background: "var(--rose)",
      }}
    />
  );
}

export function AppNav() {
  const { user, logout } = useAuth();

  return (
    <header
      className="
        sticky
        top-0
        z-50
        w-full
        backdrop-blur-xl
      "
      style={{
        background: "rgba(250,244,227,0.72)",
        borderBottom: "1px solid var(--border)",
        boxShadow: "0 10px 40px rgba(217,178,169,0.08)",
      }}
    >
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-25 py-3">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-37">
          {/* LOGO */}
          <NavLink
            to="/"
            end
            aria-label="Graudit home"
            className="
              group
              flex
              items-center
              gap-2
              no-underline
              transition-all
              duration-300
              hover:opacity-90
            "
            style={{ color: "var(--text)" }}
          >
            <GrauditLogo
              size={38}
              className="drop-shadow-[0_8px_18px_rgba(217,178,169,0.25)]"
            />

            <span className="relative font-semibold tracking-tight">
              Graudit
              <NavUnderline />
            </span>
          </NavLink>

          {/* NAV LINKS */}
          <nav
            className="flex items-center gap-15"
            aria-label="Primary"
          >
            <NavLink
              to="/"
              end
              style={linkStyle}
              className="
                group
                relative
                px-1
                py-1
                transition-all
                duration-300
                hover:-translate-y-[1px]
                hover:text-[color:var(--text)]
              "
            >
              Start audit
              <NavUnderline />
            </NavLink>

            <NavLink
              to="/audits"
              style={linkStyle}
              className="
                group
                relative
                px-1
                py-1
                transition-all
                duration-300
                hover:-translate-y-[1px]
                hover:text-[color:var(--text)]
              "
            >
              Reports
              <NavUnderline />
            </NavLink>

            <NavLink
              to="/proposal/demo-proposal"
              style={linkStyle}
              className="
                group
                relative
                px-1
                py-1
                transition-all
                duration-300
                hover:-translate-y-[1px]
                hover:text-[color:var(--text)]
              "
            >
              Proposals
              <NavUnderline />
            </NavLink>

            <NavLink
              to="/export/demo-export"
              style={linkStyle}
              className="
                group
                relative
                px-1
                py-1
                transition-all
                duration-300
                hover:-translate-y-[1px]
                hover:text-[color:var(--text)]
              "
            >
              Export
              <NavUnderline />
            </NavLink>
          </nav>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-10">
          {user ? (
            <>
              <span
                className="text-sm"
                style={{ color: "var(--muted)" }}
              >
                {user.email}
              </span>

              <button
                type="button"
                onClick={() => logout()}
                className="
                  rounded-xl
                  border
                  px-4
                  py-2
                  text-sm
                  font-medium
                  transition-all
                  duration-300
                  hover:-translate-y-[1px]
                  hover:shadow-[0_4px_18px_rgba(217,178,169,0.14)]
                "
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text)",
                  background: "rgba(255,255,255,0.45)",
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
                className="
                  group
                  relative
                  px-1
                  py-1
                  transition-all
                  duration-300
                  hover:-translate-y-[1px]
                  hover:text-[color:var(--text)]
                "
              >
                Log in
                <NavUnderline />
              </NavLink>

              <NavLink
                to="/login?mode=signup"
                className="
                  rounded-xl
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  no-underline
                  transition-all
                  duration-300
                  hover:-translate-y-[1px]
                  hover:shadow-[0_8px_24px_rgba(217,178,169,0.18)]
                "
                style={{
                  background: "var(--rose)",
                  color: "var(--text)",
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
