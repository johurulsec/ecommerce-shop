import { Link } from "react-router-dom";

export function AdminAccessNotice({ currentUser }) {
  return (
    <main className="auth-layout">
      <section className="auth-card">
        <p className="eyebrow">Protected area</p>
        <h2>Admin access is required</h2>
        <p className="hero-text">
          {!currentUser
            ? "Sign in with an admin account to open the dashboard and use protected product and order endpoints."
            : "Your current account is a customer account. Use the seeded admin credentials or promote a user in the backend database."}
        </p>
        <div className="auth-strip-actions">
          {!currentUser ? (
            <Link className="solid-button header-link-button" to="/admin/signin">
              Sign in
            </Link>
          ) : null}
          <Link className="ghost-button header-link-button" to="/">
            Back to storefront
          </Link>
        </div>
        <p className="auth-hint">Demo admin: admin@freshcart.local / admin12345</p>
      </section>
    </main>
  );
}
