import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { validateEmail } from "../utils/auth-validation";

function getLoginErrorMessage(error) {
  const code = error?.code?.toLowerCase() || "";
  const message = error?.message?.trim() || "";
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Incorrect email or password.";
  }

  if (code === "email_address_invalid") {
    return message || "Enter a valid email address.";
  }

  if (normalized.includes("email not confirmed")) {
    return "Please verify your email address before logging in.";
  }

  if (message) {
    return message;
  }

  return "Unable to log in right now. Please try again.";
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/app";

  const [formState, setFormState] = useState({
    email: "",
    password: ""
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((current) => ({
      ...current,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const emailError = validateEmail(formState.email);
    if (emailError) {
      setErrorMessage(emailError);
      return;
    }

    if (!formState.password) {
      setErrorMessage("Password is required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email: formState.email.trim().toLowerCase(),
      password: formState.password
    });

    if (error) {
      setErrorMessage(getLoginErrorMessage(error));
      setIsSubmitting(false);
      return;
    }

    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="form-shell">
      <div className="form-copy">
        <h2>Login</h2>
        <p>Continue back into your private reef.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            autoComplete="email"
            disabled={isSubmitting}
            name="email"
            onChange={handleChange}
            placeholder="you@example.com"
            type="email"
            value={formState.email}
          />
        </label>

        <label>
          Password
          <input
            autoComplete="current-password"
            disabled={isSubmitting}
            name="password"
            onChange={handleChange}
            placeholder="Enter your password"
            type="password"
            value={formState.password}
          />
        </label>

        {errorMessage ? <p className="message error">{errorMessage}</p> : null}

        <button className="primary-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Logging in..." : "Login ->"}
        </button>
      </form>
    </div>
  );
}
