import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import { supabase } from "../lib/supabase";

export function DashboardPage() {
  const navigate = useNavigate();
  const { session, user } = useAuth();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleLogout() {
    setIsSigningOut(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setErrorMessage("We could not log you out. Please try again.");
      setIsSigningOut(false);
      return;
    }

    navigate("/login", { replace: true });
  }

  return (
    <main className="dashboard-layout">
      <section className="dashboard-card">
        <div className="dashboard-scene" aria-hidden="true">
          <div className="bubble-column bubble-column-left">
            <span />
            <span />
            <span />
          </div>
          <div className="bubble-column bubble-column-right">
            <span />
            <span />
            <span />
          </div>
          <div className="fish fish-gold dashboard-fish-gold" />
          <div className="fish fish-blue dashboard-fish-blue" />
          <div className="seabed dashboard-seabed" />
        </div>

        <span className="status-badge">Inside The Tank</span>
        <h1>Access granted to the private reef.</h1>
        <p>
          Your Supabase session is active, the route guard is holding, and this habitat
          should stay unlocked even after a page refresh.
        </p>

        <dl className="session-grid">
          <div>
            <dt>Email</dt>
            <dd>{user?.email || "Unknown"}</dd>
          </div>
          <div>
            <dt>User ID</dt>
            <dd>{user?.id || "Unavailable"}</dd>
          </div>
          <div>
            <dt>Email verified</dt>
            <dd>{user?.email_confirmed_at ? "Yes" : "Pending"}</dd>
          </div>
          <div>
            <dt>Access token</dt>
            <dd>{session?.access_token ? "Present" : "Missing"}</dd>
          </div>
        </dl>

        {errorMessage ? <p className="message error">{errorMessage}</p> : null}

        <button
          className="secondary-button"
          disabled={isSigningOut}
          onClick={handleLogout}
          type="button"
        >
          {isSigningOut ? "Logging out..." : "Log out"}
        </button>
      </section>
    </main>
  );
}
