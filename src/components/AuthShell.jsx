import { Link, Outlet, useLocation } from "react-router-dom";

export function AuthShell() {
  const location = useLocation();
  const isLogin = location.pathname === "/login";

  return (
    <main className="auth-layout">
      <section className="auth-stage">
        <div className="aquarium-photo" aria-hidden="true">
          <div className="water-sheen water-sheen-a" />
          <div className="water-sheen water-sheen-b" />
          <div className="reef-shadow reef-shadow-left" />
          <div className="reef-shadow reef-shadow-right" />
          <div className="tank-floor" />
          <div className="bubble-trail bubble-trail-left">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="bubble-trail bubble-trail-right">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <nav className="auth-tabs" aria-label="Authentication pages">
          <Link className={isLogin ? "tab active" : "tab"} to="/login">
            Login
          </Link>
          <Link className={!isLogin ? "tab active" : "tab"} to="/signup">
            Sign up
          </Link>
        </nav>

        <section className="auth-panel">
          <div className="auth-title-block">
            <p className="auth-kicker">Enter into the</p>
            <h1>Fish World</h1>
            <p className="auth-caption">
              Drift into a quieter login flow with real-depth visuals and clear auth
              feedback.
            </p>
          </div>

          <Outlet />
        </section>
      </section>
    </main>
  );
}
