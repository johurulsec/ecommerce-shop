import { Link } from "react-router-dom";

export function AuthCard({ audience, mode, form, onChange, onSubmit, busy, error }) {
  const isSignin = mode === "signin";
  const isAdmin = audience === "admin";
  const heading = isAdmin
    ? "Admin sign in"
    : isSignin
      ? "Sign in with OAuth2 password flow"
      : "Create your FreshCart account";
  const description = isAdmin
    ? "Use a valid admin account to access protected dashboard endpoints without affecting the storefront session."
    : isSignin
      ? "Use your email and password to receive a bearer token for protected API access."
      : "Sign up as a customer. The seeded demo admin account remains separate for dashboard access.";
  const switchPath = isAdmin ? "/" : isSignin ? "/signup" : "/signin";
  const switchLabel = isAdmin ? "Back to storefront" : isSignin ? "Create account" : "Sign in";
  const switchPrompt = isAdmin
    ? "Admin access only"
    : isSignin
      ? "Need an account?"
      : "Already have an account?";

  return (
    <main className="auth-layout">
      <section className="auth-card">
        <p className="eyebrow">{isAdmin ? "Protected area" : isSignin ? "Welcome back" : "New account"}</p>
        <h2>{heading}</h2>
        <p className="hero-text">{description}</p>
        {error ? <p className="error-banner">{error}</p> : null}
        <form className="auth-form" onSubmit={onSubmit}>
          {!isSignin && !isAdmin ? (
            <label>
              Full name
              <input name="name" value={form.name} onChange={onChange} required />
            </label>
          ) : null}
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={onChange} required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              minLength="8"
              value={form.password}
              onChange={onChange}
              required
            />
          </label>
          <button className="solid-button wide-button" type="submit" disabled={busy}>
            {busy
              ? isSignin
                ? "Signing in..."
                : "Creating account..."
              : isSignin
                ? "Sign in"
                : "Create account"}
          </button>
        </form>
        <div className="auth-switch-row">
          <span>{switchPrompt}</span>
          <Link className="footer-link-button" to={switchPath}>
            {switchLabel}
          </Link>
        </div>
        <p className="auth-hint">Demo admin: admin@freshcart.local / admin12345</p>
      </section>
    </main>
  );
}
