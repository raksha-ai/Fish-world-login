import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import {
  validateEmail,
  validateStrongPassword
} from "../utils/auth-validation";

function getSignupErrorMessage(error) {
  const code = error?.code?.toLowerCase() || "";
  const message = error?.message?.trim() || "";
  const normalized = message.toLowerCase();

  if (code === "email_address_invalid") {
    return message || "Enter a valid email address.";
  }

  if (code === "over_email_send_rate_limit") {
    return "Too many signup emails were requested. Wait a few minutes before trying again.";
  }

  if (normalized.includes("user already registered")) {
    return "An account already exists for this email. Try logging in instead.";
  }

  if (normalized.includes("password")) {
    return message;
  }

  if (message) {
    return message;
  }

  return "Unable to create your account right now. Please try again.";
}

function isDuplicateUserResponse(data) {
  return Boolean(
    data?.user &&
      Array.isArray(data.user.identities) &&
      data.user.identities.length === 0
  );
}

export function SignupPage() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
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
      setSuccessMessage("");
      return;
    }

    const passwordError = validateStrongPassword(formState.password);
    if (passwordError) {
      setErrorMessage(passwordError);
      setSuccessMessage("");
      return;
    }

    if (formState.password !== formState.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      setSuccessMessage("");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const { data, error } = await supabase.auth.signUp({
      email: formState.email.trim().toLowerCase(),
      password: formState.password
    });

    if (error) {
      setErrorMessage(getSignupErrorMessage(error));
      setIsSubmitting(false);
      return;
    }

    if (isDuplicateUserResponse(data)) {
      setErrorMessage("An account already exists for this email. Try logging in instead.");
      setIsSubmitting(false);
      return;
    }

    if (data.session) {
      navigate("/app", { replace: true });
      return;
    }

    setSuccessMessage(
      "Account created. Check your email to verify your address before logging in."
    );
    setIsSubmitting(false);
  }

  return (
    <div className="form-shell">
      <div className="form-copy">
        <h2>Sign up</h2>
        <p>Open a new account and step into the tank.</p>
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
            autoComplete="new-password"
            disabled={isSubmitting}
            name="password"
            onChange={handleChange}
            placeholder="At least 8 chars, mixed case, number, symbol"
            type="password"
            value={formState.password}
          />
        </label>

        <label>
          Confirm password
          <input
            autoComplete="new-password"
            disabled={isSubmitting}
            name="confirmPassword"
            onChange={handleChange}
            placeholder="Re-enter your password"
            type="password"
            value={formState.confirmPassword}
          />
        </label>

        {errorMessage ? <p className="message error">{errorMessage}</p> : null}
        {successMessage ? <p className="message success">{successMessage}</p> : null}

        <button className="primary-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Creating account..." : "Create account ->"}
        </button>
      </form>
    </div>
  );
}
